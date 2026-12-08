# Execution Plan - inline-docs-pass

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000063-inline-docs-pass
**Version:** 0.17.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Changes the docs edit pass rule for REQ-001 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-inline-small-pass.md](requirements/req-001-inline-small-pass.md) | A docs edit pass over fewer than 30 added lines runs inline |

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
    V[Validate skill] -->|git diff --numstat| G[git]
    V -->|under 30 lines| I[Inline pass]
    V -->|30 lines or more| A[Fresh-context subagent]
    I --> P[prose-check.mjs]
    A --> P
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Skill text change | `ravintio-north-star/tests/body-trim.test.mjs`, `ravintio-north-star/tests/response-cut.test.mjs` | U1 |
| Version bump to 0.17.0 | none found | U2 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/skills/ravintio-validate-and-accept/SKILL.md` | 47449b0 | U1 |
| `ravintio-north-star/tests/response-cut.test.mjs` | 2d5144a | U1 |
| `docs/decisions-index.md` | ef0d1a5 | U2 |
| `docs/architecture-overview.md` | ef0d1a5 | U2 |
| `docs/adr/0054-inline-docs-pass.md` | new | U2 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `ravintio-north-star/skills/ravintio-validate-and-accept/SKILL.md`, `.claude/skills/ravintio-validate-and-accept/SKILL.md`, `ravintio-north-star/tests/response-cut.test.mjs` | 1 | The only content unit | none |
| U2 (living docs) | U1 | `docs/decisions-index.md`, `docs/adr/0054-inline-docs-pass.md`, `docs/architecture-overview.md` | 2 | It records what U1 changed | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | An inline pass suffices for fewer than 30 added lines | Small docs keep a few more style faults |

## Open Questions

None.
