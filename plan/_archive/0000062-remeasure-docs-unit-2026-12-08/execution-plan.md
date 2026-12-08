# Execution Plan - remeasure-docs-unit

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000062-remeasure-docs-unit
**Version:** 0.16.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Changes check 10 and the rule text for REQ-001 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-none-docs-unit.md](requirements/req-001-none-docs-unit.md) | A living docs unit may write none, and check 10 passes it |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Context size | The skill bodies stay under the cap | At most 62,100 characters | `tests/body-trim.test.mjs` |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

Not applicable. The feature stores no data.

## Component Interactions

```mermaid
flowchart LR
    P[Plan skill] -->|writes| E[execution-plan.md]
    C[consistency-check.mjs check 10] -->|reads| E
    D[docs-check.mjs ship] -->|gates| R[docs the run changes]
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Output change (check 10) | none found | U1 |
| Skill text change | `ravintio-north-star/tests/body-trim.test.mjs` | U2 |
| Version bump to 0.16.0 | none found | U3 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/scripts/consistency-check.mjs` | 15113a4 | U1 |
| `ravintio-north-star/tests/checks.test.mjs` | 15113a4 | U1 |
| `ravintio-north-star/skills/ravintio-plan/SKILL.md` | 47449b0 | U2 |
| `ravintio-north-star/docs/token-meter.md` | 511e5b6 | U2 |
| `docs/decisions-index.md` | 87526af | U3 |
| `docs/adr/0053-none-docs-unit.md` | new | U3 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `ravintio-north-star/scripts/consistency-check.mjs`, `ravintio-north-star/tests/checks.test.mjs` | 1 |  | none |
| U2 | none | `ravintio-north-star/skills/ravintio-plan/SKILL.md`, `.claude/skills/ravintio-plan/SKILL.md`, `ravintio-north-star/docs/token-meter.md` | 1 |  | none |
| U3 (living docs) | U1, U2 | `docs/decisions-index.md`, `docs/architecture-overview.md`, `docs/adr/0053-none-docs-unit.md`, `docs/manifest/decisions-index.md.yml` | 2 | It records what U1 and U2 changed | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | `docs-check.mjs ship` still catches a doc that a run must change | A run could skip a needed doc with `none` |

## Open Questions

None.
