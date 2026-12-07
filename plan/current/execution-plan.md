# Execution Plan - first-token-cut

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000045-first-token-cut
**Version:** 0.4.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Runs the guard test, then the text move |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-skill-text-move.md](requirements/req-001-skill-text-move.md) | Trigger-only sections move into reference files |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Size | The four bodies shrink | at most 47,891 characters in total | the guard test and `wc -c` |

## Sections to move

| Skill | Sections | Trigger |
|-------|----------|---------|
| plan | Conditional set table, Pass signal paths, Parallelism and Fast batch, Waved features | A conditional artifact, a pass-signal check, a dispatch, or a wave |
| implement | Build target, library and approved-dependency rules, TDD inner loop, Improvement loop, Parallel dispatch, Fast batch, Shared tree, per-component docs table | Docker, a dependency, a unit that is not inline, a dispatch, or a `src/` component |
| validate-and-accept | Build target: docker, Missing programs, Parallelism and Fast batch | Docker, a missing program, or a dispatch |
| ship | PRs into main | A PR whose head is not `feat/*` |

## API Summary

Not applicable.

## Data Model Summary

Not applicable. The feature owns no data.

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Path move (skill text) | `tests/gates.test.mjs`, `tests/host-commands.test.mjs`, `tests/housekeeping.test.mjs`, `tests/log-fidelity.test.mjs`, `tests/run-metrics.test.mjs`, `tests/phase-block.test.mjs`, `tests/ship-order.test.mjs`, `tests/run-scripts.test.mjs` read the four bodies | U1 |
| New test file | `ravintio-north-star/tests/skill-text-move.test.mjs`, picked up by the `ravintio-north-star/tests/*.test.mjs` glob in `product.yml` | U1 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/skills/ravintio-plan/SKILL.md` | 15113a4 | U1 |
| `ravintio-north-star/skills/ravintio-implement/SKILL.md` | 15113a4 | U1 |
| `ravintio-north-star/skills/ravintio-validate-and-accept/SKILL.md` | 15113a4 | U1 |
| `ravintio-north-star/skills/ravintio-ship/SKILL.md` | 15113a4 | U1 |
| `ravintio-north-star/skills/*/references/*-triggered.md` | new | U1 |
| `ravintio-north-star/tests/skill-text-move.test.mjs` | new | U1 |
| `docs/decisions-index.md` | b313eac | U2 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | the four skill bodies, their new reference files, the guard test, the `.claude/skills/` copies | 1 | The guard test and the move share the skill files | none |
| U2 (living docs) | U1 | `docs/decisions-index.md` | 2 | It records the ADR of U1's move | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | A light local run never meets the moved triggers | The run reads one more file |

## Open Questions

None.
