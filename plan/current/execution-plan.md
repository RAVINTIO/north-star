# Execution Plan - token-meter

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000043-token-meter
**Version:** 0.2.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Runs the TDD loop for REQ-001 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-token-meter.md](requirements/req-001-token-meter.md) | A script that reports a run's input tokens per build-log phase |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Performance | The meter reads a project's transcripts quickly | under 5 s for 10 MB of transcripts | wall clock on this repo's own transcript folder |
| NFR-002 | Security | The output holds counts only | 0 message text strings in the output | the test checks a fixture marker string never appears |

## API Summary

Not applicable. The feature adds a command-line script and no HTTP API.

## Data Model Summary

| Entity | Owner Component | Key Fields | Relationships |
|--------|----------------|------------|--------------|
| Transcript entry (read only) | Claude Code | `type`, `timestamp`, `message.id`, `message.usage` | many per session |

## Component Interactions

```mermaid
flowchart LR
    A[token-meter.mjs] -->|reads| B[build log]
    A -->|reads| C[transcript JSONL files]
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| New test file | `ravintio-north-star/tests/token-meter.test.mjs`, picked up by the `ravintio-north-star/tests/*.test.mjs` glob in `.github/workflows/ravintio.yml` and `product.yml` | U1 |
| Output change (component manifest Scripts line) | none found | U2 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/scripts/token-meter.mjs` | new | U1 |
| `ravintio-north-star/tests/token-meter.test.mjs` | new | U1 |
| `ravintio-north-star/docs/token-meter.md` | new | U2 |
| `ravintio-north-star/component.yml` | 15113a4 | U2 |
| `docs/decisions-index.md` | 15113a4 | U2 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `ravintio-north-star/scripts/token-meter.mjs`, `ravintio-north-star/tests/token-meter.test.mjs` | 1 | The docs describe the finished script | none |
| U2 (living docs) | U1 | `ravintio-north-star/docs/token-meter.md`, `ravintio-north-star/component.yml`, `docs/adr/0036-token-meter-count.md`, `docs/decisions-index.md` | 2 | It documents the output of U1 | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | Build-log times and transcript times share one UTC clock | Responses land in the wrong phase |

## Open Questions

None.
