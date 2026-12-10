# Execution Plan - p0-draft-facts

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000080-p0-draft-facts
**Version:** 0.32.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Builds REQ-001 to REQ-003 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-archive-order.md](requirements/req-001-archive-order.md) | run-start orders archives by start |
| [req-002-draft-facts.md](requirements/req-002-draft-facts.md) | p0-draft fills the facts and checks prose |
| [req-003-ship-title.md](requirements/req-003-ship-title.md) | ship-draft takes the roadmap title |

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
    A[plan/_archive build logs] --> F[run-facts.mjs]
    R[plan/roadmap.md] --> F
    C[plan/changelog] --> F
    F --> S[run-start.mjs]
    F --> P[p0-draft.mjs]
    F --> D[ship-draft.mjs]
    P -->|--files| Q[prose-check.mjs]
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Archive order change | `run-scripts.test.mjs:207` and `:220` read `Last archive:` and `Like run:` | U1 |
| Draft facts | `p0-draft.test.mjs` covers the drafts | U2 |
| Ship title | `ship-draft.test.mjs:73` reads the changelog draft | U3 |
| Overview change | `loop-continue.test.mjs:387` and `p0-draft.test.mjs:78` read other lines | U4 |
| Version bump to 0.32.0 | none found | U4 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/scripts/run-facts.mjs` | new | U1 |
| `ravintio-north-star/scripts/run-start.mjs` | 6cb3b3e | U1 |
| `ravintio-north-star/tests/run-scripts.test.mjs` | 6cb3b3e | U1 |
| `ravintio-north-star/scripts/p0-draft.mjs` | 6cb3b3e | U2 |
| `ravintio-north-star/tests/p0-draft.test.mjs` | 17f51bf | U2 |
| `ravintio-north-star/scripts/ship-draft.mjs` | c4723f8 | U3 |
| `ravintio-north-star/tests/ship-draft.test.mjs` | c4723f8 | U3 |
| `docs/architecture-overview.md` | c4723f8 | U4 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `ravintio-north-star/scripts/run-facts.mjs`, `ravintio-north-star/scripts/run-start.mjs`, `ravintio-north-star/tests/run-scripts.test.mjs` | 1 | U2 and U3 import its module | none |
| U2 | U1 | `ravintio-north-star/scripts/p0-draft.mjs`, `ravintio-north-star/tests/p0-draft.test.mjs` | 2 | none | none |
| U3 | U1 | `ravintio-north-star/scripts/ship-draft.mjs`, `ravintio-north-star/tests/ship-draft.test.mjs` | 2 | none | none |
| U4 (living docs) | U2, U3 | `docs/architecture-overview.md` | 3 | It describes U1 to U3 | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | Every archived build log holds a `Pipeline start` line | That archive sorts by name |

## Open Questions

None.
