# Execution Plan - context-cut

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000053-context-cut
**Version:** 0.8.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Moves the sections for REQ-001 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-context-cut.md](requirements/req-001-context-cut.md) | Six skill bodies shrink under the cap, and each moved section has an index row |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Size | The six bodies shrink | at most 53,286 characters | `context-cut.test.mjs` |
| NFR-002 | Fidelity | Moved text keeps its words | each moved range appears verbatim in its reference | the move script copies ranges byte for byte |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

Not applicable. The feature stores no data.

## Moves

ADR-0043 lists the sections. Each new reference file and its Pack Index trigger:

| Skill | Reference | Trigger |
|-------|-----------|---------|
| ravintio-north-star | `references/north-star-roadmap.md` | When `plan/roadmap.md` does not exist |
| ravintio-north-star | `references/north-star-loop-diagram.md` | When you need the loop as a diagram |
| ravintio-plan | `references/plan-adr-rules.md` | Before you write an ADR |
| ravintio-plan | `references/plan-dependency-checks.md` | When the run adds, changes, or audits a dependency |
| ravintio-implement | `references/implement-schema-and-data.md` | Before a schema change, a write to stored data, or a rollback |
| ravintio-implement | `references/implement-living-docs.md` | Before you write a doc under `docs/`, a change record, or a backlog entry |
| ravintio-validate-and-accept | `references/validate-self-correct.md` | When a check fails |
| ravintio-ship | `references/ship-pr-exceptions.md` | When a local-git-only override is active, a cloud host adds a PR footer, or a push or PR create fails |
| ravintio-ship | `references/ship-ci-and-merge.md` | When a CI check fails, no check run starts, or the merge fails |
| ravintio-orchestrator | `references/orchestrator-hard-limits.md` | Before you act on a hard limit or a reply convention that `CLAUDE.md` names |
| ravintio-orchestrator | `references/orchestrator-subagent-dispatch.md` | Before you spawn a subagent |
| ravintio-north-star | `references/north-star-files.md` | Before you write `plan/north-star.md`, `plan/roadmap.md`, or `plan/north-star-report.md` |
| ravintio-implement | `references/implement-pack-edits.md` | When a unit changes a pack skill or hook |
| ravintio-validate-and-accept | `references/validate-pack-edits.md` | When the run changed a pack skill or hook |
| ravintio-plan | `references/plan-retrofit.md` | When the adoption mode is retrofit |
| ravintio-implement | `references/implement-deviation.md` | When the build deviates from the spec, plan, or design |
| ravintio-implement | `references/implement-scratch-files.md` | Before you write a scratch file or a temp folder |
| ravintio-validate-and-accept | `references/validate-security-stop.md` | When the code leaves a critical or high finding unmitigated |

The move script lives in the session scratchpad. It copies each range verbatim and adds each row.

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Output change (rules leave `ravintio-implement/SKILL.md` and `ravintio-validate-and-accept/SKILL.md`) | `ravintio-north-star/tests/housekeeping.test.mjs` (req-001-local-copy reads `implement-local-copy` and `p3-local-copy-diff` from the bodies) | U1 |
| Output change (other moved rule ids) | none found. A scratch copy with every move applied passed every other test | U1 |
| New test file | `ravintio-north-star/tests/context-cut.test.mjs`. The `baselineCommand` glob `ravintio-north-star/tests/*.test.mjs` picks it up | U1 |
| Version bump to 0.8.0 | none found | U2 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/skills/ravintio-north-star/SKILL.md` | 2d5144a | U1 |
| `ravintio-north-star/skills/ravintio-orchestrator/SKILL.md` | 15113a4 | U1 |
| `ravintio-north-star/skills/ravintio-plan/SKILL.md` | 2d818b1 | U1 |
| `ravintio-north-star/skills/ravintio-implement/SKILL.md` | 2d818b1 | U1 |
| `ravintio-north-star/skills/ravintio-validate-and-accept/SKILL.md` | 2d5144a | U1 |
| `ravintio-north-star/skills/ravintio-ship/SKILL.md` | 2d5144a | U1 |
| `ravintio-north-star/skills/ravintio-implement/references/implement-component-docs.md` | 2d818b1 | U1 |
| `ravintio-north-star/skills/ravintio-implement/references/implement-tdd-loop.md` | 2d818b1 | U1 |
| `ravintio-north-star/tests/housekeeping.test.mjs` | 2d5144a | U1 |
| `ravintio-north-star/tests/skill-text-move.test.mjs` | 2d818b1 | U1 |
| `ravintio-north-star/skills/ravintio-plan/references/plan-conditional-artifacts.md` | 2d818b1 | U1 |
| `docs/architecture-overview.md` | 5bad53a | U2 |
| `ravintio-north-star/tests/context-cut.test.mjs` | new | U1 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | the six `SKILL.md` files, their `references/` files, the `.claude/skills` copies, two tests, and the new test | 1 | One script applies every move in one pass | none |
| U2 (living docs) | U1 | `docs/architecture-overview.md` | 2 | It describes the moves U1 makes | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | A trigger-only section can wait for its trigger | The agent misses a rule. Each index row names its trigger |

## Open Questions

None.
