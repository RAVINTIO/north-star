---
title: "Feature Brief - consumer-pack-tests"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - consumer-pack-tests

**Feature ID:** 0000090-consumer-pack-tests

> The agent drafted this brief from roadmap row 28, the human's report, and `plan/north-star.md`.

## Business Goal

The human reports that `pack-tests` fails in repos that import the pack. A red check blocks every merge there. Five tests read the source repo's own docs or `product.yml`.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| consumer-pack-tests | As a human who imports the pack, I run `pack-tests` in my repo, so that CI goes green | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | `tests/` skips source-repo checks outside the source repo |

### Data Ownership

| Data Store | Owner Component | Shared With |
|------------|----------------|-------------|
| none | none | the tests read `product.yml` and `docs/` only |

### Integration Points

None.

## Stack

| Concern | Decision |
|---------|----------|
| Language | JavaScript (Node.js ES modules) |
| Runtime | Node.js |
| Framework | none |
| Frontend | none |
| Database | none |
| ORM | none |
| Testing | node:test |
| IaC | none |
| Cloud | none |
| Compute | none |
| CI | GitHub Actions |
| Build target | local |

## Scope Boundaries

### In Scope
- The `SOURCE_REPO` helper and the skip on the five tests.
- A test that runs the pack suite in a scratch consumer repo.

### Out of Scope
- Moving source-repo tests to a root `tests/` folder.

### Deferred
- Nothing deferred.

## Non-Functional Requirements

| NFR | Target | Measurement |
|-----|--------|-------------|
| Consumer suite time | under 60 s | the test's own duration |

## Constraints and Assumptions

### Constraints
- No test weakens its assertion in the source repo.

### Assumptions
- `id: "ravintio-north-star"` in `product.yml` marks only the source repo.

## Scenario Paths

**Happy path:** In a consumer repo, the five tests skip with a reason, and `pack-tests` passes.

> As above.

**First-run path:** A repo with no `product.yml` counts as a consumer.

> As above.

**Error / sad path:** In the source repo, a missing doc still fails its test.

> As above.

**Cross-session continuity:** Not applicable. The tests hold no state.

> As above.

## Acceptance Criteria

- [ ] Outside the source repo, each source-repo test skips and names the reason.
- [ ] In the source repo, those tests still run and pass.
- [ ] The full pack suite passes in a scratch repo with no `product.yml` or `docs/`.
