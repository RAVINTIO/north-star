# Execution Plan - post-merge-traps

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000061-post-merge-traps
**Version:** 0.14.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Makes the text changes for REQ-001 and REQ-002 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-step-five-text.md](requirements/req-001-step-five-text.md) | Step 5 defines the head SHA and bans a pipe on the merge |
| [req-002-guard-search-route.md](requirements/req-002-guard-search-route.md) | The guard names a search route that works with no Grep tool |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Security | The guard allows the same shapes | 0 changes in `merge-guard.test.mjs` | the test file diff |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

Not applicable. The feature stores no data.

## Component Interactions

```mermaid
flowchart LR
    S[north-star Step 5] -->|head SHA| P[post-squash.mjs]
    G[merge-guard.mjs] -->|message| A[agent]
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Output change (guard message) | `ravintio-north-star/tests/host-commands.test.mjs:39` pins the Grep sentence | U2 |
| Rule text change (`ob-hook-merge-guard`) | `ravintio-north-star/tests/host-commands.test.mjs:45` pins the same sentence | U2 |
| Skill text change (Step 5) | none found | U1 |
| Version bump to 0.14.0 | none found | U3 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/skills/ravintio-north-star/SKILL.md` | 47449b0 | U1 |
| `ravintio-north-star/hooks/enforcement/merge-guard.mjs` | 15113a4 | U2 |
| `ravintio-north-star/standards/hook-enforcement.md` | 15113a4 | U2 |
| `ravintio-north-star/tests/host-commands.test.mjs` | 15113a4 | U2 |
| `docs/decisions-index.md` | ec0958d | U3 |
| `docs/adr/0051-post-merge-traps.md` | new | U3 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `ravintio-north-star/skills/ravintio-north-star/SKILL.md`, `.claude/skills/ravintio-north-star/SKILL.md` | 1 | none | none |
| U2 | none | `ravintio-north-star/hooks/enforcement/merge-guard.mjs`, `.claude/hooks/enforcement/merge-guard.mjs`, `ravintio-north-star/standards/hook-enforcement.md`, `ravintio-north-star/tests/host-commands.test.mjs` | 1 | none | none |
| U3 (living docs) | U1, U2 | `docs/decisions-index.md`, `docs/adr/0051-post-merge-traps.md`, `docs/architecture-overview.md` | 2 | It records what U1 and U2 changed | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | The PR create call returns `head.sha` | Step 5 names a field the agent cannot read |

## Open Questions

None.
