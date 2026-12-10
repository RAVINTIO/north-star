# Execution Plan - light-context

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000088-light-context
**Version:** 0.40.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Adds the section, the rule, and the test for REQ-001 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-light-context.md](requirements/req-001-light-context.md) | A light run reads one short section in place of the four phase skills |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Cost | The light-run section stays short | At most 7,000 characters | `light-run.test.mjs` |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

Not applicable. The feature stores no data.

## Component Interactions

```mermaid
flowchart LR
    I[orchestrator-phase-invocation.md] -->|light track| L[Light run section]
    L -->|check fails| P[Phase skill]
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Output change in `orchestrator-phase-invocation.md` | `gates.test.mjs:58`, `phase-block.test.mjs:135`, `phase-block.test.mjs:250`, `response-cut.test.mjs:20`. The new rule leaves each pinned rule as it stands | U1 |
| Output change in `orchestrator-light-discovery.md` | none found | U1 |
| New test file `light-run.test.mjs` | The suite glob `ravintio-north-star/tests/*.test.mjs` in `product.yml` picks it up | U1 |
| Version bump to 0.40.0 | none found | U1 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/skills/ravintio-orchestrator/references/orchestrator-light-discovery.md` | 15113a4 | U1 |
| `ravintio-north-star/skills/ravintio-orchestrator/references/orchestrator-phase-invocation.md` | c4f4f59 | U1 |
| `ravintio-north-star/tests/light-run.test.mjs` | new | U1 |
| `docs/architecture-overview.md` | c4f4f59 | U2 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | the two orchestrator references, their `.claude` copies, `light-run.test.mjs` | 1 | The only code unit | none |
| U2 (living docs) | U1 | `docs/architecture-overview.md` | 2 | It describes what U1 built | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | A light run on the happy path needs no phase body rule beyond the section | The run misses a step, and a check or hook catches it |

## Open Questions

None.
