---
title: "North Star Report"
summary: "What the agent built towards the north star, and what remains open."
---
# North Star Report

**Achieved:** 2026-12-07T16:35:47Z
**North star:** `plan/north-star.md`

## Summary

The same small run now uses 4,028,390 input tokens, against a baseline of 6,180,115. That is 34.8% fewer. The pack meters each run from its transcripts, and `plan/token-baseline.md` holds the baseline and each re-measure.

## Shipped features

| Order | Feature id | Title | PR | Version |
|-------|-----------|-------|----|---------|
| 1 | 0000043-token-meter | Token meter | [#2](https://github.com/RAVINTIO/north-star/pull/2) | 0.2.0 |
| 2 | 0000044-baseline-run | Baseline run | [#3](https://github.com/RAVINTIO/north-star/pull/3) | 0.3.0 |
| 3 | 0000045-first-token-cut | First token cut | [#4](https://github.com/RAVINTIO/north-star/pull/4) | 0.4.0 |
| 4 | 0000049-remeasure-run | Re-measure run | [#5](https://github.com/RAVINTIO/ravintio-north-star/pull/5) | 0.5.0 |
| 5 | 0000050-response-cut | Response cut | [#6](https://github.com/RAVINTIO/ravintio-north-star/pull/6) | 0.6.0 |
| 6 | 0000051-remeasure-run-2 | Second re-measure run | [#7](https://github.com/RAVINTIO/ravintio-north-star/pull/7) | 0.7.0 |

## Measurements

| Run | Total input tokens | Responses | Change in total from the baseline |
|-----|--------------------|-----------|-----------------------------------|
| 0000044 baseline | 6180115 | 61 | none |
| 0000049 after the first cut | 5592564 | 56 | -9.5% |
| 0000051 after the response cut | 4028390 | 37 | -34.8% |

## Decisions

| ADR | Title | Decided by |
|-----|-------|-----------|
| ADR-0035 | Three-feature roadmap to cut run input tokens | agent |
| ADR-0036 | Count each response once and place it by build-log phase | agent |
| ADR-0037 | Meter the baseline run after the merge and keep it in `plan/token-baseline.md` | agent |
| ADR-0038 | Move trigger-only phase skill text into reference files | agent |
| ADR-0039 | Add each re-measure run beside the baseline in `plan/token-baseline.md` | agent |
| ADR-0040 | Add a response cut and a second re-measure to the roadmap | agent |
| ADR-0041 | Join pipeline steps into fewer responses, and print the baseline as TAP | agent |

## Stops

| Feature id | Stop | Resolution |
|-----------|------|-----------|
| 0000050-response-cut | `ci-wait.mjs` timed out because the `prose` check run kept the status `in_progress` with a `success` result | The human approved the merge. A later read showed every check complete. The stop is not in the build log |

## Open items

- 0000052: further token cuts. The mean context per response rose by 7.5% from the baseline, so text size is the next lever.
