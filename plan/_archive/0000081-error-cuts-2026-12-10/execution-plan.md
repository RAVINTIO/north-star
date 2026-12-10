# Execution Plan - error-cuts

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000081-error-cuts
**Version:** 0.33.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Builds REQ-001 to REQ-003 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-confirm-stamp.md](requirements/req-001-confirm-stamp.md) | The confirm command writes the stamp |
| [req-002-green-wait.md](requirements/req-002-green-wait.md) | GREEN waits for the next second |
| [req-003-shell-rules.md](requirements/req-003-shell-rules.md) | The boot names the shell rules |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Performance | Each script stays fast | Under 2 seconds | the test durations |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

Not applicable. The feature stores no data.

## Component Interactions

```mermaid
flowchart LR
    P[build-log-phase.mjs confirm] --> D[plan/current/design.md]
    P --> L[plan/current/build-log.md]
    M[build-log-mark.mjs GREEN] --> L
    B[standard-boot.md] --> C[CLAUDE.md in a consumer repo]
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| New phase command | `phase-block.test.mjs:163` reads the usage line | U1 |
| Gate rule text | `phase-block.test.mjs:130` reads the P0 rules | U1 |
| GREEN wait | `log-fidelity.test.mjs:57` and `:70` read the refusal and the rule | U2 |
| Skill body size | `body-trim.test.mjs:11` | U2 |
| Boot text | `read-ranges.test.mjs:11`, `gates.test.mjs:48`, and `body-trim.test.mjs:20` | U3 |
| Version bump to 0.33.0 | none found | U4 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/scripts/build-log-phase.mjs` | 6cb3b3e | U1 |
| `ravintio-north-star/tests/phase-block.test.mjs` | 6cb3b3e | U1 |
| `ravintio-north-star/skills/ravintio-orchestrator/references/orchestrator-p0-gate.md` | 15113a4 | U1 |
| `ravintio-north-star/scripts/build-log-mark.mjs` | 15113a4 | U2 |
| `ravintio-north-star/tests/log-fidelity.test.mjs` | 15113a4 | U2 |
| `ravintio-north-star/skills/ravintio-implement/SKILL.md` | 47449b0 | U2 |
| `ravintio-north-star/templates/standard-boot.md` | 9334b76 | U3 |
| `ravintio-north-star/tests/read-ranges.test.mjs` | 9334b76 | U3 |
| `docs/architecture-overview.md` | 810a886 | U4 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `ravintio-north-star/scripts/build-log-phase.mjs`, `ravintio-north-star/tests/phase-block.test.mjs`, `ravintio-north-star/skills/ravintio-orchestrator/references/orchestrator-p0-gate.md` | 1 | none | none |
| U2 | none | `ravintio-north-star/scripts/build-log-mark.mjs`, `ravintio-north-star/tests/log-fidelity.test.mjs`, `ravintio-north-star/skills/ravintio-implement/SKILL.md` | 1 | none | none |
| U3 | none | `ravintio-north-star/templates/standard-boot.md`, `ravintio-north-star/tests/read-ranges.test.mjs` | 1 | none | none |
| U4 (living docs) | U1, U2, U3 | `docs/architecture-overview.md` | 2 | It describes U1 to U3 | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | A wait of under 1 s per GREEN costs less than a refused call | A slower P2 |

## Open Questions

None.
