# Execution Plan - body-trim

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000057-body-trim
**Version:** 0.10.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Applies the trim for REQ-001 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-body-trim.md](requirements/req-001-body-trim.md) | The bodies and the boot template lose overexplanation, under a cap, with every rule id kept |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Size | The 11 skill bodies shrink | at most 62,100 characters, from 69,711 | `body-trim.test.mjs` |
| NFR-002 | Size | The boot template shrinks | at most 4,100 characters, from 4,826 | `body-trim.test.mjs` |
| NFR-003 | Rules | No rule id leaves a body | 0 ids lost | rule-id diff against `origin/main` |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

Not applicable. The feature stores no data.

## Component Interactions

```mermaid
flowchart LR
    A[trim script] -->|edits| B[11 SKILL.md files]
    A -->|edits| C[standard-boot.md]
    A -->|copies| D[.claude/skills and CLAUDE.md]
    E[body-trim.test.mjs] -->|reads| B
    E -->|reads| C
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Output change (north-star Step 5 branch reset) | `ravintio-north-star/tests/north-star.test.mjs:40` pins `--force-with-lease`, `git ls-remote`, `git push -u`, and `git checkout -B` | U1 |
| Output change (north-star Step 5 close script) | `ravintio-north-star/tests/run-metrics.test.mjs:45` pins `build-log-close.mjs`, `closed_at`, and ship "provisional" | U1 |
| Output change (ship Step 8) | `ravintio-north-star/tests/run-scripts.test.mjs:157` pins `run-archive.mjs` in ship Step 8 | U1 |
| Output change (north-star Step 5 CI marker) | `ravintio-north-star/tests/ship-order.test.mjs:49` pins `CI duration:` and `actions/runs?head_sha=` | U1 |
| Output change (other cuts) | none found. A scratch clone with every cut passed every other test | U1 |
| New test file | `ravintio-north-star/tests/body-trim.test.mjs`. The `baselineCommand` glob picks it up | U1 |
| Version bump to 0.10.0 | none found | U1 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/skills/ravintio-implement/SKILL.md` | 5263825 | U1 |
| `ravintio-north-star/skills/ravintio-implementer/SKILL.md` | 15113a4 | U1 |
| `ravintio-north-star/skills/ravintio-loop-runner/SKILL.md` | 15113a4 | U1 |
| `ravintio-north-star/skills/ravintio-north-star/SKILL.md` | 5263825 | U1 |
| `ravintio-north-star/skills/ravintio-orchestrator/SKILL.md` | 5263825 | U1 |
| `ravintio-north-star/skills/ravintio-plan/SKILL.md` | 5263825 | U1 |
| `ravintio-north-star/skills/ravintio-refactor/SKILL.md` | 15113a4 | U1 |
| `ravintio-north-star/skills/ravintio-ship/SKILL.md` | 5263825 | U1 |
| `ravintio-north-star/skills/ravintio-test-writer/SKILL.md` | 15113a4 | U1 |
| `ravintio-north-star/skills/ravintio-validate-and-accept/SKILL.md` | 5263825 | U1 |
| `ravintio-north-star/skills/ravintio-workflow-review/SKILL.md` | 15113a4 | U1 |
| `ravintio-north-star/templates/standard-boot.md` | 15113a4 | U1 |
| `ravintio-north-star/tests/north-star.test.mjs` | 15113a4 | U1 |
| `ravintio-north-star/tests/run-metrics.test.mjs` | 15113a4 | U1 |
| `ravintio-north-star/tests/run-scripts.test.mjs` | 15113a4 | U1 |
| `ravintio-north-star/tests/ship-order.test.mjs` | 15113a4 | U1 |
| `ravintio-north-star/tests/body-trim.test.mjs` | new | U1 |
| `docs/adr/0046-body-trim-cuts.md` | new | U2 |
| `docs/architecture-overview.md` | 5263825 | U2 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | the 11 `SKILL.md` files, `templates/standard-boot.md`, the four tests, the new test, and the local copies | 1 | One script applies every cut in one pass | none |
| U2 (living docs) | U1 | `docs/adr/0046-body-trim-cuts.md`, `docs/architecture-overview.md` | 2 | It records the sizes U1 measures | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | A step that a script or hook does needs no prose | The agent skips a step the script leaves out |

## Open Questions

None.
