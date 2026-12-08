# Execution Plan - bash-output

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000064-bash-output
**Version:** 0.18.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Changes Step 5 item 4 for REQ-001 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-detach-before-merge.md](requirements/req-001-detach-before-merge.md) | Step 5 detaches HEAD before the merge |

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
    D[git checkout -q --detach] --> M[Merge command]
    M -->|squash and delete branch| G[GitHub]
    M -->|no local pull| O[Short output]
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Skill text change | `ravintio-north-star/tests/body-trim.test.mjs`, `ravintio-north-star/tests/response-cut.test.mjs` | U1 |
| Version bump to 0.18.0 | none found | U2 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/skills/ravintio-north-star/SKILL.md` | 9407f07 | U1 |
| `ravintio-north-star/tests/response-cut.test.mjs` | 82c3053 | U1 |
| `docs/decisions-index.md` | 82c3053 | U2 |
| `docs/architecture-overview.md` | 82c3053 | U2 |
| `docs/adr/0055-detach-before-merge.md` | new | U2 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `ravintio-north-star/skills/ravintio-north-star/SKILL.md`, `.claude/skills/ravintio-north-star/SKILL.md`, `ravintio-north-star/tests/response-cut.test.mjs` | 1 | The only content unit | none |
| U2 (living docs) | U1 | `docs/decisions-index.md`, `docs/adr/0055-detach-before-merge.md`, `docs/architecture-overview.md` | 2 | It records what U1 changed | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | gh pulls `main` only when the PR branch is the current branch | The merge output stays long |

## Open Questions

None.
