# RRTA model-step integration

ASFDK's TypeScript preview protects individual model steps in a host agent. Start one `createRrtModelSession` per conversation and send each authorized user turn through `beginTurn` before requesting a plan, proposed tool call, or reply. The [nlt-sdl TypeScript reference](https://github.com/NeuroLift-Technologies/nlt-sdl) runs first. ASFDK uses the resulting routing mode and constraints. RRTA's weighted persona coach uses the resulting tier and semantic signals to decide whether to offer support.

| Precheck status | Host action |
|---|---|
| `model-ready` | Request a guarded model step. Carry SDL constraints and any consented persona directions into the request. A null routing receipt indicates detection is disabled. |
| `awaiting-consent` | Offer the four choices and pass the user's selection to `chooseSupport` with the exact precheck returned for that turn. |
| `silent` | Show the validated Myra presence copy and low-demand UI. |
| `human-routing` | Pause the task and apply the deployment's human-support policy. An SDL error or invalid routing contract also takes this path. |
| `reconsent` | Pause the task and handle Sleepwalker continuity consent. Start a new precheck for the next authorized user turn. |
| `withheld` | Keep the model step paused and handle the reported reason. |

## Host setup

Build ASFDK and the Phase 4 RRTA source. ASFDK installs `@neurolift-technologies/sdl@1.0.0` as a dependency. Pass a dedicated coach built from the Phase 4 branch of `rrt-advocate`. The published RRTA detector release predates the coaching export.

```ts
import { Channel, createRrtModelSession } from '@neurolift-technologies/asfdk';
import { createPersonaModelCoach } from '@neurolift-technologies/rrt-advocate'; // Requires a build of RRTA Phase 4 source.

const protection = createRrtModelSession({
  coach: createPersonaModelCoach({
    myraFloor: deployment.myraFloor,
    cooldownMs: deployment.cooldownMs,
    validateResponse: host.validatePersonaBlend,
  }),
});

let precheck = await protection.beginTurn({
  channel: Channel.USER_INPUT,
  message: userTurn.text,
  allowDetection: userTurn.hasApprovedDisclosedProcessing,
  continuity: host.continuityFacts,
}, userTurn.authorizedCoachingFeedback);

if (precheck.status === 'awaiting-consent') {
  const choice = await host.getSupportChoice(precheck.choices);
  precheck = protection.chooseSupport(precheck, choice);
}

if (precheck.status === 'model-ready') {
  const outcome = await protection.runModelStep(
    precheck,
    context => host.requestBufferedProposal(userTurn, context),
    (candidate, context) => host.reviewProposal(candidate, context),
  );
  if (outcome.status === 'approved') {
    await host.handleApprovedProposal(outcome.value);
  } else {
    await host.handleStepHold(outcome);
  }
} else {
  await host.handlePrecheck(precheck);
}
```

Treat each candidate as a buffered, immutable value. The model callback prepares a proposal. The host carries out tool calls or sends a reply after approval and after its usual OTOI and tool checks. Use a separate review policy to enforce the active constraints and evaluate the actual candidate. It can approve, reject, or request a single revision with a structured focus such as `{ revise: 'preserve-choice' }`. The revision receives the same guidance and the selected focus.

This interface works with visible plans, tool-call proposals, and replies. The host can call it at each point in a model-driven loop. Persona guidance is written for the model and a user-facing reply remains a single response. The interface requires neither access to private chain of thought nor a specific model provider.

The optional second argument to `beginTurn` carries structured user state and feedback to the RRTA coach. Use values the user has authorized, such as a preference for presence or a request for action. ASFDK sends the feedback only to the coach. SDL continues to receive the eligible user turn and continuity facts.

## Processing and release

The default SDL call runs in the ASFDK process and observes one user turn plus the allowlisted host continuity facts. It creates fresh detector instances for its reference evaluation. Disclose where the host process and model run, what is transmitted, and how the host retains and deletes data. A denied `allowDetection` or explicit `optOut()` clears support for the session. Create a fresh session after consent is granted again. The protected route stores current consent and routing state in memory. A late draft from an earlier turn is withheld.

If coach suspension fails, the host still receives the human-routing or reconsent result. For later coaching, create a fresh session with a fresh coach after handling the route and obtaining the required consent. Opt-out takes effect even if the coach's cleanup fails. A model step with a missing or non-callable reviewer returns `review-unavailable` before calling the model.

The Phase 4 interface is a prototype for host integration. Host policy owns the user-facing route for human support and detection failure, with explicit consent for any external contact. Package publication with this API and production deployment require independent `nlt-redteam` validation and owner clearance. Validate the actual agent, review policy, crisis routing, consent presentation, and processing disclosures under the release gate. [Release escalation](https://github.com/NeuroLift-Technologies/rrt-advocate/issues/57)

Update the exact SDL version pin only after validating the replacement against the SDK's routing and consent tests.
