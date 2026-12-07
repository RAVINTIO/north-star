---
title: "Token baseline"
summary: "The input tokens of one small pipeline run, the number each token cut compares against."
---
# Token baseline

ADR-0037 sets this record. Each later cut measures the same kind of run and compares its total with the one here.

| Field | Value |
|-------|-------|
| Feature | `0000044-baseline-run` |
| PR | [#3](https://github.com/RAVINTIO/north-star/pull/3) |
| Change | One added line in `ravintio-north-star/docs/token-meter.md` |
| Run window | `2026-12-07T00:33:13Z` to `2026-12-07T00:39:50Z` |
| Measured | `2026-12-07T00:40:14Z` |
| Command | `node ravintio-north-star/scripts/token-meter.mjs plan/_archive/0000044-baseline-run-2026-12-07/build-log.md` |
| Sessions | One main session and one subagent (the P3 docs edit pass) |

## Input tokens

| Phase | Uncached | Cache read | Cache write | Total | Responses |
|-------|----------|------------|-------------|-------|-----------|
| P0 | 48 | 1834136 | 38193 | 1872377 | 24 |
| P1 | 14 | 720697 | 16203 | 736914 | 7 |
| P2 | 14 | 811386 | 10320 | 821720 | 7 |
| P3 | 22 | 1011981 | 57886 | 1069889 | 11 |
| P4 | 20 | 1437828 | 12337 | 1450185 | 10 |
| between phases | 4 | 226697 | 2329 | 229030 | 2 |
| Total | 122 | 6042725 | 137268 | 6180115 | 61 |

## Notes

- Cache reads make 97.8% of the total.
- P0 holds 30% of the total, the largest share of any phase.
- The window starts at the Pipeline start. The session start before it falls outside the count. That covers the first skill load and the resume check.
