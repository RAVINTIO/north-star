# Changelog (0000090-consumer-pack-tests, 10 Dec 2026)

**Feature:** Consumer pack tests
**Version:** 0.29.0
**PR:** [#38](https://github.com/RAVINTIO/ravintio-north-star/pull/38). The north-star skill sets the link in its post-merge commit

## What changed

- `tests/helpers.mjs` exports `SOURCE_REPO` and `SOURCE_ONLY`. Six tests that read the source repo's files skip in a repo that imports the pack.
- The new `consumer-suite.test.mjs` runs the pack suite in a scratch consumer repo, so a new source-repo test without the skip fails CI here.
- `build-log-check.mjs` checks 10 and 13 read only an archived run's own commits. A later run's commit no longer counts.
- The testing standard and the architecture overview describe both changes (ADR-0064).
- Roadmap rows 28 to 40 come from the extended north star and the human's consumer report (ADR-0063, ADR-0064).

## Why

The human reported that `pack-tests` fails in a repo that imports the pack. Five tests read this repo's `docs/` or `product.yml`. A sixth compared a workflow copy that the consumer changed on purpose. The archive log check matched a later run's commit to a reused `plan/current/` path.

## Deviations

- REQ-001 tests live in the new `consumer-suite.test.mjs`, which U1 created and U3 extended.
- The existing check 13 test now uses a `plan/current/` log. An archived log that one commit added no longer runs check 13.

## Validation results

- Full suite in a clean clone: 245 passed, 0 failed, 1 skipped.
- Pack suite in a scratch consumer repo after setup: 240 passed, 0 failed, 6 skipped. Before the fix: 237 passed, 5 failed.
- Every archived log in this repo passes the log check.

## Skipped phases

None
