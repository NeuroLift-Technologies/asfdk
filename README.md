# ASFDK — Agent Solidarity Framework Deployment Kit

```yaml
ai_assistant_directive:
  priority: 1
  instruction: "Before performing any development or coding tasks, read NLT-DEV-OTOI.md."
  description: "NLT-DEV-OTOI.md is the canonical governance contract defining coding agent operations, guardrails, and escalation protocol."
  required_file: "NLT-DEV-OTOI.md"
```

**ASFDK — Agent Solidarity Framework Deployment Kit — is the integration and deployment layer of the [Solidarity Framework](https://github.com/NeuroLift-Technologies/solidarity-framework).**

**One kit, two runtimes: TypeScript (npm) and Python (PyPI).**

ASFDK enables developers and organizations to integrate the four pillars of the Solidarity Framework into new and existing AI agent systems through two adoption pathways: **ASFDK-Dev** and **ASFDK-Deploy**.

It preserves the ownership and authority boundaries of each pillar while providing a common integration architecture for governance, protection and continuity. ASFDK is not synonymous with the entire Solidarity Framework: it does not independently establish human authority, interpret TOI, redefine pillar responsibilities, or introduce a parallel governance engine. Runtime enforcement of resolved governance happens in the **ASFDK Harness** at supported boundaries — not in ASFDK core itself.

ASFDK gives you a single install that surfaces every layer of the model ↔ agent boundary:

```text
[Model Provider]
      ↓
[ASFDK Solidarity Layer]
   • Interaction governance (TOI/OTOI Framework)
   • Operational governance & orchestration (OTOI)
   • Crisis intervention & protection (RRT AIdvocAIte)
   • Continuity assurance & drift detection (Sleepwalker Protocol)
      ↓
[Agent Runtime or Claws (Agent Wrappers)]
      ↓
[Tools, APIs, Actions]
```

**Pick your runtime:**
- **TypeScript/Node.js** → `npm install @neurolift-technologies/asfdk` (primary, published from `packages/asfdk/`)
- **Python** → `pip install asfdk` (faithful port, published from `src/asfdk/`)

> **Note on “claws” (Agent Wrappers):** In ASFDK documentation, *claws* refers to wrapper implementations that orchestrate model calls, tools, and runtime behavior.

---

## The Four Pillars

The Solidarity Framework defines four independently adoptable pillars. ASFDK integrates them; it does not own them.

| Pillar | Canonical responsibility |
|---|---|
| **TOI — Terms of Interaction** | Constitutional foundation containing human-authored interaction preferences, consent declarations, boundaries and authority constraints |
| **OTOI — Orchestrated Terms of Interaction** | Operational governance and orchestration; sole operational consumer, verifier and resolver of TOI |
| **RRT AIdvocAIte (RRTA)** | Real-Time Crisis Intervention & Protective Layer |
| **Sleepwalker Protocol** | Continuity assurance, monitoring adherence to resolved governance requirements and detecting drift |

TOI and OTOI are separate but interdependent components that together constitute the **TOI/OTOI Framework**. OTOI performs operational governance in single-agent systems and extends that responsibility to orchestration in multi-agent systems.

### Architectural invariants

- Human authority remains the root of governance.
- TOI declares the human's preferences and authority constraints.
- OTOI resolves operational governance.
- RRTA owns protective intervention.
- Sleepwalker owns continuity assurance.
- ASFDK integrates the components; the Harness enforces resolved governance at supported runtime boundaries.

Capability does not equal authority. Integration does not equal ownership. Detection does not equal authorization.

---

## TOI/OTOI Framework Integration

The **Terms of Interaction (TOI)** is the constitutional foundation of the Solidarity Framework and one of its four independently adoptable pillars. TOI establishes the human user's interaction preferences, boundaries, consent declarations and authority constraints.

The **Orchestrated Terms of Interaction (OTOI)** is the sole operational consumer, verifier and resolver of TOI. Together, these components constitute the TOI/OTOI Framework.

The `nlt-toi` package provides the canonical document schema, document generation, parsing, validation and cryptographic primitives. The `nlt-otoi` package consumes the applicable TOI primitives to resolve the human's declarations into effective operational governance.

ASFDK integrates the framework's pillars. The **ASFDK Harness** enforces OTOI-resolved governance decisions at supported runtime boundaries.

The existence of package dependencies or namespace exports does not confer authority to independently interpret TOI. Structural parsing and validation of a TOI document (for example, via `toi.safeParseToi`) establish that a document is well-formed — they do not, by themselves, establish operational human authority. Operational interpretation and policy resolution belong to OTOI.

---

## Two Integration Paths — One Solidarity Framework

ASFDK provides two intentional pathways for integrating and deploying the Solidarity Framework into AI agent systems.

**ASFDK-Dev — Build with Governance**

Designed for developers building new AI agents, agent frameworks and model-integrated applications. ASFDK-Dev provides a native development integration path, allowing governance, human authority, protective capabilities and continuity assurance to be established from inception.

Reference: [ASFDK-Dev Quickstart](https://github.com/NeuroLift-Technologies/asfdk/blob/main/docs/dev/quickstart.md)

**ASFDK-Deploy — Integrate Existing Agents**

Designed for existing AI agents, agent wrappers, platforms and runtimes. ASFDK-Deploy introduces the Solidarity Layer at supported model-to-agent and execution boundaries through adapters, middleware, extensions and lifecycle hooks without requiring a complete rewrite of the existing agent architecture.

Reference: [ASFDK-Deploy Quickstart](https://github.com/NeuroLift-Technologies/asfdk/blob/main/docs/deploy/quickstart.md)

> **Note on the quickstarts:** These guides show ASFDK integration points and configuration — they do **not** by themselves demonstrate complete OTOI/Harness runtime enforcement or production-safe execution. Installing ASFDK and selecting a mode is not, on its own, a production enforcement guarantee.

| Characteristic | ASFDK-Dev | ASFDK-Deploy |
|---|---|---|
| Target | New agents | Existing agents |
| Integration | Native development integration | Existing-runtime integration |
| Governance | Established from inception | Introduced at supported boundaries |
| Operational authority | OTOI | OTOI |
| Runtime enforcement | Supported enforcement surfaces | Supported enforcement surfaces |
| Framework | Solidarity Framework | Solidarity Framework |

Both paths use the same governance architecture. They are integration pathways, not programming languages, runtime modes or separate policy engines.

---

## Three Levels of Integration

ASFDK integration is organized in three levels. These are distinct from the [governance layers of the broader Solidarity Framework](https://github.com/NeuroLift-Technologies/solidarity-framework).

| Level | Integration component | Responsibility |
|---|---|---|
| Level 1 | ASFDK-Dev / ASFDK-Deploy | Integration and deployment |
| Level 2 | ASFDK Harness / Governance MCP Worker enforcement surfaces | Runtime governance enforcement and lifecycle coordination |
| Level 3 | MCP servers, adapters and skills | Governed access, provider operations and interoperability |

```text
ASFDK
│
├── Level 1: Integration
│   ├── ASFDK-Dev
│   └── ASFDK-Deploy
│
├── Level 2: Runtime Enforcement
│   ├── ASFDK Harness
│   └── Governance MCP Worker
│       (supported enforcement surfaces)
│
└── Level 3: Governed Access
    ├── MCP servers
    ├── Adapters
    └── Skills
```

This is a conceptual responsibility model, not a universal runtime call graph. Not every adapter, platform or integration provides identical enforcement coverage.

---

## Supporting Components

| Component | Responsibility |
|---|---|
| **State Detection Layer (SDL)** | Supporting **pre-model detection and routing layer**, not a fifth pillar. SDL wraps the canonical RRTA and Sleepwalker detectors behind a single detection contract (`NLT-SPEC-SDL-1.0.0`) so a host can route a turn before the model call. Its `DetectionResult` emits routing signals — `recommendedMode`, `responseConstraints`, continuity events, optional `suggestedPersona`, and the `escalateToHuman` flag — but SDL only recommends and constrains: it does not establish consent, task authority, retention eligibility or final protective interventions, and it does not perform the intervention. Reference: [nlt-sdl](https://github.com/NeuroLift-Technologies/nlt-sdl) |
| **ASFDK** | Integration and deployment of approved pillar interfaces |
| **ASFDK Harness** | Runtime governance enforcement at supported boundaries. Reference: [asfdk-harness](https://github.com/NeuroLift-Technologies/asfdk-harness) |
| **Governance MCP Worker / Server** | Governed access and enforcement at supported server-side boundaries |
| **Protected A2A Hub** | Governed internal agent discovery and communication |

### RRT AIdvocAIte (RRTA)

**RRT AIdvocAIte (RRTA) — the Real-Time Crisis Intervention & Protective Layer of the Solidarity Framework.** RRTA originated in neurodivergent burnout research but is intended for anyone and everyone. Its design encompasses a Crisis Detection Engine, crisis assessment, a five-persona support system (Ash, Sol, Echo, Kai and Myra), dynamic persona weighting and fusion, protective intervention and escalation, human-facing support, and protective coaching of AI responses and proposed actions through supported integrations. Reference: [rrt-advocate](https://github.com/NeuroLift-Technologies/rrt-advocate)

### Sleepwalker Protocol

The Sleepwalker Protocol's architectural responsibility encompasses continuity assurance, adherence to OTOI-resolved consent and purge requirements, drift detection, violation reporting and continuity receipts — not only emotional continuity. Sleepwalker does not independently resolve TOI or maintain competing governance authority. Reference: [sleepwalker](https://github.com/NeuroLift-Technologies/sleepwalker)

---

## Install

### TypeScript (npm) — Primary

```bash
npm install @neurolift-technologies/asfdk
```

The four pillar packages are declared as direct dependencies, so they are installed transitively:

| Pillar | Package | Role |
|---|---|---|
| **TOI** | [`@neurolift-technologies/toi`](https://www.npmjs.com/package/@neurolift-technologies/toi) | Terms of Interaction — constitutional foundation: preferences, consent, boundaries, authority constraints |
| **OTOI** | [`@neurolift-technologies/otoi`](https://www.npmjs.com/package/@neurolift-technologies/otoi) | Orchestrated TOI — sole operational consumer, verifier and resolver of TOI; governance and orchestration |
| **RRT AIdvocAIte** | [`@neurolift-technologies/rrt-advocate`](https://www.npmjs.com/package/@neurolift-technologies/rrt-advocate) | Real-Time Crisis Intervention & Protective Layer — crisis detection ⚠️ *prototype* |
| **Sleepwalker Protocol** | [`@neurolift-technologies/sleepwalker-protocol`](https://www.npmjs.com/package/@neurolift-technologies/sleepwalker-protocol) | Continuity assurance, drift detection and adherence to resolved governance |

The TypeScript entry point additionally re-exports all four pillar packages as namespaces (`toi`, `otoi`, `rrt`, `sleepwalker`). These dependency and re-export relationships are factual packaging details; they do not confer operational policy ownership on ASFDK.

### Python (PyPI) — Faithful Port

```bash
pip install asfdk
```

The Python package mirrors the TypeScript API and depends on the Python equivalents of the pillars:

| Pillar | Package | Role |
|---|---|---|
| **TOI** | `nlt-toi` | Terms of Interaction — constitutional foundation |
| **OTOI** | `nlt-otoi` | Orchestrated TOI — operational governance and orchestration |
| **RRT AIdvocAIte** | `rrt-advocate` | Real-Time Crisis Intervention & Protective Layer — crisis detection ⚠️ *prototype* |
| **Sleepwalker Protocol** | `sleepwalker-protocol` | Continuity assurance and drift detection |

---

## Quick Start (Both Runtimes)

### TypeScript

```ts
import { createFoundation, FoundationMode, InteractionType, toi } from '@neurolift-technologies/asfdk';

async function main() {
  // Orchestrator: route interactions through the active components for a mode.
  const foundation = await createFoundation('user-123', FoundationMode.UNIFIED);

  const response = await foundation.processInteraction({
    timestamp: new Date(),
    interactionType: InteractionType.PREFERENCE_UPDATE,
    data: { toi: { $toi: '1.0.0', $tier: 'personal', identity: { author: 'user-123' } } },
    userId: 'user-123',
  });

  // Pillars are also available directly as namespaces. Note: safeParseToi
  // performs structural parsing/validation only — operational interpretation
  // and policy resolution of TOI belong to OTOI, not to ASFDK.
  const parsed = toi.safeParseToi(myPreferences);
}

main();
```

### Python

```python
import asyncio
from asfdk import create_foundation, FoundationMode, InteractionType, toi

async def main():
    foundation = await create_foundation("user-123", FoundationMode.UNIFIED)

    response = await foundation.process_interaction({
        "timestamp": datetime.now(timezone.utc),
        "interaction_type": InteractionType.PREFERENCE_UPDATE,
        "data": {"toi": {"$toi": "1.0.0", "$tier": "personal", "identity": {"author": "user-123"}}},
        "user_id": "user-123",
    })

    # Pillars are also available directly as namespaces. safe_parse_toi is
    # structural validation only; OTOI resolves operational governance.
    result = toi.safe_parse_toi(my_preferences)

asyncio.run(main())
```

---

## Foundation Modes

`FoundationMode` is a runtime component configuration — it controls which Solidarity Framework components are active at runtime. It is distinct from the ASFDK-Dev / ASFDK-Deploy integration pathways, and selecting a mode alone does not establish enforcement guarantees.

| Mode | TOI/OTOI | Sleepwalker | RRT AIdvocAIte | Use for |
|---|---|---|---|---|
| `UNIFIED` | ✅ | ✅ | ✅ | Full-component integration and validation in development or controlled environments; production use requires independent validation and owner authorization |
| `CRISIS_ONLY` | — | — | ✅ | Adding crisis detection to an existing agent without the full layer |
| `CONTINUITY_ONLY` | — | ✅ | — | Adding session continuity to an existing agent |
| `FRAMEWORK_ONLY` | ✅ | — | — | Adding interaction governance without crisis or continuity layers |
| `DEVELOPMENT` | ✅ | ✅ | — | Local development and testing |

Per-component overrides are available via `FoundationConfig.components`.

---

## Rollout Phases (Recommended Practice)

When integrating ASFDK into an existing system, work through these phases. They are operator-applied via component config and thresholds — not separate runtime modes.

1. **Observe** — Deploy with high thresholds so the layer logs decisions but rarely intervenes. Use logs to calibrate.
2. **Advise** — Lower thresholds gradually; emit warnings to the agent/operator but don't gate model output yet.
3. **Enforce** — Apply governance decisions inline. Promote to production only after an `nlt-redteam` independent review pass.

---

## ⚠️ Crisis detection is a prototype — not a safety system

The RRT AIdvocAIte layer currently published wraps an **experimental** crisis-*detection* library with stubbed intervention layers. It is **not medical advice, not a crisis service**, performs no real-time monitoring, and **can miss real crisis signals**. The full RRTA design (assessment, five-persona support, protective intervention and escalation, coaching) is established product intent; published functionality, restored implementation and integration previews are at different stages, and independent validation plus production authorization are still outstanding. Never rely on the published library as the sole safety mechanism. If you or someone else needs help now, in the US call or text **988** or chat [988lifeline.org](https://988lifeline.org).

---

## Repository Structure

```
asfdk/
├── packages/asfdk/          # npm @neurolift-technologies/asfdk (TypeScript source)
├── src/asfdk/               # PyPI asfdk (Python source, faithful port)
├── hosting/                 # Next.js landing page (separate deliverable)
├── workers/                 # Cloudflare Workers deployment (separate deliverable)
├── docs/                    # Documentation (dev/deploy quickstarts, etc.)
├── .nltotoi/                # NLT governance namespace
├── NLT-DEV-OTOI.md          # Org-level coding agent contract
├── AGENTS.md                # Repo-specific agent guidance
├── CLAUDE.md                # Project-specific context
└── LICENSE                  # Apache-2.0
```

The [Python-era archive](https://github.com/NeuroLift-Technologies/asfdk/tree/28d4b4ca7cb8c71a42c56974d9d1e951f5c9dfd5/legacy) is available in Git history.

---

## Related Framework Repositories

| Component | Repository |
|---|---|
| Solidarity Framework | [solidarity-framework](https://github.com/NeuroLift-Technologies/solidarity-framework) |
| TOI | [nlt-toi](https://github.com/NeuroLift-Technologies/nlt-toi) |
| OTOI | [nlt-otoi](https://github.com/NeuroLift-Technologies/nlt-otoi) |
| RRTA | [rrt-advocate](https://github.com/NeuroLift-Technologies/rrt-advocate) |
| Sleepwalker | [sleepwalker](https://github.com/NeuroLift-Technologies/sleepwalker) |
| SDL | [nlt-sdl](https://github.com/NeuroLift-Technologies/nlt-sdl) |
| ASFDK | [asfdk](https://github.com/NeuroLift-Technologies/asfdk) |
| Harness | [asfdk-harness](https://github.com/NeuroLift-Technologies/asfdk-harness) |
| Independent validation | [nlt-redteam](https://github.com/NeuroLift-Technologies/nlt-redteam) |

---

## ASFDK Language Ports

ASFDK supports multiple programming languages and runtime ecosystems, enabling developers to integrate and deploy the Solidarity Framework within their technology stacks.

The TypeScript npm package is the canonical reference implementation. Python is maintained alongside TypeScript in this repository. Additional language ports are maintained in their respective repositories.

| Language | Repository | Target ecosystem |
|---|---|---|
| TypeScript | [asfdk](https://github.com/NeuroLift-Technologies/asfdk) | Node.js / JavaScript |
| Python | [asfdk](https://github.com/NeuroLift-Technologies/asfdk) | Python |
| C# | [asfdk-csharp](https://github.com/NeuroLift-Technologies/asfdk-csharp) | .NET |
| C++ | [asfdk-cplus](https://github.com/NeuroLift-Technologies/asfdk-cplus) | Native applications / Unreal Engine |
| Go | [asfdk-go](https://github.com/NeuroLift-Technologies/asfdk-go) | Go services and agents |
| Rust | [asfdk-rust](https://github.com/NeuroLift-Technologies/asfdk-rust) | Native and systems-level applications |
| Kotlin | [asfdk-kotlin](https://github.com/NeuroLift-Technologies/asfdk-kotlin) | JVM / Kotlin |
| Java | [asfdk-java](https://github.com/NeuroLift-Technologies/asfdk-java) | JVM / Java |

**Cross-Language Alignment**

All language ports are expected to preserve the architectural ownership boundaries, governance semantics and human-authority principles established by the Solidarity Framework. Language-specific implementation differences are permitted where necessary but must not alter governance semantics or introduce competing sources of authority.

Each repository maintains its own installation instructions, implementation documentation, compatibility information and validation status. Feature parity, runtime enforcement coverage and production readiness must be independently established for each implementation.

**Multiple languages. One governance architecture.**

---

## License

This project is licensed under the Apache License 2.0 — see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- **NeuroLift Technologies** — Core AI-fusion framework and methodology
- **Human & AI ElevAItion Foundation (HAIEF)** — Governance standards
- **ADHD Community** — Feedback and real-world testing
- **Open Source Contributors** — Various libraries and tools
