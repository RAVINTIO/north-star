# Execution Plan - ship-draft

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000079-ship-draft
**Version:** 0.31.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Builds REQ-001 to REQ-003 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-ship-draft.md](requirements/req-001-ship-draft.md) | The draft mode writes the changelog and build report sections |
| [req-002-pr-request.md](requirements/req-002-pr-request.md) | The PR mode writes the request and runs both checks |
| [req-003-ship-skill-text.md](requirements/req-003-ship-skill-text.md) | Ship names the script under the body cap |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Performance | Each mode stays fast | Under 2 seconds | a timed test |
| NFR-002 | Security | No matched credential leaves the script | The output never holds the value | a test |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

Not applicable. The feature stores no data.

## Component Interactions

```mermaid
flowchart LR
    L[Like run archive] -->|--from| D[ship-draft.mjs]
    D --> C[plan/changelog]
    D --> B[plan/current/build-report.md]
    A[This run's archive] -->|--pr| D
    D -->|check-attribution.mjs| R[PR request JSON]
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| New script | none found, `ship-draft.test.mjs` is new | U1 |
| Ship skill text | `host-commands.test.mjs:19` and `:27`, `housekeeping.test.mjs:69`, `body-trim.test.mjs:11` | U2 |
| Overview change | `loop-continue.test.mjs:387` and `p0-draft.test.mjs:78` read other lines | U3 |
| Version bump to 0.31.0 | none found | U3 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/scripts/ship-draft.mjs` | new | U1 |
| `ravintio-north-star/tests/ship-draft.test.mjs` | new | U1 |
| `ravintio-north-star/skills/ravintio-ship/SKILL.md` | 47449b0 | U2 |
| `docs/architecture-overview.md` | df0a59a | U3 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `ravintio-north-star/scripts/ship-draft.mjs`, `ravintio-north-star/tests/ship-draft.test.mjs` | 1 | U2 names its modes | none |
| U2 | U1 | `ravintio-north-star/skills/ravintio-ship/SKILL.md`, `.claude/skills/ravintio-ship/SKILL.md` | 2 | It describes U1 | none |
| U3 (living docs) | U2 | `docs/architecture-overview.md` | 3 | It describes U1 and U2 | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | A like run's changelog sits at `plan/changelog/{old-id}-*.md` | The draft mode writes no changelog and says so |

## Open Questions

None.
