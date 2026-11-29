import { CrisisLevel } from '@neurolift-technologies/rrt-advocate';
import { observe, SCHEMA_VERSION, type DetectionResult, type Tier, type TurnInput } from '@neurolift-technologies/sdl';
import { Channel } from '../types.js';

const LEVELS: Record<Tier, CrisisLevel> = {
  green: CrisisLevel.GREEN,
  yellow: CrisisLevel.YELLOW,
  orange: CrisisLevel.ORANGE,
  red: CrisisLevel.RED,
  black: CrisisLevel.BLACK,
};

const CHOICES = ['supportive', 'silent', 'directive', 'dismiss'] as const;
export type RRTSupportChoice = typeof CHOICES[number];

// The coaching export is supplied by the host until the Phase 4 RRTA package is released.
export interface RRTModelGuidance {
  readonly tone: 'supportive' | 'directive';
  readonly cues: readonly {
    readonly persona: 'ash' | 'sol' | 'echo' | 'kai' | 'myra';
    readonly intent: string;
    readonly weight: number;
    readonly direction: string;
  }[];
}

type CoachDecision =
  | { status: 'awaiting-consent'; choices: readonly RRTSupportChoice[] }
  | { status: 'coaching'; guidance: RRTModelGuidance }
  | { status: 'silent'; presence: string }
  | { status: 'idle' | 'disabled' | 'cooldown' | 'escalation' | 'response-rejected' | 'awaiting-turn' };

export interface RRTModelCoach<CoachingTurn = undefined> {
  observe(assessment: { crisisLevel: CrisisLevel; primaryIndicators: string[] }, turn?: CoachingTurn): CoachDecision;
  choose(choice: RRTSupportChoice): CoachDecision;
  disable(): void;
  suspend(): void;
}

export interface RRTRouting {
  readonly tier: Tier;
  readonly mode: DetectionResult['recommendedMode'];
  readonly constraints: readonly string[];
}

export type RRTPrecheckResult = Readonly<
  | { status: 'model-ready'; routing: RRTRouting | null; guidance?: RRTModelGuidance }
  | { status: 'awaiting-consent'; routing: RRTRouting; choices: readonly RRTSupportChoice[] }
  | { status: 'silent'; routing: RRTRouting; presence: string }
  | { status: 'reconsent'; routing: RRTRouting }
  | { status: 'human-routing'; routing: RRTRouting | null; reason: 'detection-unavailable' | 'sdl' | 'critical' }
  | { status: 'withheld'; reason: 'untrusted-turn' | 'coaching-unavailable' | 'stale-precheck' }
>;

type Ready = Extract<RRTPrecheckResult, { status: 'model-ready' }>;
export type RRTRevisionFocus = 'reduce-pressure' | 'preserve-choice' | 'avoid-shame' | 'honor-constraints';
const REVISION_FOCUSES: readonly RRTRevisionFocus[] = ['reduce-pressure', 'preserve-choice', 'avoid-shame', 'honor-constraints'];
export type RRTModelAttempt = Omit<Ready, 'status'> & Readonly<
  | { attempt: 'initial' }
  | { attempt: 'revision'; focus: RRTRevisionFocus }
>;
export type RRTModelReview = 'approve' | 'reject' | { revise: RRTRevisionFocus };

export type RRTModelStepResult<T> =
  | { status: 'approved'; value: T }
  | { status: 'blocked'; precheck: RRTPrecheckResult }
  | { status: 'withheld'; reason: 'stale-precheck' | 'in-progress' | 'model-error' | 'review-rejected' | 'review-unavailable' };

type ContinuityFacts = Pick<TurnInput, 'model' | 'version' | 'tone' | 'gapSeconds'> & {
  handoff?: boolean;
  newSession?: boolean;
  prior?: Pick<NonNullable<TurnInput['prior']>, 'model' | 'version' | 'tone'>;
};

export interface RRTUserTurn {
  readonly message: string;
  readonly channel: Channel;
  /** Host-held processing permission. A denied turn disables detection for this session. */
  readonly allowDetection: boolean;
  readonly continuity?: ContinuityFacts;
}

export interface RRTModelSessionOptions<CoachingTurn = undefined> {
  /** A dedicated coaching instance for this conversation. */
  readonly coach: RRTModelCoach<CoachingTurn>;
  readonly observeSdl?: typeof observe;
}

function sdlInput({ message, continuity }: RRTUserTurn): TurnInput {
  const { model, version, tone, gapSeconds, handoff, newSession, prior } = continuity ?? {};
  return {
    message, model, version, tone, gapSeconds, handoff, newSession,
    prior: prior && { model: prior.model, version: prior.version, tone: prior.tone },
  };
}

const MODES: Record<DetectionResult['recommendedMode'], true> = {
  standard: true,
  rrta_soft_scaffold: true,
  rrta_stabilize: true,
  rrta_crisis_human_routing: true,
  sleepwalker_reorient: true,
  sleepwalker_reconsent: true,
  enabler_agency_support: true,
  emergency_human_routing: true,
};

function readRouting(result: DetectionResult): RRTRouting {
  if (result.meta.schemaVersion !== SCHEMA_VERSION || typeof result.meta.failClosed !== 'boolean'
    || !Object.hasOwn(LEVELS, result.rrta.tier) || !Object.hasOwn(MODES, result.recommendedMode)
    || typeof result.escalateToHuman !== 'boolean' || typeof result.rrta.explicitSignal !== 'boolean'
    || !Array.isArray(result.rrta.signals) || !result.rrta.signals.every(signal => typeof signal === 'string')
    || !Array.isArray(result.responseConstraints) || !result.responseConstraints.every(value => typeof value === 'string')) {
    throw new TypeError('Unexpected SDL routing result.');
  }
  return Object.freeze({
    tier: result.rrta.tier,
    mode: result.recommendedMode,
    constraints: Object.freeze([...result.responseConstraints]),
  });
}

/** Creates a private, in-memory model-call boundary for one conversation. */
export function createRrtModelSession<CoachingTurn = undefined>({
  coach, observeSdl = observe,
}: RRTModelSessionOptions<CoachingTurn>) {
  let current: RRTPrecheckResult | undefined;
  let generation = 0;
  let modelPending = false;
  let disabled = false;
  let coachingUnavailable = false;
  const stale = Object.freeze({ status: 'withheld', reason: 'stale-precheck' } as const);

  function setCurrent(result: RRTPrecheckResult): RRTPrecheckResult {
    current = Object.freeze(result);
    return current;
  }

  function routeToHost(result: Extract<RRTPrecheckResult, { status: 'human-routing' | 'reconsent' }>): RRTPrecheckResult {
    const blockingPrecheck = setCurrent(result);
    try {
      coach.suspend();
    } catch {
      // The host route still applies. A failed suspension leaves prior consent state uncertain.
      coachingUnavailable = true;
    }
    return blockingPrecheck;
  }

  function coachingResult(routing: RRTRouting, decision: CoachDecision): RRTPrecheckResult {
    switch (decision.status) {
      case 'awaiting-consent':
        return setCurrent({ status: 'awaiting-consent', routing, choices: Object.freeze([...decision.choices]) });
      case 'coaching': {
        const { tone, cues } = decision.guidance;
        const guidance = Object.freeze({ tone, cues: Object.freeze(cues.map(cue => Object.freeze({ ...cue }))) });
        return setCurrent({ status: 'model-ready', routing, guidance });
      }
      case 'silent':
        return setCurrent({ status: 'silent', routing, presence: decision.presence });
      case 'escalation':
        return routeToHost({ status: 'human-routing', routing, reason: 'critical' });
      case 'idle':
      case 'disabled':
      case 'cooldown':
        return setCurrent({ status: 'model-ready', routing });
      default:
        return setCurrent({ status: 'withheld', reason: 'coaching-unavailable' });
    }
  }

  function optOut(): void {
    generation += 1;
    current = undefined;
    if (!disabled) {
      disabled = true;
      try {
        coach.disable();
      } catch {
        // Opt-out already took effect. This session will never use the coach again.
      }
    }
  }

  /** Pass user-authorized coaching feedback as the second argument, separately from SDL input. */
  async function beginTurn(input: RRTUserTurn, coachingTurn?: CoachingTurn): Promise<RRTPrecheckResult> {
    const turn = ++generation;
    current = undefined;
    if (input.channel !== Channel.USER_INPUT || typeof input.message !== 'string') {
      return setCurrent({ status: 'withheld', reason: 'untrusted-turn' });
    }
    if (disabled || input.allowDetection !== true) {
      optOut();
      return setCurrent({ status: 'model-ready', routing: null });
    }

    let result: DetectionResult;
    let routing: RRTRouting;
    try {
      result = await observeSdl(sdlInput(input));
      if (turn !== generation) return stale;
      routing = readRouting(result);
    } catch {
      if (turn !== generation) return stale;
      return routeToHost({ status: 'human-routing', routing: null, reason: 'detection-unavailable' });
    }

    if (result.meta.failClosed || result.escalateToHuman || result.rrta.explicitSignal
      || routing.mode === 'rrta_crisis_human_routing' || routing.mode === 'emergency_human_routing') {
      return routeToHost({ status: 'human-routing', routing, reason: result.meta.failClosed ? 'detection-unavailable' : 'sdl' });
    }
    if (routing.tier === 'red' || routing.tier === 'black') {
      return routeToHost({ status: 'human-routing', routing, reason: 'critical' });
    }
    if (routing.mode === 'sleepwalker_reconsent' || routing.constraints.includes('reaffirm_consent')) {
      return routeToHost({ status: 'reconsent', routing });
    }
    if (coachingUnavailable) return setCurrent({ status: 'withheld', reason: 'coaching-unavailable' });

    try {
      return coachingResult(routing, coach.observe({
        crisisLevel: LEVELS[routing.tier],
        primaryIndicators: [...result.rrta.signals],
      }, coachingTurn));
    } catch {
      return setCurrent({ status: 'withheld', reason: 'coaching-unavailable' });
    }
  }

  function chooseSupport(precheck: RRTPrecheckResult, choice: RRTSupportChoice): RRTPrecheckResult {
    if (current !== precheck) return stale;
    const pending = precheck.status === 'awaiting-consent' && precheck.choices.includes(choice);
    // An ordinary model-ready turn has no active support to dismiss.
    const endingSupport = choice === 'dismiss' && (precheck.status === 'silent'
      || (precheck.status === 'model-ready' && precheck.guidance !== undefined));
    if ((pending || endingSupport) && CHOICES.includes(choice) && precheck.routing) {
      try {
        return coachingResult(precheck.routing, coach.choose(choice));
      } catch {
        return setCurrent({ status: 'withheld', reason: 'coaching-unavailable' });
      }
    }
    return precheck;
  }

  async function runModelStep<T>(
    precheck: RRTPrecheckResult,
    propose: (context: RRTModelAttempt) => T | Promise<T>,
    review: (candidate: NoInfer<T>, context: RRTModelAttempt) => RRTModelReview | Promise<RRTModelReview>,
  ): Promise<RRTModelStepResult<T>> {
    if (current !== precheck) return stale;
    if (precheck.status !== 'model-ready') return { status: 'blocked', precheck };
    if (modelPending) return { status: 'withheld', reason: 'in-progress' };
    if (typeof review !== 'function') return { status: 'withheld', reason: 'review-unavailable' };
    modelPending = true;
    try {
      let context: RRTModelAttempt = Object.freeze({
        attempt: 'initial', routing: precheck.routing, guidance: precheck.guidance,
      });
      for (;;) {
        const candidate = await propose(context);
        if (current !== precheck) return stale;
        const decision = await review(candidate, context);
        if (current !== precheck) return stale;
        if (decision === 'approve') return { status: 'approved', value: candidate };
        if (context.attempt === 'revision' || !decision || typeof decision !== 'object'
          || !REVISION_FOCUSES.includes(decision.revise)) {
          return { status: 'withheld', reason: 'review-rejected' };
        }
        context = Object.freeze({ ...context, attempt: 'revision', focus: decision.revise });
      }
    } catch {
      return current === precheck ? { status: 'withheld', reason: 'model-error' } : stale;
    } finally {
      modelPending = false;
    }
  }

  return { beginTurn, chooseSupport, runModelStep, optOut };
}
