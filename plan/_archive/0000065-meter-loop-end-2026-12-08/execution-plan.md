# Execution Plan - meter-loop-end

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000065-meter-loop-end
**Version:** 0.19.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Adds the `--until` flag for REQ-001 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-until-flag.md](requirements/req-001-until-flag.md) | The meter counts post-merge responses up to --until in their own row |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Privacy | The output holds counts only | No message text in stdout | `tests/token-meter.test.mjs` |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

Not applicable. The feature stores no data.

## Component Interactions

```mermaid
flowchart LR
    L[Build log] -->|phase Start and End| M[token-meter.mjs]
    T[Transcripts] -->|responses| M
    U[--until] -->|window end| M
    M --> R[Table with a post-merge row]
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Output change (new row and flag) | `ravintio-north-star/tests/token-meter.test.mjs` | U1 |
| Version bump to 0.19.0 | none found | U3 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/scripts/token-meter.mjs` | be1901b | U1 |
| `ravintio-north-star/tests/token-meter.test.mjs` | be1901b | U1 |
| `ravintio-north-star/docs/token-meter.md` | ef0d1a5 | U2 |
| `docs/decisions-index.md` | f1ed46a | U3 |
| `docs/architecture-overview.md` | f1ed46a | U3 |
| `docs/adr/0056-meter-until.md` | new | U3 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `ravintio-north-star/scripts/token-meter.mjs`, `ravintio-north-star/tests/token-meter.test.mjs` | 1 |  | none |
| U2 | none | `ravintio-north-star/docs/token-meter.md` | 1 |  | none |
| U3 (living docs) | U1, U2 | `docs/decisions-index.md`, `docs/adr/0056-meter-until.md`, `docs/architecture-overview.md` | 2 | It records what U1 and U2 changed | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | The agent knows when the post-merge work ends | The row holds too much or too little |

## Open Questions

None.
