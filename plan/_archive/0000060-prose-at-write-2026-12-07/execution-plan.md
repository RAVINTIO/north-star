# Execution Plan - prose-at-write

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000060-prose-at-write
**Version:** 0.13.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Builds REQ-001 and REQ-002 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-line-check.md](requirements/req-001-line-check.md) | `build-log-phase.mjs line` refuses a prose breach |
| [req-002-prose-on-write.md](requirements/req-002-prose-on-write.md) | An advisory hook reports breaches after a Write or Edit |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Performance | The hook stays fast | Under 1 second for a file of 1,000 lines | a timed run in P3 |
| NFR-002 | Reliability | The hook never blocks | Exit 0 on every input | REQ-002 AC-2 tests |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

Not applicable. The feature stores no data.

## Component Interactions

```mermaid
flowchart LR
    L[build-log-phase.mjs line] -->|checkText| R[prose-rules.mjs]
    W[Write or Edit] -->|PostToolUse| H[prose-on-write.mjs]
    H -->|checkText| R
    H -->|context| A[agent]
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Output change (line refusal) | `ravintio-north-star/tests/phase-block.test.mjs:30` writes `Track: light.`, which stays clean | U1 |
| New hook | none found | U2 |
| Setup wiring change | none found (no test reads the PostToolUse wiring) | U2 |
| Version bump to 0.13.0 | none found | U3 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/scripts/build-log-phase.mjs` | 15113a4 | U1 |
| `ravintio-north-star/tests/phase-block.test.mjs` | 15113a4 | U1 |
| `ravintio-north-star/hooks/enforcement/prose-on-write.mjs` | new | U2 |
| `ravintio-north-star/tests/prose-on-write.test.mjs` | new | U2 |
| `ravintio-north-star/setup.sh` | 15113a4 | U2 |
| `docs/architecture-overview.md` | 8677e6b | U3 |
| `docs/decisions-index.md` | 8677e6b | U3 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `ravintio-north-star/scripts/build-log-phase.mjs`, `ravintio-north-star/tests/phase-block.test.mjs` | 1 | none | none |
| U2 | none | `ravintio-north-star/hooks/enforcement/prose-on-write.mjs`, `ravintio-north-star/tests/prose-on-write.test.mjs`, `ravintio-north-star/setup.sh`, `.claude/settings.json` | 1 | none | none |
| U3 (living docs) | U1, U2 | `docs/architecture-overview.md`, `docs/decisions-index.md`, `docs/adr/0050-prose-at-write.md` | 2 | It describes what U1 and U2 built | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | PostToolUse input holds `tool_input.file_path` | The hook prints nothing |

## Open Questions

None.
