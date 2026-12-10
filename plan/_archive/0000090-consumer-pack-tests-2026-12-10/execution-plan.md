# Execution Plan - consumer-pack-tests

> Every requirement must be traceable to a user story or acceptance criterion.

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000090-consumer-pack-tests
**Version:** 0.29.0
**Status:** active

## Active Skills

| Skill | Scope | Purpose |
|-------|-------|---------|
| ravintio-implement | plan | Builds REQ-001 to REQ-003 |

## Functional Requirements Directory

| File | Requirement |
|------|------------|
| [req-001-source-repo-skip.md](requirements/req-001-source-repo-skip.md) | Source-repo tests skip outside the source repo |
| [req-002-consumer-suite-test.md](requirements/req-002-consumer-suite-test.md) | A test runs the pack suite in a scratch consumer repo |
| [req-003-archive-commit-range.md](requirements/req-003-archive-commit-range.md) | The log check reads only an archived run's own commits |

## Non-Functional Requirements

| ID | Category | Requirement | Target | Measurement |
|----|----------|------------|--------|-------------|
| NFR-001 | Performance | The consumer suite test stays short | Under 60 seconds | the test's own duration in TAP |

## API Summary

Not applicable. The feature adds no API.

## Data Model Summary

Not applicable. The feature stores no data.

## Component Interactions

```mermaid
flowchart LR
    T[Source-repo test] -->|reads| F[SOURCE_REPO in helpers.mjs]
    F -->|reads| P[product.yml id]
    C[consumer-suite.test.mjs] -->|copies the pack| S[scratch repo]
    S -->|node --test| R[exit code]
```

## Test impact

| Cause | Test | Unit |
|-------|------|------|
| Helper export added | every test that imports `helpers.mjs` keeps its imports | U1 |
| Skip on source-repo tests | `housekeeping.test.mjs:42`, `response-cut.test.mjs:46`, `loop-continue.test.mjs:387`, `p0-draft.test.mjs:78`, `north-star.test.mjs:48`, `ci-pack-tests.test.mjs:39` | U1 |
| Log check range change | `archive-log-check.test.mjs` covers checks 10 and 13 | U2 |
| New suite test | `consumer-suite.test.mjs` adds about 15 seconds to the suite | U3 |
| Standard text change | none found | U4 |
| Overview change | `p0-draft.test.mjs:78` and `loop-continue.test.mjs:387` read other lines | U4 |
| Version bump to 0.29.0 | none found | U4 |

## Branch-point reads

| File | Commit read | Unit |
|------|-------------|------|
| `ravintio-north-star/tests/helpers.mjs` | 15113a4 | U1 |
| `ravintio-north-star/tests/housekeeping.test.mjs` | 5263825 | U1 |
| `ravintio-north-star/tests/response-cut.test.mjs` | f1ed46a | U1 |
| `ravintio-north-star/tests/loop-continue.test.mjs` | a33e939 | U1 |
| `ravintio-north-star/tests/p0-draft.test.mjs` | 6cb3b3e | U1 |
| `ravintio-north-star/tests/north-star.test.mjs` | 47449b0 | U1 |
| `ravintio-north-star/tests/ci-pack-tests.test.mjs` | 15113a4 | U1 |
| `ravintio-north-star/scripts/build-log-check.mjs` | 87526af | U2 |
| `ravintio-north-star/tests/archive-log-check.test.mjs` | 15113a4 | U2 |
| `ravintio-north-star/tests/consumer-suite.test.mjs` | new | U3 |
| `ravintio-north-star/standards/testing-standards.md` | 15113a4 | U4 |
| `docs/architecture-overview.md` | 6cb3b3e | U4 |

## Concurrency plan

| Unit | Depends on | Writes | Batch | Sequential reason | Shared resources |
|------|-----------|--------|-------|-------------------|------------------|
| U1 | none | `ravintio-north-star/tests/helpers.mjs` and the six test files | 1 | none | none |
| U2 | none | `ravintio-north-star/scripts/build-log-check.mjs`, `ravintio-north-star/tests/archive-log-check.test.mjs` | 1 | none | none |
| U3 | U1, U2 | `ravintio-north-star/tests/consumer-suite.test.mjs` | 2 | It runs the suite that U1 and U2 fix | none |
| U4 (living docs) | U3 | `ravintio-north-star/standards/testing-standards.md`, `docs/architecture-overview.md` | 3 | It describes what U1 to U3 built | none |

## Assumptions

| ID | Assumption | Impact if Wrong |
|----|-----------|----------------|
| A-001 | Only the source repo has `id: "ravintio-north-star"` in `product.yml` | A consumer with that id runs the source-repo tests |

## Open Questions

None.
