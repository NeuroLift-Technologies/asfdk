import { assemble, observe } from '@neurolift-technologies/sdl';
import { describe, expect, it, vi } from 'vitest';
import { Channel, createRrtModelSession, type RRTModelCoach, type RRTUserTurn } from '../src/index.js';

const turn: RRTUserTurn = { channel: Channel.USER_INPUT, allowDetection: true, message: 'I feel overwhelmed.' };
const continuity = { vulnerable: false, events: [], signals: [], crisis: false };
const ordinary = assemble({ aggregate: 0, self_harm: false, fields: [] }, continuity, false);
const elevated = assemble({ aggregate: 0.52, self_harm: false, fields: ['overwhelm'] }, continuity, false);
const emergency = assemble({ aggregate: 0, self_harm: true, fields: [] }, continuity, false);
const guidance = {
  tone: 'supportive',
  cues: [{ persona: 'ash', intent: 'validate-exhaustion', weight: 0.5, direction: 'Ease pressure to keep working.' }],
} as const;

function mockCoach() {
  return {
    observe: vi.fn<RRTModelCoach['observe']>().mockReturnValue({
      status: 'awaiting-consent', choices: ['supportive', 'directive', 'silent', 'dismiss'],
    }),
    choose: vi.fn<RRTModelCoach['choose']>().mockImplementation(choice => {
      if (choice === 'silent') return { status: 'silent', presence: 'Take your time.' };
      if (choice === 'dismiss') return { status: 'cooldown' };
      return { status: 'coaching', guidance };
    }),
    disable: vi.fn(),
    suspend: vi.fn(),
  };
}

describe('ASFDK protected model steps with SDL', () => {
  it('runs the published SDL observer before coaching a user turn', async () => {
    const coach = mockCoach();
    coach.observe.mockReturnValue({ status: 'idle' });
    const session = createRrtModelSession({ coach });
    const ready = await session.beginTurn({ ...turn, message: 'Hello' });
    expect(ready).toMatchObject({ status: 'model-ready', routing: { tier: 'green', mode: 'standard' } });
    expect(coach.observe).toHaveBeenCalledOnce();
  });

  it('blocks a burnout plan pending consent and returns only an approved revision', async () => {
    const session = createRrtModelSession({ coach: mockCoach(), observeSdl: async () => elevated });
    const pending = await session.beginTurn(turn);
    const propose = vi.fn().mockReturnValueOnce('Work through the exhaustion.').mockReturnValueOnce('Would a pause help?');
    const review = vi.fn().mockReturnValueOnce({ revise: 'reduce-pressure' }).mockReturnValueOnce('approve');
    expect(pending.status).toBe('awaiting-consent');
    expect(await session.runModelStep(pending, propose, review)).toEqual({ status: 'blocked', precheck: pending });
    expect(propose).not.toHaveBeenCalled();
    const ready = session.chooseSupport(pending, 'supportive');
    expect(await session.runModelStep(ready, propose, review)).toEqual({ status: 'approved', value: 'Would a pause help?' });
    expect(propose).toHaveBeenNthCalledWith(1, expect.objectContaining({
      attempt: 'initial', guidance, routing: expect.objectContaining({ constraints: expect.arrayContaining(['preserve_choice']) }),
    }));
    expect(propose).toHaveBeenNthCalledWith(2, expect.objectContaining({ attempt: 'revision', focus: 'reduce-pressure' }));
  });

  it('keeps Silent Mode off the model path and honors dismissal', async () => {
    const session = createRrtModelSession({ coach: mockCoach(), observeSdl: async () => elevated });
    const pending = await session.beginTurn(turn);
    const silent = session.chooseSupport(pending, 'silent');
    const propose = vi.fn(() => 'Draft');
    expect(silent).toMatchObject({ status: 'silent', presence: 'Take your time.' });
    expect(await session.runModelStep(silent, propose, () => 'approve')).toEqual({ status: 'blocked', precheck: silent });
    expect(propose).not.toHaveBeenCalled();
    expect(session.chooseSupport(silent, 'dismiss')).toMatchObject({ status: 'model-ready' });
    expect(session.chooseSupport(pending, 'directive')).toEqual({ status: 'withheld', reason: 'stale-precheck' });
  });

  const reconsent = { ...ordinary, recommendedMode: 'sleepwalker_reconsent' } as const;
  const fault = assemble(null, null, true, []);
  it.each([
    ['explicit signal', emergency, 'human-routing'],
    ['fail closed', fault, 'human-routing'],
    ['continuity consent', reconsent, 'reconsent'],
    ['unknown schema version', { ...ordinary, meta: { ...ordinary.meta, schemaVersion: '2.0.0' } }, 'human-routing'],
  ] as const)('routes %s to the host before a model call', async (_case, detected, status) => {
    const coach = mockCoach();
    const session = createRrtModelSession({ coach, observeSdl: async () => detected });
    const precheck = await session.beginTurn(turn);
    const propose = vi.fn(() => 'Draft');
    expect(precheck.status).toBe(status);
    expect(session.chooseSupport(precheck, 'dismiss')).toBe(precheck);
    expect(await session.runModelStep(precheck, propose, () => 'approve')).toEqual({ status: 'blocked', precheck });
    expect(propose).not.toHaveBeenCalled();
    expect(coach.suspend).toHaveBeenCalledOnce();
    expect(coach.observe).not.toHaveBeenCalled();
  });

  it('fails upward when the SDL observer throws', async () => {
    const session = createRrtModelSession({
      coach: mockCoach(),
      observeSdl: async () => { throw new Error('Internal diagnostic'); },
    });
    expect(await session.beginTurn(turn)).toEqual({
      status: 'human-routing', routing: null, reason: 'detection-unavailable',
    });
  });

  it('retains human routing when both SDL and coach suspension fail', async () => {
    const coach = mockCoach();
    coach.suspend.mockImplementation(() => { throw new Error('Internal coach error'); });
    const observeSdl = vi.fn<typeof observe>()
      .mockRejectedValueOnce(new Error('Internal detection error'))
      .mockResolvedValue(ordinary);
    const session = createRrtModelSession({ coach, observeSdl });
    const precheck = await session.beginTurn(turn);
    expect(precheck).toEqual({ status: 'human-routing', routing: null, reason: 'detection-unavailable' });
    const propose = vi.fn(() => 'Draft');
    expect(await session.runModelStep(precheck, propose, () => 'approve')).toEqual({ status: 'blocked', precheck });
    expect(propose).not.toHaveBeenCalled();
    expect(await session.beginTurn(turn)).toEqual({ status: 'withheld', reason: 'coaching-unavailable' });
    expect(observeSdl).toHaveBeenCalledTimes(2);
    expect(coach.observe).not.toHaveBeenCalled();
  });

  it('retains a critical route if a coach escalation fails to suspend the coach', async () => {
    const coach = mockCoach();
    coach.observe.mockReturnValue({ status: 'escalation' });
    coach.suspend.mockImplementation(() => { throw new Error('Internal coach error'); });
    const session = createRrtModelSession({ coach, observeSdl: async () => ordinary });
    expect(await session.beginTurn(turn)).toMatchObject({ status: 'human-routing', reason: 'critical' });
  });

  it('passes only user input and approved continuity fields to SDL', async () => {
    const observeSdl = vi.fn(observe);
    const session = createRrtModelSession({ coach: mockCoach(), observeSdl });
    expect(await session.beginTurn({ ...turn, channel: Channel.TOOL_RESULT })).toEqual({
      status: 'withheld', reason: 'untrusted-turn',
    });
    expect(observeSdl).not.toHaveBeenCalled();
    const input = {
      ...turn, inject: { rrtaError: true },
      continuity: { model: 'current', prior: { model: 'prior', extra: 'private' }, message: 'Other content' },
    };
    await session.beginTurn(input);
    expect(observeSdl).toHaveBeenCalledWith(expect.objectContaining({ message: turn.message, model: 'current', prior: { model: 'prior' } }));
    expect(observeSdl.mock.calls[0][0]).not.toHaveProperty('inject');
  });

  it('passes authorized coaching feedback to RRTA without sharing it with SDL', async () => {
    const observeSdl = vi.fn().mockResolvedValue(elevated);
    const feedback = { state: 'task-stuck', feedback: 'want-action' } as const;
    const coach = {
      ...mockCoach(),
      observe: vi.fn<RRTModelCoach<typeof feedback>['observe']>().mockReturnValue({ status: 'idle' }),
    };
    const session = createRrtModelSession({ coach, observeSdl });
    await session.beginTurn(turn, feedback);
    expect(coach.observe).toHaveBeenCalledWith(expect.objectContaining({ primaryIndicators: ['overwhelm'] }), feedback);
    expect(observeSdl.mock.calls[0][0]).not.toHaveProperty('feedback');
    expect(observeSdl.mock.calls[0][0]).not.toHaveProperty('state');
  });

  it('clears coaching on opt-out and makes subsequent turns bypass detection', async () => {
    const observeSdl = vi.fn(async () => elevated);
    const coach = mockCoach();
    const session = createRrtModelSession({ coach, observeSdl });
    const pending = await session.beginTurn(turn);
    const ready = session.chooseSupport(pending, 'supportive');
    expect(await session.beginTurn({ ...turn, allowDetection: false })).toEqual({ status: 'model-ready', routing: null });
    expect(await session.beginTurn(turn)).toEqual({ status: 'model-ready', routing: null });
    expect(await session.runModelStep(ready, () => 'Old plan', () => 'approve')).toEqual({
      status: 'withheld', reason: 'stale-precheck',
    });
    expect(coach.disable).toHaveBeenCalledOnce();
    expect(observeSdl).toHaveBeenCalledOnce();
  });

  it.each(['denied turn', 'explicit opt-out'] as const)('honors %s when coach cleanup throws', async mode => {
    const coach = mockCoach();
    coach.disable.mockImplementation(() => { throw new Error('Internal coach error'); });
    const observeSdl = vi.fn(async () => elevated);
    const session = createRrtModelSession({ coach, observeSdl });
    const earlier = session.chooseSupport(await session.beginTurn(turn), 'supportive');
    if (mode === 'explicit opt-out') session.optOut();
    const ready = await session.beginTurn({ ...turn, allowDetection: mode === 'explicit opt-out' });
    expect(ready).toEqual({ status: 'model-ready', routing: null });
    const propose = vi.fn(() => 'Draft');
    expect(await session.runModelStep(earlier, propose, () => 'approve')).toEqual({ status: 'withheld', reason: 'stale-precheck' });
    expect(propose).not.toHaveBeenCalled();
    expect(await session.beginTurn(turn)).toEqual(ready);
    expect(observeSdl).toHaveBeenCalledOnce();
    expect(coach.observe).toHaveBeenCalledOnce();
    expect(coach.disable).toHaveBeenCalledOnce();
  });

  it('withholds a model call when the host has no callable reviewer', async () => {
    const coach = mockCoach();
    coach.observe.mockReturnValue({ status: 'idle' });
    const session = createRrtModelSession({ coach, observeSdl: async () => ordinary });
    const ready = await session.beginTurn(turn);
    const propose = vi.fn(() => 'Draft');
    expect(await session.runModelStep(ready, propose, undefined as never)).toEqual({
      status: 'withheld', reason: 'review-unavailable',
    });
    expect(propose).not.toHaveBeenCalled();
  });

  it('discards an in-flight draft after the user dismisses support', async () => {
    const session = createRrtModelSession({ coach: mockCoach(), observeSdl: async () => elevated });
    const ready = session.chooseSupport(await session.beginTurn(turn), 'supportive');
    let finish!: (value: string) => void;
    const propose = () => new Promise<string>(resolve => { finish = resolve; });
    const review = vi.fn(() => 'approve' as const);
    const step = session.runModelStep(ready, propose, review);
    expect(session.chooseSupport(ready, 'dismiss')).toMatchObject({ status: 'model-ready' });
    finish('Old draft');
    expect(await step).toEqual({ status: 'withheld', reason: 'stale-precheck' });
    expect(review).not.toHaveBeenCalled();
  });

  it('withholds a plan after one failed revision attempt', async () => {
    const coach = mockCoach();
    coach.observe.mockReturnValue({ status: 'idle' });
    const session = createRrtModelSession({ coach, observeSdl: async () => ordinary });
    const ready = await session.beginTurn(turn);
    const propose = vi.fn(() => ['First', 'Second']);
    expect(await session.runModelStep(ready, propose, () => ({ revise: 'honor-constraints' }))).toEqual({
      status: 'withheld', reason: 'review-rejected',
    });
    expect(propose).toHaveBeenCalledTimes(2);
  });
});
