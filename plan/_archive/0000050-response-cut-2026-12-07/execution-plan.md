# Execution Plan - response-cut

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000050-response-cut
**Version:** 0.6.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Makes the rule changes for REQ-001 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-response-cut.md](requirements/req-001-response-cut.md) | Four rules join steps into fewer responses, and the baseline command prints TAP |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Cost | A small run needs fewer responses | 10 fewer responses than the 56 of 0000049 | Row 6 meter output |
| NFR-002 | Fidelity | The `.claude/` copies match the pack | 0 differing files apart from `.ravintio-manifest` | `diff -rq ravintio-north-star/skills .claude/skills` |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

Not applicable. The feature owns no data.

## Component Interactions

```mermaid
flowchart LR
    A[phase skills] -->|name| B[ci-wait.mjs checks]
    A -->|name| C[baseline-failures.mjs record]
    D[product.yml baselineCommand] -->|TAP output| C
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Output change (rule `p0-start-baseline`) | `run-scripts.test.mjs` requires `run-start.mjs` in the rule. The edit keeps it | U1 |
| Output change (north-star Step 5) | `post-squash.test.mjs` checks the order of the Step 5 scripts. The edit keeps it | U1 |
| Output change (rule `phase-load-skill`) | none found | U1 |
| Output change (rules `p3-commit-reports`, `ship-ci-wait`) | none found | U1 |
| Output change (`baselineCommand`) | none found. `run-scripts.test.mjs` writes its own `product.yml` | U1 |
| Output change (`baselineCommand`, found in P2) | `housekeeping.test.mjs` pins the printed command. U1 updates the expected string | U1 |
| Body size (found in P2) | `skill-text-move.test.mjs` caps the four phase skill bodies at 47,891 characters. U1 keeps the added text short | U1 |
| New test file | `ravintio-north-star/tests/response-cut.test.mjs`. The `baselineCommand` glob `ravintio-north-star/tests/*.test.mjs` picks it up | U1 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/skills/ravintio-orchestrator/references/orchestrator-phase-invocation.md` | 15113a4 | U1 |
| `ravintio-north-star/skills/ravintio-orchestrator/references/orchestrator-p0-start-actions.md` | 15113a4 | U1 |
| `ravintio-north-star/skills/ravintio-validate-and-accept/SKILL.md` | 2d818b1 | U1 |
| `ravintio-north-star/skills/ravintio-ship/SKILL.md` | 2d818b1 | U1 |
| `ravintio-north-star/skills/ravintio-north-star/SKILL.md` | 15113a4 | U1 |
| `product.yml` | 8171b4a | U1 |
| `ravintio-north-star/tests/response-cut.test.mjs` | new | U1 |
| `docs/architecture-overview.md` | 2d818b1 | U2 |
| `docs/decisions-index.md` | 8171b4a | U2 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | the four rule files, their `.claude/` copies, `product.yml`, `ravintio-north-star/tests/response-cut.test.mjs` | 1 | The only code unit | none |
| U2 (living docs) | U1 | `docs/architecture-overview.md`, `docs/decisions-index.md` | 2 | It describes what U1 lands | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | A Skill call can share a response with a Bash call | The phase start saves no response |

## Open Questions

None.
