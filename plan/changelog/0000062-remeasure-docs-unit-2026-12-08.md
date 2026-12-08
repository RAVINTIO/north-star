# Changelog (0000062-remeasure-docs-unit, 08 Dec 2026)

**Feature:** Re-measure docs unit
**Version:** 0.16.0
**PR:** [#19](https://github.com/RAVINTIO/ravintio-north-star/pull/19). The north-star skill sets the link in its post-merge commit

## What changed

- Check 10 in `consistency-check.mjs` passes a living docs unit with `none` in its Writes cell.
- The plan skill rule and the re-measure rules in `token-meter.md` name the `none` form.
- The word limit of `docs/decisions-index.md` rises from 600 to 1,200.
- ADR-0053 records both choices.

## Why

A re-measure run changes no doc. Check 10 still asked for a `docs/` write, so runs 0000054 and 0000058 each wrote an ADR only to pass it.

## Deviations

- The index passed its 600-word limit when this run added row 53. ADR-0053 raises the limit.
- U3 also wrote `docs/architecture-overview.md`, because the docs check asked for it. The plan now lists it.

## Validation results

- Full suite in a clean clone: 195 passed, 0 failed, 1 skipped.
- This run's own plan passes with a `none` docs unit and fails with no docs unit.
- Security review: overall risk low.

## Skipped phases

None
