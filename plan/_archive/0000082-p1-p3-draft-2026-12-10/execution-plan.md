# Execution Plan - p1-p3-draft

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000082-p1-p3-draft
**Version:** 0.34.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Builds REQ-001 and REQ-002 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-phase-drafts.md](requirements/req-001-phase-drafts.md) | The script drafts P1 and P3 |
| [req-002-phase-rules.md](requirements/req-002-phase-rules.md) | run-start and the skills name the phase form |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Performance | The script stays fast | Under 2 seconds | the test durations |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

Not applicable. The feature stores no data.

## Component Interactions

```mermaid
flowchart LR
    S[run-start.mjs] -->|Draft line| A[agent]
    A -->|--phase 1 or 3| P[p0-draft.mjs]
    P --> C[plan/current drafts]
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| New flag | `p0-draft.test.mjs:57` reads the refusals | U1 |
| New print line | `run-scripts.test.mjs:220` reads the `Draft:` line, and `:229` counts lines | U2 |
| Skill text | `body-trim.test.mjs:11` | U2 |
| Version bump to 0.34.0 | none found | U3 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/scripts/p0-draft.mjs` | 810a886 | U1 |
| `ravintio-north-star/tests/p0-draft.test.mjs` | 810a886 | U1 |
| `ravintio-north-star/scripts/run-start.mjs` | 810a886 | U2 |
| `ravintio-north-star/tests/run-scripts.test.mjs` | 810a886 | U2 |
| `ravintio-north-star/skills/ravintio-plan/SKILL.md` | ef0d1a5 | U2 |
| `ravintio-north-star/skills/ravintio-validate-and-accept/SKILL.md` | 82c3053 | U2 |
| `docs/architecture-overview.md` | e04d33b | U3 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `ravintio-north-star/scripts/p0-draft.mjs`, `ravintio-north-star/tests/p0-draft.test.mjs` | 1 | U2 names its flag | none |
| U2 | U1 | `ravintio-north-star/scripts/run-start.mjs`, `ravintio-north-star/tests/run-scripts.test.mjs`, `ravintio-north-star/skills/ravintio-plan/SKILL.md`, `ravintio-north-star/skills/ravintio-validate-and-accept/SKILL.md` | 2 | It names the U1 flag | none |
| U3 (living docs) | U1, U2 | `docs/architecture-overview.md` | 3 | It describes U1 and U2 | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | A like run's requirement names fit the new run | The agent renames the files |

## Open Questions

None.
