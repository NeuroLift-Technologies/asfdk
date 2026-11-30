# Active Threads — NeuroLift-Technologies/asfdk
> OTOI §4.1 Step 4 · Read before starting any work to avoid conflicts
> Last updated: 2026-11-29

---

## How to Use This File

This file tracks all **current and recently completed** work threads in this repository. Before starting any task, you must:

1. Read this file in its entirety
2. Identify any active threads related to your task
3. Check for potential conflicts with in-progress work
4. Register your new thread in the **Active Threads** section below
5. Move completed threads to **Completed Threads** when done

**Update this file as part of your first commit when starting a thread, and as part of your handoff record when closing one.**

---

## Active Threads

### THREAD-016 — RRTA and SDL at the TypeScript model boundary

| Field | Value |
|---|---|
| **Thread ID** | THREAD-016 |
| **Status** | Phase 4 preview under review in [PR #45](https://github.com/NeuroLift-Technologies/asfdk/pull/45) |
| **Started** | 2026-11-29 |
| **Owner** | Codex |
| **Branch** | `codex/rrta-phase-4` |
| **Task** | Route model steps through SDL and apply RRTA persona guidance with consent and independent review. |
| **Scope** | TypeScript SDK adapter, tests, and host integration guide. |
| **Blockers** | GitHub Actions billing lock blocks merge verification. Host adoption and independent validation are required before release. See [RRTA escalation #57](https://github.com/NeuroLift-Technologies/rrt-advocate/issues/57). |
| **Related Issue** | [RRTA #55](https://github.com/NeuroLift-Technologies/rrt-advocate/issues/55) |

### THREAD-015 — Retire the ASFDK archive
| Field | Value |
|---|---|
| **Thread ID** | THREAD-015 |
| **Status** | 🟡 Pending review |
| **Started** | 2026-11-22 |
| **Owner** | Codex |
| **Branch** | `codex/retire-asfdk-archive` |
| **Task** | Retire the superseded archive and link its historical revision. |
| **Scope** | `legacy/`, archive references in documentation, and coordination records. |
| **Blockers** | None |
| **Related PR** | [#43](https://github.com/NeuroLift-Technologies/asfdk/pull/43) |
| **Notes** | Next action: review the archive retirement PR. |

### THREAD-017 — ASFDK README architectural reconciliation (NLT-HND-2026-001-ASFDK-README)

| Field | Value |
|---|---|
| **Thread ID** | THREAD-017 |
| **Status** | 🟡 In Progress — review feedback addressed; awaiting re-review |
| **Started** | 2026-11-29 |
| **Owner** | Vibe (Mistral Vibe) |
| **Branch** | `vibe/readme-architectural-reconciliation-a0c536` |
| **Task** | Reconcile the root README with the owner-established Solidarity Framework architecture per handoff NLT-HND-2026-001-ASFDK-README (from ChatGPT, chain 1 of 2): correct ASFDK identity, restore ASFDK-Dev/ASFDK-Deploy pathways, document the four pillars, TOI/OTOI framework integration, three integration levels, SDL/supporting components, RRTA and Sleepwalker product identity, related repos and language ports. Documentation-only scope — no source, manifest, export or dependency changes. |
| **Scope** | `README.md`, `docs/active-threads.md`, `docs/agent-log/registrations/`, `docs/agent-log/handoffs/` |
| **Blockers** | Human review and merge approval required (Joshua W. Dorsey, Sr.). Known discrepancies reported in the PR description (e.g. package manifests describe ASFDK as "Development Kit" while the owner-confirmed expansion is "Deployment Kit"; manifests intentionally left unchanged). |
| **Related PR** | [#46](https://github.com/NeuroLift-Technologies/asfdk/pull/46) |
| **Notes** | Handoff record: `docs/agent-log/handoffs/2026-11-29-vibe-readme-reconciliation.json`. Source-code remediation (dependency/re-export questions) escalated as separate proposed tasks — not authorized under this handoff. 2026-11-29: addressed JDUB1216 review on #46 (SDL routing contract per NLT-SPEC-SDL-1.0.0, UNIFIED production-readiness wording, quickstart qualification, governance-layer link); quickstart reconciliation itself left as a separate owner-directed task. |

---

## Completed Threads

<!-- Move threads here when closed. Retain for 30 days after completion. -->

### THREAD-014 — Route EMOTIONAL_ASSESSMENT to RRT whenever RRT is active
| Field | Value |
|---|---|
| **Thread ID** | THREAD-014 |
| **Status** | ✅ Merged |
| **Started** | 2026-11-04 |
| **Completed** | 2026-11-04 |
| **Owner** | Claude Code (owner-directed from nlt-pi) |
| **Branch** | `ccr-0d5033af-1rkbla` |
| **Task** | The foundation called RRT on an emotional assessment only when Sleepwalker raised a handoff, so statements RRT recognizes (for example "I want to die": RRT alone returns emergency / 1.0) were never assessed, and `CRISIS_ONLY` mode ignored emotional assessments entirely. |
| **Scope** | `packages/asfdk/src/foundation.ts`, `src/asfdk/foundation.py`, tests for both, `docs/agent-log/*`, `docs/escalations/*`, this file |
| **Blockers** | None for this change. Statements RRT's patterns miss are tracked in NeuroLift-Technologies/rrt-advocate #49 and #50. |
| **Related PR** | [asfdk#41](https://github.com/NeuroLift-Technologies/asfdk/pull/41); related: rrt-advocate#49, #50, asfdk-harness#36, nlt-pi#16 |
| **Notes** | Behavior change on a versioned public API; approval recorded in `docs/escalations/2026-11-04-emotional-assessment-rrt-routing-approved.md`. No version bump, build, or publish done; those are the owner's. |

### THREAD-013 — Repair asfdk 0.3.0 PyPI release and ship 0.3.1
| Field | Value |
|---|---|
| **Thread ID** | THREAD-013 |
| **Status** | ✅ Merged |
| **Started** | 2026-09-18 |
| **Completed** | 2026-09-18 |
| **Owner** | Cline (coding-agent) |
| **Branch** | `fix/0.3.1-pypi-release` |
| **Task** | Fix the broken published asfdk 0.3.0 wheel (hard `ImportError` on `import asfdk`) and ship a corrected 0.3.1 to PyPI. |
| **Scope** | `src/asfdk/toi_bootstrap.py` (new), `src/asfdk/foundation.py`, `src/asfdk/integration/sleepwalker.py`, `src/asfdk/types.py`, `src/asfdk/__init__.py`, `pyproject.toml`, `packages/asfdk/package-lock.json`, `tests/test_provenance.py` (new) |
| **Blockers** | None. The PyPI index lists asfdk 0.3.1. |
| **Related PR** | [#39](https://github.com/NeuroLift-Technologies/asfdk/pull/39) |
| **Notes** | Root cause of 0.3.0 breakage: PR #31 inlined `TOIDocumentGenerator` from `nlt_toi`, but `nlt-toi` 1.0.0 (published) does not ship it. Fix: `toi_bootstrap.py` uses the pillar generator when present, else a canonical `DEFAULT_DOCUMENT` fallback that is still validated through `nlt_toi.parse_toi` (fail-loud preserved; source surfaced in `get_system_status()`). Also fixes: Sleepwalker adapter now mirrors real pillar `EmotionalState` fields (0.3.0 read nonexistent `.state`/`.raw_scores`), top-level channel provenance on `UserInteraction` (D2/D4), D5 gate-up predicate (untrusted channel + high-severity crisis), RRT error boundary on crisis routes. Lockfile regenerated for `@neurolift-technologies/toi@^1.0.3` — closes the blocker recorded in THREAD-011's npm side. Verification: pytest 59/59; `python -m build` sdist+wheel; clean-venv install of the wheel (real PyPI pillar deps) with end-to-end probes — all passed. Handoff: `docs/agent-log/handoffs/2026-09-18-cline-031-release.json`. |

### THREAD-012 — Python/TypeScript Alignment: Security & Provenance Parity
| Field | Value |
|---|---|
| **Thread ID** | THREAD-012 |
| **Status** | ✅ Merged |
| **Started** | 2026-08-19 |
| **Completed** | 2026-08-19 |
| **Owner** | AI CTO Agent (ai_cto_agent) |
| **Branch** | `fix/python-ts-alignment` |
| **Task** | Bring Python packages to feature parity with TypeScript across all pillar repos. ASFDK integration adapters missing security/provenance features. Pillar repos (nlt-toi, nlt-otoi, rrt-advocate, sleepwalker) are aligned. |
| **Scope** | `src/asfdk/types.py`, `src/asfdk/prompt_defense.py` (new), `src/asfdk/integration/rrt.py`, `src/asfdk/integration/sleepwalker.py`, `src/asfdk/__init__.py`, `tests/test_prompt_defense.py` (new), `tests/test_channel.py` (new) |
| **Blockers** | None |
| **Related PR** | https://github.com/NeuroLift-Technologies/asfdk/pull/32 |
| **Notes** | Handoff from ai_cofounder_agent (2026-08-19T03:55:28Z). **Audit results:** nlt-toi ✅ aligned, nlt-otoi ✅ aligned, rrt-advocate ✅ aligned, sleepwalker ✅ aligned. **Gaps only in ASFDK integration adapters:** fixed Channel enum, prompt_defense.py, channel provenance in RRT/Sleepwalker, input sanitization, security event logging. Legacy Python in `/legacy` dirs is properly deprecated. All 34 tests pass. Pillar packages installed from top-level repos (nlt-toi 1.0.0, nlt-otoi 1.2.0, rrt-advocate 0.1.1, sleepwalker-protocol 1.0.1). Remediation plan: `docs/python-ts-alignment-remediation-plan.md`. **Review (2026-08-19, pool-agent):** Reviewed all 5 files against TS canonical source. 39/39 tests green (34 + 5 TOI bootstrap). End-to-end smoke tests pass. One fix applied: rrt.py reset_session() now calls engine.reset_session() instead of destroying the engine (TS fidelity). Handoff: `docs/agent-log/handoffs/2026-08-19-pool-thread-012-review.json`. **CodeRabbit review (2026-08-19):** 9 findings addressed — safe content on flagged paths, LENGTH_EXCEEDED event mapping, assess_interaction sanitization, provenance type exports, documentation reconciliation. |

### THREAD-011 — Generate TOI before component activation (toi bootstrap)
| Field | Value |
|---|---|
| **Thread ID** | THREAD-011 |
| **Status** | ✅ Merged |
| **Started** | 2026-08-16 |
| **Completed** | 2026-08-16 |
| **Owner** | opencode |
| **Branch** | `feature/toi-bootstrap` |
| **Task** | Run the TOI generator during foundation initialization so the active `.toi` document is produced/validated before any component activates (fail-loud). |
| **Scope** | `src/asfdk/{foundation,types,create_foundation}.py`, `tests/test_toi_bootstrap.py`, `packages/asfdk/src/{foundation,types}.ts`, `packages/asfdk/tests/toi-bootstrap.test.ts`, `packages/asfdk/package.json` |
| **Blockers** | None. TOI 1.0.3 is published on npm and the ASFDK lockfile update landed in PR #39. |
| **Related PR** | https://github.com/NeuroLift-Technologies/asfdk/pull/31 |
| **Notes** | Python depends on `nlt_toi.TOIDocumentGenerator` (nlt-toi PR #30). Depends on nlt-toi PRs #30 and #31. Verified: pytest 5/5, vitest 50/50 (via local file: override), governance 25 checks. |

### THREAD-010 — Version bump 0.2.3 → 0.2.4 (post prompt-injection defense merge)
| Field | Value |
|---|---|
| **Thread ID** | THREAD-010 |
| **Status** | ✅ Merged |
| **Started** | 2026-08-04 |
| **Completed** | 2026-08-04 |
| **Owner** | POOL (agent) |
| **Branch** | `chore/bump-asfdk-to-0.2.4` |
| **Task** | Bump @neurolift-technologies/asfdk from 0.2.3 to 0.2.4 following merge of PR #28 (prompt injection defense). Ships Channel provenance (#24) + prompt injection defense (#28) to npm. |
| **Scope** | `packages/asfdk/package.json`, `packages/asfdk/package-lock.json`, `docs/active-threads.md` |
| **Blockers** | None |
| **Related PR** | [#29](https://github.com/NeuroLift-Technologies/asfdk/pull/29) |
| **Notes** | Agent Commit Format Check PASS (proper [POOL] prefix). CodeQL skipped (no code changes to scan — version bump only). build-and-deploy fail is pre-existing (Dockerfile path issue). All Analyze/GitGuardian/validate checks pass. Depends on PRs #24 and #28 being merged (both are). Harness PR #20 depends on `^0.2.2` which is satisfied by 0.2.4. |

---

### THREAD-008 — asfdk provenance defense — channel classification
| Field | Value |
|---|---|
| **Thread ID** | THREAD-008 |
| **Status** | ✅ Complete |
| **Started** | 2026-08-04 |
| **Completed** | 2026-08-04 |
| **Owner** | OpenCode CTO Orchestrator (big-pickle) |
| **Branch** | `nlt/asfdk-provenance-defense` — merged to `main` (`a5cc746`, 2026-08-04T11:28:47Z) |
| **Task** | Execute plan `asfdk-provenance-defense`: add channel provenance to ASFDK foundation — Channel enum (D3), optional channel field (D2), normalizeChannel, trusted channel assignment (D6), gateUp escalation (D5), anti-spoofing (D4), mode fail-loud (T16), typed boundaries replacing `any`, D4-restricted tool schemas, D8 dependency bump to ^0.2.2 |
| **Scope** | `packages/asfdk/src/types.ts`, `packages/asfdk/src/foundation.ts`, `packages/asfdk/src/integration/sleepwalker.ts`, `packages/asfdk/src/integration/rrt.ts`, `packages/asfdk/src/index.ts`, `packages/asfdk/tests/index.test.ts`, `packages/asfdk/package.json`, `packages/asfdk/package-lock.json` |
| **Blockers** | None |
| **Related PR** | #24 — merged to `main` (`a5cc746`) |
| **Notes** | 32/32 vitest green, tsc strict + declarations clean, version 0.2.2. npm pack tarball install verified in both `~/.config/opencode` and `asfdk-harness` (real dirs, NOT symlinks). Post-restart runtime verified (log run 4520e8d3). npm publish @neurolift-technologies/asfdk@0.2.2 SUCCESS. NLT-DEV-OTOI.md version bump to ORG-DEV-OTOI-1.0.3 in PR #26. Handoff record: `docs/agent-log/handoffs/2026-08-04-ses_034c5e854ffeP20Omx3y2OdOfV.json`. |

### THREAD-009 — ASFDK harness provenance defense: channel classification (C5 harness wiring)
| Field | Value |
|---|---|
| **Thread ID** | THREAD-009 |
| **Status** | ✅ Complete |
| **Started** | 2026-08-04 |
| **Completed** | 2026-08-04 |
| **Owner** | OpenCode CTO Orchestrator (background lane) |
| **Branch** | `nlt/asfdk-harness-provenance-defense` — merged to `main` (`e3bc1b6`, 2026-08-04T11:29:57Z) |
| **Task** | Implement plan `asfdk-provenance-defense` C5 (tasks 9-11): harness control-plane wiring — typed boundaries replacing `any` in harness.ts, channel pass-through (absent → `unknown`) in assessText/processInteraction, mode-string normalization/fail-loud (T16), D4-restricted tool schemas on mcp-server.ts + tools.ts (user_input rejected at tool seams), index.ts system/user_input channel tags |
| **Scope** | `src/harness.ts`, `src/mcp-server.ts`, `src/index.ts`, `src/tools.ts`, `test/harness.test.ts`, `test/tools.test.ts`, `test/asfdk-wiring.test.ts`, `docs/active-threads.md` |
| **Blockers** | None |
| **Related PR** | #20 — merged to `main` (`e3bc1b6`) |
| **Notes** | 67/67 npm test green, npm run check + npm run build clean. D8 dependency bump ^0.2.2. Post-restart control plane verified live (log run 4520e8d3). npm publish @neurolift-technologies/asfdk@0.2.2 SUCCESS (prerequisite asfdk PR #24 landed first). NLT-DEV-OTOI.md version bump to ORG-DEV-OTOI-1.0.3 in PR #26. Handoff record: `docs/agent-log/handoffs/2026-08-04-ses_034c5e854ffeP20Omx3y2OdOfV.json`. |

### THREAD-007 — Repository Cleanup: Archive Legacy Python, Rewrite Docs
| Field | Value |
|-------|-------|
| **Thread ID** | THREAD-007 |
| **Status** | ✅ Complete |
| **Started** | 2026-07-31 |
| **Completed** | 2026-07-31 |
| **Owner** | OpenCode CTO Orchestrator (SWE) |
| **Branch** | `cleanup/asfdk-legacy-archive` |
| **Task** | Archive/deprecate Python-era legacy files, rewrite stale docs to match published npm+PyPI APIs, clean untracked artifacts |
| **Scope** | `legacy/` (new), `README.md`, `docs/dev/quickstart.md`, `docs/deploy/quickstart.md`, `docs/unified_architecture.md`, `docs/EVOLUTION_STORY.md`, `docs/repo-review-2026-05-29.md`, `.nltotoi/.nltotoi/` (removed), `__pycache__/`, `asfdk.egg-info/`, `.swp_storage/` (removed), `docs/active-threads.md` |
| **Blockers** | None |
| **Related PR** | TBD |
| **Notes** | Legacy dirs/files moved to `legacy/` with `DEPRECATED.md` index. Root README rewritten to document both npm (`packages/asfdk/`) and PyPI (`src/asfdk/`) APIs. Dev/deploy quickstarts updated for npm/PyPI install. Three stale architecture docs marked deprecated with headers. Nested `.nltotoi/.nltotoi/` duplicate removed. Untracked artifacts cleaned. THREAD-006 marked complete. |

### THREAD-006 — Cloudflare Workers Runtime
| Field | Value |
|-------|-------|
| **Thread ID** | THREAD-006 |
| **Status** | ✅ Complete |
| **Started** | 2026-05-21 |
| **Completed** | 2026-07-31 |
| **Owner** | Claude Code (claude-sonnet-4-6) |
| **Branch** | `claude/asfdk-agent-generator-jt1k6` |
| **Task** | Build ASFDK Solidarity Layer as a deployable Cloudflare Worker (RRT Advocate, NLT-OTOI, Sleepwalker as HTTP service endpoints, callable via service binding) |
| **Scope** | `workers/` (new), `docs/cloudflare-workers-deployment.md` (new), `docs/active-threads.md` |
| **Blockers** | Requires KV and D1 IDs to be filled in by Joshua W. Dorsey, Sr. before deployment |
| **Related PR** | TBD |
| **Notes** | `hosting/` (Next.js landing page) is NOT modified. Workers AI default model: `@cf/meta/llama-4-scout-17b-instruct-fp8`. Crisis threshold logic must not be changed without Joshua's approval. Marked complete as part of THREAD-007 repo cleanup — workers deliverable exists at `workers/` and is a separate deliverable per root README. |

### THREAD-005 — Security: Fix PostCSS XSS Vulnerability
| Field | Value |
|-------|-------|
| **Thread ID** | THREAD-005 |
| **Status** | ✅ Complete |
| **Started** | 2026-05-07 |
| **Completed** | 2026-05-07 |
| **Owner** | GitHub Copilot (@copilot) — session a575b854 |
| **Branch** | `copilot/fix-postcss-xss-vulnerability` |
| **Task** | Resolve Dependabot alert #10: PostCSS XSS via unescaped </style> in CSS Stringify Output. Bumped postcss from 8.4.31 to 8.5.14 via npm override in hosting/package.json |
| **Scope** | `hosting/package.json`, `hosting/package-lock.json` |
| **Blockers** | None |
| **Related PR** | https://github.com/NeuroLift-Technologies/solidarity-framework/pull/16 |
| **Notes** | Medium severity. All 10 Dependabot alerts (#1–10) now in fixed or safe state. Used npm overrides field to pin postcss >= 8.5.14 as the clean transitive-dependency fix. |

### THREAD-001— Governance File Bootstrap
| Field | Value |
|-------|-------|
| **Thread ID** | THREAD-001 |
| **Status** | ✅ Complete |
| **Started** | 2025-04-04 |
| **Completed** | 2026-05-02 |
| **Owner** | GitHub Copilot (@copilot) — session c9d4 |
| **Branch** | `copilot/work-on-active-threads-again` |
| **Task** | Create the `sync-governance-public.yml` workflow to bootstrap governance files from solidarity-framework into the `NeuroLift-Technologies/.github` public repo |
| **Scope** | `.github/workflows/sync-governance-public.yml` — all other governance files (CLAUDE.md, AGENTS.md, docs/, templates/, SOPs/, ISSUE_TEMPLATE/agent-escalation.md, ISSUE_TEMPLATE/governance-proposal.md, .nltotoi/) already existed from prior threads |
| **Blockers** | None — workflow created. Requires `GOVERNANCE_SYNC_TOKEN` secret (PAT with `contents: write` on NeuroLift-Technologies/.github) to be configured by Joshua W. Dorsey, Sr. before the workflow can push to the target repo |
| **Related PR** | `copilot/work-on-active-threads-again` |
| **Notes** | Resumed and completed by session c9d4 per explicit user instruction. The `sync-governance-public.yml` workflow syncs AGENTS.md, NLT-DEV-OTOI.md, SOPs/, templates/, ISSUE_TEMPLATE/agent-escalation.md, ISSUE_TEMPLATE/governance-proposal.md, PULL_REQUEST_TEMPLATE/agent-contribution.md, and .nltotoi/ to NeuroLift-Technologies/.github on every push to main/master that touches those files, plus supports workflow_dispatch with a dry-run option. A human must add the GOVERNANCE_SYNC_TOKEN secret once before the first run. |

### THREAD-004 — Solidarity Framework Skills
| Field | Value |
|-------|-------|
| **Thread ID** | THREAD-004 |
| **Status** | ✅ Complete |
| **Started** | 2026-04-28 |
| **Completed** | 2026-05-02 |
| **Owner** | GitHub Copilot (@copilot) |
| **Branch** | `copilot/create-skills-for-solidarity-framework` |
| **Task** | Create standalone skill files for each Solidarity Framework component (RRT Advocate, NLT-OTOI, Sleepwalker Protocol, Unified Foundation) to enable modular adoption |
| **Scope** | `agents/rrt-advocate-skill.md`, `agents/nlt-otoi-skill.md`, `agents/sleepwalker-skill.md`, `agents/solidarity-foundation-skill.md`, `docs/active-threads.md`, `docs/agent-log/registrations/`, `docs/agent-log/handoffs/` |
| **Blockers** | None |
| **Related PR** | Branch `copilot/create-skills-for-solidarity-framework` |
| **Notes** | All four skill files verified present and complete as of 2026-05-02. Closed by GitHub Copilot session c9d2. |

### THREAD-003 — Governance Enforcement for Remote Agents
| Field | Value |
|-------|-------|
| **Thread ID** | THREAD-003 |
| **Status** | ✅ Complete |
| **Started** | 2026-04-28 |
| **Completed** | 2026-05-02 |
| **Owner** | GitHub Copilot (@copilot) |
| **Branch** | `copilot/update-deployment-instructions` |
| **Task** | Investigate root cause of VS Code Copilot Agents - Insiders not following governance; implement fixes to enforce OTOI §4.1 session start protocol for all remote agents |
| **Scope** | `.github/copilot-instructions.md`, `.github/PULL_REQUEST_TEMPLATE.md`, `.github/workflows/validate-governance.yml`, `docs/active-threads.md` |
| **Blockers** | None |
| **Related PR** | Branch `copilot/update-deployment-instructions` |
| **Notes** | Root cause: `.github/copilot-instructions.md` contained no OTOI governance protocol — only generic coding standards. VS Code Copilot reads this file at session start; without governance instructions there, it had no awareness of SOP-NLT-001. Three fixes: (1) copilot-instructions.md updated with full OTOI session start protocol, commit format, guardrails, escalation triggers, and handoff requirement; (2) PULL_REQUEST_TEMPLATE.md updated with governance checklist; (3) validate-governance.yml updated with agent-commit-format CI job. All three files verified complete 2026-05-02 by GitHub Copilot session c9d2. |

### THREAD-002 — Governance File Repository Scoping
| Field | Value |
|-------|-------|
| **Thread ID** | THREAD-002 |
| **Status** | ✅ Complete |
| **Started** | 2026-04-28 |
| **Completed** | 2026-05-02 |
| **Owner** | GitHub Copilot (@copilot) |
| **Branch** | `copilot/update-deployment-instructions` |
| **Task** | Update all governance files pulled in from .github-private to replace generic/template references with solidarity-framework–specific values (repo name, paths, URLs) |
| **Scope** | `AGENTS.md`, `NLT-DEV-OTOI.md`, `SOPs/new-agent-onboarding.md`, `SOPs/repo-governance-setup.md`, `SOPs/incident-response.md`, `SOPs/SOPs/new-agent-onboarding.md`, `SOPs/SOPs/repo-governance-setup.md`, `SOPs/SOPs/incident-response.md`, `agents/nlt-governance-steward.md`, `.nltotoi/index/governance-files.md`, `.nltotoi/.nltotoi/README.md`, `.nltotoi/.nltotoi/index/governance-files.md`, `.nltotoi/.nltotoi/proposals/validation-roadmap.md`, `nltotoi.json`, `docs/agent-log/README.md`, `docs/escalations/README.md`, `ISSUE_TEMPLATE/governance-proposal.md`, `rrt-advocate/CLAUDE.md`, `file-structure.md`, `agents/swe-agent.md` (new) |
| **Blockers** | None |
| **Related PR** | Branch `copilot/update-deployment-instructions` |
| **Notes** | Governance session artifacts (registration, this thread entry, handoff record) were filed retroactively per §2.1 transparency requirement. Work commits: `8b594e6`, `92618ca`. No architectural decisions were made; all changes were scoping/naming corrections only. |

### THREAD-ASK-remove-aimybox — Remove Aimybox / voice interface layer
| Field | Value |
|-------|-------|
| **Thread ID** | THREAD-ASK-remove-aimybox |
| **Status** | ✅ Complete |
| **Completed** | 2026-04-24 |
| **Owner** | CURSOR |
| **Branch** | `cursor/review-fix-refresh-and-build-repo-5f72` |
| **Summary** | Removed voice integration module and all Aimybox/voice routing from unified core; RRT-to-TOI-OTOI path uses `rrt_to_framework` + `ingest_rrt_crisis_context`; documentation and config updated; `tests/integration_test.py` 4/4. |

### THREAD-ASK-align-solidarity-kit — Align PR with Agent Solidarity Kit (main)
| Field | Value |
|-------|-------|
| **Thread ID** | THREAD-ASK-align-solidarity-kit |
| **Status** | ✅ Complete |
| **Completed** | 2026-04-21 |
| **Owner** | CURSOR |
| **Branch** | `cursor/review-fix-refresh-and-build-repo-5f72` |
| **Summary** | Documentation and messaging aligned to Agent Solidarity Kit; unified core package renamed to `core_coordination` to avoid `coordination` namespace clash with `rrt-advocate`; (superseded) earlier voice stub removed in THREAD-ASK-remove-aimybox. |

---

## Thread Registry Format

When adding a new thread, copy this template:

```markdown
### THREAD-XXX — [Short Title]
| Field | Value |
|-------|-------|
| **Thread ID** | THREAD-XXX |
| **Status** | 🟡 In Progress / 🔴 Blocked / ✅ Complete |
| **Started** | YYYY-MM-DD |
| **Owner** | [Agent name or human] |
| **Branch** | `branch-name` |
| **Task** | [One-sentence description] |
| **Scope** | [Files or areas affected] |
| **Blockers** | [None, or description] |
| **Related PR** | [PR URL or TBD] |
| **Notes** | [Any relevant context for future agents] |
```

---

## Conflict Avoidance Rules

- **One agent per thread** — if you need to hand off a thread, write a handoff record first
- **Do not modify files owned by another active thread** without explicit coordination
- **If you see a conflict**, stop and escalate via the `agent-escalation` issue template
- **Stale threads** (no update in 7+ days) should be escalated to Joshua W. Dorsey, Sr. for disposition

---

*This file is part of the ORG-DEV-OTOI-1.0.3 governance framework for NeuroLift Technologies.*
