# Execution Plan - ack-session-id

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000059-ack-session-id
**Version:** 0.12.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Makes the script change for REQ-001 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-ack-session-id.md](requirements/req-001-ack-session-id.md) | `run-start.mjs` writes the session id to the ack |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Cost | No strict-mode banner in a run started by `run-start.mjs` | 0 banners | the next run's transcript |
| NFR-002 | Security | The ack holds an id or a time only | 0 characters outside the allowlist | REQ-001 AC-2 test |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

| Entity | Owner Component | Key Fields | Relationships |
|--------|----------------|------------|--------------|
| Ack | `run-start.mjs` at run start | one line: session id or time | the presence hook reads it |

## Component Interactions

```mermaid
flowchart LR
    E[CLAUDE_CODE_SESSION_ID] -->|read| R[run-start.mjs]
    R -->|writes| A[plan/.orchestrator-ack]
    H[presence hook] -->|compares session_id| A
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Output change (ack content) | `ravintio-north-star/tests/run-scripts.test.mjs:48` pins the time and inherits the agent's own variable | U1 |
| Rule text change | none found | U2 |
| Version bump to 0.12.0 | none found | U2 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/scripts/run-start.mjs` | 15113a4 | U1 |
| `ravintio-north-star/tests/run-scripts.test.mjs` | 47449b0 | U1 |
| `ravintio-north-star/skills/ravintio-orchestrator/references/orchestrator-p0-start-actions.md` | 2d5144a | U2 |
| `docs/decisions-index.md` | 511e5b6 | U2 |
| `docs/adr/0049-ack-session-id.md` | new | U2 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `ravintio-north-star/scripts/run-start.mjs`, `ravintio-north-star/tests/run-scripts.test.mjs` | 1 | none | none |
| U2 (living docs) | none | `ravintio-north-star/skills/ravintio-orchestrator/references/orchestrator-p0-start-actions.md`, `.claude/skills/ravintio-orchestrator/references/orchestrator-p0-start-actions.md`, `docs/decisions-index.md`, `docs/adr/0049-ack-session-id.md` | 1 | none | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | The variable equals the hook's `session_id` | The banner still fires once |

## Open Questions

None.
