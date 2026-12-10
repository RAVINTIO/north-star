---
title: "ADR 0064: Source-repo tests and archive range"
summary: "Pack tests that read the source repo skip elsewhere, and the log check reads only an archived run's own commits."
status: "proposed"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0064 - Source-repo tests and archive range

**Skill:** plan
**Feature:** 0000090-consumer-pack-tests
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-10

## Context

The human reported that `pack-tests` fails in a repo that imports the pack. In a scratch consumer repo, five tests failed. The human's repo showed a sixth test and a defect:

- Five tests read `product.yml` or `docs/` files of the pack's source repo.
- `ci-pack-tests.test.mjs:39` compares the repo workflow with the pack file. A consumer may change its copy on purpose.
- Checks 10 and 13 of `build-log-check.mjs` search `plan/current/` paths up to `HEAD`. Later runs reuse those paths, so an archived log can match a later run's commit.

The consumer's workflow ran `pack-tests` only when a PR changed the pack, so CI hid all of these.

## Decision

1. `tests/helpers.mjs` exports `SOURCE_REPO`. It is true when the root `product.yml` holds `id: "ravintio-north-star"`.
2. Each source-repo test takes `{ skip }` with a reason when `SOURCE_REPO` is false. In the source repo, the tests still run.
3. `tests/consumer-suite.test.mjs` runs the pack suite in a scratch repo with the pack alone. It fails on any later test that reads the source repo without the skip.
4. For a log outside `plan/current/`, checks 10 and 13 end their range at the commit that added the log at its own path.
5. Roadmap row 29 adds a pack suite run on each push to `main`.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Move source-repo tests to a root `tests/` folder | The pack holds only pack tests | CI and the baseline command need a second glob, and a consumer copy of the workflow breaks | More change for the same result |
| Skip when the read file is absent | No product check | A consumer file with the same path still fails, as ADR-0008 did | It misses the reported case |
| Read each archived run's commits from its build log times | No git path logic | Times can drift, and the check would trust the log it checks | The archive commit is a fact in git |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | Six tests, one helper, one new test, and `build-log-check.mjs` |

## Consequences

**Positive:**
- `pack-tests` passes in a consumer repo, and this repo's CI catches a new source-repo test.

**Negative:**
- The suite takes about twice as long, because it runs once more in a scratch repo.

## Related ADRs

- ADR-0063 - related-to: the roadmap row
