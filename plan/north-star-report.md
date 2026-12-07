---
title: "North Star Report"
summary: "What the agent built towards the north star, and what remains open."
---
# North Star Report

**Achieved:** 2026-12-07T17:56:05Z
**North star:** `plan/north-star.md`

## Summary

The same small run now reads a mean of 95,249 input tokens per response, against a baseline of 101,313. That is 6.0% lower, and 12.5% below the second re-measure. The total fell by 13.7% from the baseline, to 5,333,965 tokens over 56 responses. `plan/token-baseline.md` holds the baseline and each re-measure.

## Shipped features

| Order | Feature id | Title | PR | Version |
|-------|-----------|-------|----|---------|
| 1 | 0000043-token-meter | Token meter | [#2](https://github.com/RAVINTIO/north-star/pull/2) | 0.2.0 |
| 2 | 0000044-baseline-run | Baseline run | [#3](https://github.com/RAVINTIO/north-star/pull/3) | 0.3.0 |
| 3 | 0000045-first-token-cut | First token cut | [#4](https://github.com/RAVINTIO/north-star/pull/4) | 0.4.0 |
| 4 | 0000049-remeasure-run | Re-measure run | [#5](https://github.com/RAVINTIO/ravintio-north-star/pull/5) | 0.5.0 |
| 5 | 0000050-response-cut | Response cut | [#6](https://github.com/RAVINTIO/ravintio-north-star/pull/6) | 0.6.0 |
| 6 | 0000051-remeasure-run-2 | Second re-measure run | [#7](https://github.com/RAVINTIO/ravintio-north-star/pull/7) | 0.7.0 |
| 7 | 0000053-context-cut | Context cut | [#9](https://github.com/RAVINTIO/ravintio-north-star/pull/9) | 0.8.0 |
| 8 | 0000054-remeasure-run-3 | Third re-measure run | [#10](https://github.com/RAVINTIO/ravintio-north-star/pull/10) | 0.9.0 |

## Measurements

| Run | Total input tokens | Responses | Mean tokens per response | Change in total from the baseline | Change in mean from the baseline |
|-----|--------------------|-----------|--------------------------|-----------------------------------|----------------------------------|
| 0000044 baseline | 6180115 | 61 | 101313 | none | none |
| 0000049 after the first cut | 5592564 | 56 | 99867 | -9.5% | -1.4% |
| 0000051 after the response cut | 4028390 | 37 | 108875 | -34.8% | +7.5% |
| 0000054 after the context cut | 5333965 | 56 | 95249 | -13.7% | -6.0% |

The 0000054 session began after `/clear`, and the 0000051 session carried a compacted summary. The meter cannot split the fall in the mean between that difference and the context cut.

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
| ADR-0042 | Add a context cut and a third re-measure to the roadmap | agent |
| ADR-0043 | Move trigger-only and repeated text out of six skill bodies | agent |
| ADR-0044 | Compare the mean tokens per response in each re-measure record | agent |

## Stops

| Feature id | Stop | Resolution |
|-----------|------|-----------|
| 0000050-response-cut | `ci-wait.mjs` timed out because the `prose` check run kept the status `in_progress` with a `success` result | The human approved the merge. A later read showed every check complete. The stop is not in the build log |

## Open items

- 0000055: write the session id to the ack, so the strict-mode banner stops costing a response in each run.
- 0000056: shorter Bash output, the second largest input source in the 0000051 run.
