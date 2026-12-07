# Execution Plan - p1-manifest-phase

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000068-p1-manifest-phase
**Version:** 0.15.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Changes the P2 path list for REQ-001 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-p2-paths.md](requirements/req-001-p2-paths.md) | Check 10 leaves the P1 manifest out of the P2 paths |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Reliability | Early P2 code still fails check 10 | 1 finding in the `src/app.js` case | `build-log-check.test.mjs:54` |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

Not applicable. The feature stores no data.

## Component Interactions

```mermaid
flowchart LR
    C[build-log-check.mjs check 10] -->|git log by path| G[git history]
    A[run-archive.mjs] -->|gates on| C
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Output change (check 10 paths) | `ravintio-north-star/tests/build-log-check.test.mjs:48` and `:54` | U1 |
| Version bump to 0.15.0 | none found | U2 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/scripts/build-log-check.mjs` | 15113a4 | U1 |
| `ravintio-north-star/tests/build-log-check.test.mjs` | 15113a4 | U1 |
| `docs/decisions-index.md` | 9407f07 | U2 |
| `docs/architecture-overview.md` | 9407f07 | U2 |
| `docs/adr/0052-p1-manifest-phase.md` | new | U2 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `ravintio-north-star/scripts/build-log-check.mjs`, `ravintio-north-star/tests/build-log-check.test.mjs` | 1 | The only code unit | none |
| U2 (living docs) | U1 | `docs/decisions-index.md`, `docs/adr/0052-p1-manifest-phase.md`, `docs/architecture-overview.md` | 2 | It records what U1 changed | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | P2 always commits outside the carved-out paths | Check 10 skips P2 for that run |

## Open Questions

None.
