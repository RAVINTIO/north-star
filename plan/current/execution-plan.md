# Execution Plan - loop-continue

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000071-loop-continue
**Version:** 0.22.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Builds REQ-001 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-loop-continue.md](requirements/req-001-loop-continue.md) | A Stop hook blocks the end of a turn while a roadmap row is open |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Performance | The hook stays fast | Under 1 second per stop | a timed test |
| NFR-002 | Reliability | The hook never blocks twice in a row | No output when `stop_hook_active` is true | REQ-001 AC-2 tests |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

Not applicable. The feature stores no data.

## Component Interactions

```mermaid
flowchart LR
    S[Stop event] -->|payload| H[loop-continue.mjs]
    H -->|reads| N[plan/north-star.md]
    H -->|reads| R[plan/roadmap.md]
    H -->|block decision| A[agent]
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| New hook | none found | U1 |
| Setup Stop wiring change | none found (no test reads the Stop wiring) | U1 |
| Install list change | none found | U1 |
| North-star body change | `ravintio-north-star/tests/body-trim.test.mjs:8` and `ravintio-north-star/tests/context-cut.test.mjs:18` cap the body | U2 |
| Version bump to 0.22.0 | none found | U3 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/hooks/enforcement/loop-continue.mjs` | new | U1 |
| `ravintio-north-star/tests/loop-continue.test.mjs` | new | U1 |
| `ravintio-north-star/setup.sh` | ec0958d | U1 |
| `ravintio-north-star/setup.ps1` | 15113a4 | U1 |
| `ravintio-north-star/scripts/install-lifecycle.mjs` | 15113a4 | U1 |
| `ravintio-north-star/skills/ravintio-north-star/SKILL.md` | f1ed46a | U2 |
| `ravintio-north-star/standards/hook-enforcement.md` | 9407f07 | U3 |
| `ravintio-north-star/component.yml` | be1901b | U3 |
| `docs/architecture-overview.md` | 7f4fe2d | U3 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `ravintio-north-star/hooks/enforcement/loop-continue.mjs`, `ravintio-north-star/tests/loop-continue.test.mjs`, `ravintio-north-star/setup.sh`, `ravintio-north-star/setup.ps1`, `ravintio-north-star/scripts/install-lifecycle.mjs`, `.claude/settings.json` | 1 | none | none |
| U2 | none | `ravintio-north-star/skills/ravintio-north-star/SKILL.md`, `.claude/skills/ravintio-north-star/SKILL.md` | 1 | none | none |
| U3 (living docs) | U1, U2 | `ravintio-north-star/standards/hook-enforcement.md`, `ravintio-north-star/component.yml`, `docs/architecture-overview.md` | 2 | It describes what U1 and U2 built | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | Claude Code sets `stop_hook_active` on the stop after a block | The agent needs a `Question:` line to stop |

## Open Questions

None.
