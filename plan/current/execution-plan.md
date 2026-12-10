# Execution Plan - meter-loop-tail

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000084-meter-loop-tail
**Version:** 0.36.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Builds REQ-001 and REQ-002 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-until-now.md](requirements/req-001-until-now.md) | The meter reads the clock with `--until now` |
| [req-002-loop-tail.md](requirements/req-002-loop-tail.md) | The report template holds the loop tail |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Performance | The meter stays fast | Under 2 seconds on a test folder | the test durations |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

Not applicable. The feature stores no data.

## Component Interactions

```mermaid
flowchart LR
    M[final merge] --> T[token-meter.mjs --until now]
    T --> R[review report Loop tail]
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| `--until` parse | `token-meter.test.mjs:220` and `:233` | U1 |
| Template section | none found | U2 |
| Version bump to 0.36.0 | none found | U2 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/scripts/token-meter.mjs` | 7f4fe2d | U1 |
| `ravintio-north-star/tests/token-meter.test.mjs` | 7f4fe2d | U1 |
| `ravintio-north-star/templates/north-star-review-report.template.md` | 15113a4 | U2 |
| `ravintio-north-star/tests/loop-tail.test.mjs` | new | U2 |
| `ravintio-north-star/docs/token-meter.md` | 0df22b3 | U3 |
| `docs/decisions-index.md` | c4f4f59 | U3 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `ravintio-north-star/scripts/token-meter.mjs`, `ravintio-north-star/tests/token-meter.test.mjs` | 1 | none | none |
| U2 | none | `ravintio-north-star/templates/north-star-review-report.template.md`, `ravintio-north-star/tests/loop-tail.test.mjs` | 1 | none | none |
| U3 (living docs) | U1, U2 | `ravintio-north-star/docs/token-meter.md`, `docs/decisions-index.md` | 2 | It describes U1 and U2 | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | The loop end runs in the same transcript folder as the last run | The tail row reads 0 |

## Open Questions

None.
