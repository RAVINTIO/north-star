# Execution Plan - p0-response-cut

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000077-p0-response-cut
**Version:** 0.27.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Builds REQ-001 to REQ-003 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-run-start-facts.md](requirements/req-001-run-start-facts.md) | `run-start.mjs` prints the facts P0 needs |
| [req-002-p0-draft.md](requirements/req-002-p0-draft.md) | `p0-draft.mjs` drafts P0 from a matching run |
| [req-003-phase-usage.md](requirements/req-003-phase-usage.md) | `build-log-phase.mjs` prints each argument form |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Cost | P0 of the small run takes fewer responses | 18 or fewer | the meter in row 27 |
| NFR-002 | Performance | Each script ends fast | Under 2 seconds | a timed test |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

Not applicable. The feature stores no data.

## Component Interactions

```mermaid
flowchart LR
    RS[run-start.mjs] -->|Like run line| A[agent]
    A -->|runs| PD[p0-draft.mjs]
    PD -->|reads| AR[plan/_archive/run]
    PD -->|writes| C[plan/current drafts]
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| `run-start.mjs` output change | `ravintio-north-star/tests/run-scripts.test.mjs:39` matches stdout lines that stay | U1 |
| New script | none found | U2 |
| `build-log-phase.mjs` usage change | `ravintio-north-star/tests/phase-block.test.mjs:106` expects exit 2 and a `build-log-phase:` prefix, which stay | U3 |
| P0 start reference change | none found | U4 |
| Overview change | none found | U4 |
| Version bump to 0.27.0 | none found | U4 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/scripts/run-start.mjs` | 8677e6b | U1 |
| `ravintio-north-star/tests/run-scripts.test.mjs` | 8677e6b | U1 |
| `ravintio-north-star/scripts/p0-draft.mjs` | new | U2 |
| `ravintio-north-star/tests/p0-draft.test.mjs` | new | U2 |
| `ravintio-north-star/scripts/build-log-phase.mjs` | ec0958d | U3 |
| `ravintio-north-star/tests/phase-block.test.mjs` | ec0958d | U3 |
| `ravintio-north-star/skills/ravintio-orchestrator/references/orchestrator-p0-start-actions.md` | 8677e6b | U4 |
| `docs/architecture-overview.md` | a33e939 | U4 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `ravintio-north-star/scripts/run-start.mjs`, `ravintio-north-star/tests/run-scripts.test.mjs` | 1 | none | none |
| U2 | none | `ravintio-north-star/scripts/p0-draft.mjs`, `ravintio-north-star/tests/p0-draft.test.mjs` | 1 | none | none |
| U3 | none | `ravintio-north-star/scripts/build-log-phase.mjs`, `ravintio-north-star/tests/phase-block.test.mjs` | 1 | none | none |
| U4 (living docs) | U1, U2, U3 | `ravintio-north-star/skills/ravintio-orchestrator/references/orchestrator-p0-start-actions.md`, `.claude/skills/ravintio-orchestrator/references/orchestrator-p0-start-actions.md`, `docs/architecture-overview.md` | 2 | It describes what U1 to U3 built | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | Archive folders sort by feature id | `Last archive:` names an older run |

## Open Questions

None.
