# Execution Plan - phase-next

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000083-phase-next
**Version:** 0.35.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Builds REQ-001 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-phase-next.md](requirements/req-001-phase-next.md) | One command closes a phase and opens the next |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Performance | The script stays fast | Under 2 seconds | the test durations |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

Not applicable. The feature stores no data.

## Component Interactions

```mermaid
flowchart LR
    A[agent] -->|next n --skills s| P[build-log-phase.mjs]
    P --> L[plan/current/build-log.md]
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| New command | `phase-block.test.mjs:163` reads the usage line | U1 |
| Phase rule text | `phase-block.test.mjs:130` reads the phase rules | U1 |
| Version bump to 0.35.0 | none found | U2 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/scripts/build-log-phase.mjs` | e04d33b | U1 |
| `ravintio-north-star/tests/phase-block.test.mjs` | e04d33b | U1 |
| `ravintio-north-star/skills/ravintio-orchestrator/references/orchestrator-phase-invocation.md` | 2d5144a | U1 |
| `docs/architecture-overview.md` | afd9813 | U2 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `ravintio-north-star/scripts/build-log-phase.mjs`, `ravintio-north-star/tests/phase-block.test.mjs`, `ravintio-north-star/skills/ravintio-orchestrator/references/orchestrator-phase-invocation.md` | 1 | U2 describes it | none |
| U2 (living docs) | U1 | `docs/architecture-overview.md` | 2 | It describes U1 | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | One commit can hold both the close and the open | The agent commits the close first |

## Open Questions

None.
