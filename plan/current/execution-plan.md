# Execution Plan - remeasure-run-4

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000058-remeasure-run-4
**Version:** 0.11.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Makes the doc change for REQ-001 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-remeasure-run-4.md](requirements/req-001-remeasure-run-4.md) | A one-line text change, metered after the merge and compared with the baseline and 0000054 |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Scope | The run stays a small run | 1 added line under `ravintio-north-star/`, besides version and changelog records | `git diff origin/main -- ravintio-north-star/` |
| NFR-002 | Security | The record holds counts only | 0 message text strings in `plan/token-baseline.md` | the meter prints counts only (0000043 NFR-002) |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

| Entity | Owner Component | Key Fields | Relationships |
|--------|----------------|------------|--------------|
| Re-measure record | the north-star loop | phase, uncached, cache read, cache write, total, responses, change from baseline, mean per response | one per re-measure run, beside the baseline |

## Component Interactions

```mermaid
flowchart LR
    A[token-meter.mjs] -->|reads| B[archived build log]
    A -->|reads| C[transcript JSONL files]
    A -->|table| D[plan/token-baseline.md]
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Output change (meter doc line) | none found | U1 |
| Output change (decisions index row) | none found | U1 |
| Version bump to 0.11.0 | none found (the fixture `tests/fixtures/0000029-build-log.md` quotes an old version as data) | U1 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/docs/token-meter.md` | 7e6f86b | U1 |
| `docs/decisions-index.md` | 47449b0 | U1 |
| `docs/adr/0047-remeasure-clean-start.md` | new | U1 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 (living docs) | none | `ravintio-north-star/docs/token-meter.md`, `docs/decisions-index.md`, `docs/adr/0047-remeasure-clean-start.md` | 1 | The only unit of the run | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | The meter reads the current transcript format | Phases read 0 responses |

## Open Questions

None.
