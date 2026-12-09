# Execution Plan - read-ranges

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000073-read-ranges
**Version:** 0.24.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Adds the rule and its test for REQ-001 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-read-ranges.md](requirements/req-001-read-ranges.md) | The boot template tells the agent to read a line range in place of a whole file |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Cost | The boot template stays small | At most 4,100 characters | `tests/body-trim.test.mjs` |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

Not applicable. The feature stores no data.

## Component Interactions

```mermaid
flowchart LR
    T[standard-boot.md] -->|setup copies| C[CLAUDE.md]
    C --> A[Every agent response]
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Boot template text change | `tests/body-trim.test.mjs` (size cap), `tests/gates.test.mjs` (Hard Limits 3 and 4, unchanged text) | U1 |
| Version bump to 0.24.0 | none found | U1 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/templates/standard-boot.md` | 47449b0 | U1 |
| `ravintio-north-star/tests/read-ranges.test.mjs` | new | U1 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `ravintio-north-star/templates/standard-boot.md`, `ravintio-north-star/tests/read-ranges.test.mjs` | 1 | The only change | none |
| U2 (living docs) | U1 | none | 2 | The run changes no doc under `docs/` apart from its ADR | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | The agent follows a boot rule without a hook | Row 24 shows no fall in Bash output |

## Open Questions

None.
