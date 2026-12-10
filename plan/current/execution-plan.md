# Execution Plan - pack-suite-on-main

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000091-pack-suite-on-main
**Version:** 0.30.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Builds REQ-001 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-pack-suite-on-main.md](requirements/req-001-pack-suite-on-main.md) | The `pack-tests` job runs on each push |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Performance | The push run stays short | Under 2 minutes | the CI run duration |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

Not applicable. The feature stores no data.

## Component Interactions

```mermaid
flowchart LR
    P[Push to main] --> W[ravintio.yml]
    R[Open or updated PR] --> W
    W --> J[pack-tests job]
    J --> S[node --test pack suite]
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Job condition change | `ci-pack-tests.test.mjs:30` pins the `if:` line | U1 |
| Workflow copy change | `ci-pack-tests.test.mjs:39` compares the two copies | U1 |
| Overview change | `loop-continue.test.mjs:387` and `p0-draft.test.mjs:78` read other lines | U2 |
| Version bump to 0.30.0 | none found | U2 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/hooks/ravintio.yml` | 15113a4 | U1 |
| `.github/workflows/ravintio.yml` | 15113a4 | U1 |
| `ravintio-north-star/tests/ci-pack-tests.test.mjs` | 17f51bf | U1 |
| `docs/architecture-overview.md` | 17f51bf | U2 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `ravintio-north-star/hooks/ravintio.yml`, `.github/workflows/ravintio.yml`, `ravintio-north-star/tests/ci-pack-tests.test.mjs` | 1 | The only code change | none |
| U2 (living docs) | U1 | `docs/architecture-overview.md` | 2 | It describes what U1 built | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | The workflow's `push` trigger covers `main` and `master` | The job never runs on a push |

## Open Questions

None.
