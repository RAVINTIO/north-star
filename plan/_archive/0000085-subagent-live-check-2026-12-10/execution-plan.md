# Execution Plan - subagent-live-check

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000085-subagent-live-check
**Version:** 0.37.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Builds REQ-001 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-live-wait.md](requirements/req-001-live-wait.md) | A live subagent wait and its regression test |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Performance | The hook stays fast on a long transcript | Under 1 second | a timed hook run on this session's transcript |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

Not applicable. The feature stores no data.

## Component Interactions

```mermaid
flowchart LR
    A[agent] -->|Agent tool| S[background subagent]
    A -->|end of turn| H[loop-continue.mjs]
    H -->|reads| T[session transcript]
    S -->|task notification| A
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Real line shapes | `loop-continue.test.mjs:320` builds the launch and notification lines | U1 |
| Version bump to 0.37.0 | none found | U2 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/tests/loop-continue.test.mjs` | 17f51bf | U1 |
| `docs/decisions-index.md` | 3ca9f89 | U2 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `ravintio-north-star/tests/loop-continue.test.mjs` | 1 | U2 records its result | none |
| U2 (living docs) | U1 | `docs/decisions-index.md` | 2 | It records U1 | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | The host writes the launch result and the notification to the transcript | The hook blocks, and the run fixes it |

## Open Questions

None.
