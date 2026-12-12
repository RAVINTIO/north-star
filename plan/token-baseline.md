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

## Re-measure: 0000049-remeasure-run

ADR-0039 sets this section. The run measures the first token cut (ADR-0038).

| Field | Value |
|-------|-------|
| Feature | `0000049-remeasure-run` |
| PR | [#5](https://github.com/RAVINTIO/ravintio-north-star/pull/5) |
| Change | One added line in `ravintio-north-star/docs/token-meter.md` |
| Run window | `2026-12-07T14:04:52Z` to `2026-12-07T14:10:40Z` |
| Measured | `2026-12-07T14:11:34Z` |
| Command | `node ravintio-north-star/scripts/token-meter.mjs plan/_archive/0000049-remeasure-run-2026-12-07/build-log.md` |
| Sessions | One main session and one subagent (the P3 docs edit pass) |

### Input tokens

| Phase | Uncached | Cache read | Cache write | Total | Responses |
|-------|----------|------------|-------------|-------|-----------|
| P0 | 36 | 1292497 | 35262 | 1327795 | 18 |
| P1 | 18 | 888555 | 17508 | 906081 | 9 |
| P2 | 14 | 784965 | 8540 | 793519 | 7 |
| P3 | 20 | 836820 | 51557 | 888397 | 10 |
| P4 | 26 | 1661862 | 14884 | 1676772 | 12 |
| Total | 114 | 5464699 | 127751 | 5592564 | 56 |

### Change from the baseline

| Measure | Baseline | This run | Change |
|---------|----------|----------|--------|
| Total input tokens | 6180115 | 5592564 | -587551 (-9.5%) |
| Responses | 61 | 56 | -5 (-8.2%) |
| Mean tokens per response | 101313 | 99867 | -1446 (-1.4%) |

### Notes

- Most of the drop comes from 5 fewer responses. The mean context per response fell by 1.4% only.
- The meter cannot split the response drop between the cut and the run's own path, so the cut's share is unknown.
- P0 fell by 544,582 tokens and 6 responses. P4 rose by 226,587 tokens and 2 responses.
- The session held a short exchange about the remote rename before the Pipeline start. That text stayed in each response's context, so this run reads slightly high.

## Re-measure: 0000051-remeasure-run-2

ADR-0039 sets this section. The run measures the response cut (ADR-0041).

| Field | Value |
|-------|-------|
| Feature | `0000051-remeasure-run-2` |
| PR | [#7](https://github.com/RAVINTIO/ravintio-north-star/pull/7) |
| Change | One added line in `ravintio-north-star/docs/token-meter.md` and one data ownership row in `docs/architecture-overview.md` |
| Run window | `2026-12-07T16:30:19Z` to `2026-12-07T16:34:51Z` |
| Measured | `2026-12-07T16:35:27Z` |
| Command | `node ravintio-north-star/scripts/token-meter.mjs plan/_archive/0000051-remeasure-run-2-2026-12-07/build-log.md` |
| Sessions | One main session and one subagent (the P3 docs edit pass) |

### Input tokens

| Phase | Uncached | Cache read | Cache write | Total | Responses |
|-------|----------|------------|-------------|-------|-----------|
| P0 | 18 | 861172 | 17956 | 879146 | 9 |
| P1 | 18 | 1025649 | 11058 | 1036725 | 9 |
| P2 | 6 | 359110 | 2776 | 361892 | 3 |
| P3 | 14 | 561907 | 43456 | 605377 | 7 |
| P4 | 14 | 925126 | 6322 | 931462 | 7 |
| Between phases | 4 | 210634 | 3150 | 213788 | 2 |
| Total | 74 | 3943598 | 84718 | 4028390 | 37 |

### Change from the baseline and from 0000049

| Measure | Baseline | 0000049 | This run | Change from baseline | Change from 0000049 |
|---------|----------|---------|----------|----------------------|---------------------|
| Total input tokens | 6180115 | 5592564 | 4028390 | -2151725 (-34.8%) | -1564174 (-28.0%) |
| Responses | 61 | 56 | 37 | -24 (-39.3%) | -19 (-33.9%) |
| Mean tokens per response | 101313 | 99867 | 108875 | +7562 (+7.5%) | +9008 (+9.0%) |

### Notes

- The whole drop comes from fewer responses. The mean context per response rose by 7.5% from the baseline.
- A context compaction ran before the Pipeline start. The summary it left stayed in each response's context, so the mean reads high.
- The agent also put more commands in each call than the ADR-0041 rules ask, and it copied plan files from the 0000049 archive. The meter cannot split the drop between those habits and the rules.
- P4 fell by 745,310 tokens and 5 responses from 0000049, because the CI wait ended in one foreground call. P1 rose by 130,644 tokens, because the consistency check asked for a living docs unit.

## Re-measure: 0000054-remeasure-run-3

ADR-0039 sets this section, and ADR-0044 adds the mean per response row. The run measures the context cut (ADR-0043).

| Field | Value |
|-------|-------|
| Feature | `0000054-remeasure-run-3` |
| PR | [#10](https://github.com/RAVINTIO/ravintio-north-star/pull/10) |
| Change | One added line in `ravintio-north-star/docs/token-meter.md`, plus ADR-0044 and its row in `docs/decisions-index.md` |
| Run window | `2026-12-07T17:49:24Z` to `2026-12-07T17:54:54Z` |
| Measured | `2026-12-07T17:55:23Z` |
| Command | `node ravintio-north-star/scripts/token-meter.mjs plan/_archive/0000054-remeasure-run-3-2026-12-07/build-log.md` |
| Sessions | One main session and one subagent (the P3 docs edit pass) |

### Input tokens

| Phase | Uncached | Cache read | Cache write | Total | Responses |
|-------|----------|------------|-------------|-------|-----------|
| P0 | 32 | 1090292 | 29588 | 1119912 | 16 |
| P1 | 26 | 1233126 | 20131 | 1253283 | 13 |
| P2 | 10 | 525852 | 2741 | 528603 | 5 |
| P3 | 20 | 862326 | 50920 | 913266 | 10 |
| P4 | 22 | 1420129 | 15063 | 1435214 | 11 |
| Between phases | 2 | 81971 | 1714 | 83687 | 1 |
| Total | 112 | 5213696 | 120157 | 5333965 | 56 |

### Change from the baseline and from 0000051

| Measure | Baseline | 0000051 | This run | Change from baseline | Change from 0000051 |
|---------|----------|---------|----------|----------------------|---------------------|
| Total input tokens | 6180115 | 4028390 | 5333965 | -846150 (-13.7%) | +1305575 (+32.4%) |
| Responses | 61 | 37 | 56 | -5 (-8.2%) | +19 (+51.4%) |
| Mean tokens per response | 101313 | 108875 | 95249 | -6064 (-6.0%) | -13626 (-12.5%) |

### Notes

- The mean per response fell to 6.0% below the baseline. It fell by 12.5% from 0000051.
- The session began after `/clear`, with no compacted summary. The 0000051 run carried a summary in each response. The meter cannot split the fall in the mean between that difference and the context cut.
- The total rose by 32.4% from 0000051, because the run used 19 more responses. P0 rose from 9 to 16 responses, and P1 from 9 to 13.
- Three hook blocks each added a response:
  - the strict-mode ack in P0 (backlog 0000055)
  - a sentence of 26 words in P1
  - a commit subject of 74 characters in P2
- The P1 consistency check asked for a write under `docs/`, so the plan added ADR-0044. That added responses in P1 and P3.

## Re-measure: 0000058-remeasure-run-4

ADR-0039 sets this section, and ADR-0044 adds the mean per response row. The run measures the body trim (ADR-0046) and starts clean (ADR-0047).

| Field | Value |
|-------|-------|
| Feature | `0000058-remeasure-run-4` |
| PR | [#13](https://github.com/RAVINTIO/ravintio-north-star/pull/13) |
| Change | One added line in `ravintio-north-star/docs/token-meter.md`, plus ADR-0047 and its row in `docs/decisions-index.md` |
| Run window | `2026-12-07T22:10:40Z` to `2026-12-07T22:15:10Z` |
| Measured | `2026-12-07T22:15:40Z` |
| Command | `node ravintio-north-star/scripts/token-meter.mjs plan/_archive/0000058-remeasure-run-4-2026-12-07/build-log.md` |
| Sessions | One main session and one subagent (the P3 docs edit pass) |

### Input tokens

| Phase | Uncached | Cache read | Cache write | Total | Responses |
|-------|----------|------------|-------------|-------|-----------|
| P0 | 20 | 697028 | 27975 | 725023 | 10 |
| P1 | 14 | 611764 | 11344 | 623122 | 7 |
| P2 | 6 | 288058 | 4996 | 293060 | 3 |
| P3 | 14 | 481971 | 48720 | 530705 | 7 |
| P4 | 16 | 947624 | 13872 | 961512 | 8 |
| Total | 70 | 3026445 | 106907 | 3133422 | 35 |

### Change from the baseline and from 0000054

| Measure | Baseline | 0000054 | This run | Change from baseline | Change from 0000054 |
|---------|----------|---------|----------|----------------------|---------------------|
| Total input tokens | 6180115 | 5333965 | 3133422 | -3046693 (-49.3%) | -2200543 (-41.3%) |
| Responses | 61 | 56 | 35 | -26 (-42.6%) | -21 (-37.5%) |
| Mean tokens per response | 101313 | 95249 | 89526 | -11787 (-11.6%) | -5723 (-6.0%) |

### Notes

- The mean per response fell to 11.6% below the baseline. It fell by 6.0% from 0000054.
- Both 0000054 and this run began after `/clear`, so neither carried a compacted summary. The fall in the mean from 0000054 comes from the body trim and the run's own path. The meter cannot split the two.
- The total fell by 41.3% from 0000054, because the run used 21 fewer responses. P0 fell from 16 to 10 responses, P1 from 13 to 7, and P3 from 10 to 7.
- The agent copied the plan files from the 0000054 archive and put more commands in each call. That cut responses in P0 and P1.
- Three hook blocks each added a response:
  - a sentence of 29 words in the P0 build log
  - a sentence of 26 words in the design
  - the strict-mode banner in P3 (backlog 0000055)

## Re-measure: 0000066-remeasure-run-5

ADR-0039 sets this section, and ADR-0044 adds the mean per response row. The run measures the review fixes in roadmap rows 11 to 18. ADR-0056 adds the total with `--until`.

| Field | Value |
|-------|-------|
| Feature | `0000066-remeasure-run-5` |
| PR | [#23](https://github.com/RAVINTIO/ravintio-north-star/pull/23) |
| Change | One added line in `ravintio-north-star/docs/token-meter.md` |
| Run window | `2026-12-08T00:32:59Z` to `2026-12-08T00:36:15Z` |
| Measured | `2026-12-08T00:36:39Z` |
| Command | `node ravintio-north-star/scripts/token-meter.mjs plan/_archive/0000066-remeasure-run-5-2026-12-08/build-log.md`, then the same with `--until 2026-12-08T00:36:35Z` |
| Sessions | One main session. The run dispatched no subagent |

### Input tokens

| Phase | Uncached | Cache read | Cache write | Total | Responses |
|-------|----------|------------|-------------|-------|-----------|
| P0 | 10 | 1453390 | 8517 | 1461917 | 5 |
| P1 | 2 | 295129 | 1143 | 296274 | 1 |
| P2 | 6 | 894889 | 4240 | 899135 | 3 |
| P3 | 2 | 300512 | 998 | 301512 | 1 |
| P4 | 8 | 1217315 | 4648 | 1221971 | 4 |
| Total | 28 | 4161235 | 19546 | 4180809 | 14 |
| post-merge (with `--until`) | 2 | 306158 | 165 | 306325 | 1 |
| Total with `--until` | 30 | 4467393 | 19711 | 4487134 | 15 |

### Change from the baseline and from 0000058

| Measure | Baseline | 0000058 | This run | Change from baseline | Change from 0000058 |
|---------|----------|---------|----------|----------------------|---------------------|
| Total input tokens | 6180115 | 3133422 | 4180809 | -1999306 (-32.4%) | +1047387 (+33.4%) |
| Responses | 61 | 35 | 14 | -47 (-77.0%) | -21 (-60.0%) |
| Mean tokens per response | 101313 | 89526 | 298629 | +197316 (+194.8%) | +209103 (+233.6%) |

### Notes

- The run used 14 responses, the fewest of any record. 0000058 used 35.
- The session did not begin after `/clear`, against ADR-0047. It carried a compacted summary and the work of nine earlier runs. Each response read about 300,000 tokens, three times the baseline mean. The mean does not compare with the earlier records.
- The response count does compare. These fixes removed responses:
  - The consistency check passed on the first run with a `none` docs unit (ADR-0053). The run wrote no ADR.
  - The docs edit pass ran inline over 2 added lines (ADR-0054). The run dispatched no subagent.
  - No strict-mode banner fired (ADR-0049).
- Two missteps each added a response. `build-log-mark.mjs` refused a GREEN in the same second as RED. A scratch ship helper stopped on an empty ADR commit.
- The post-merge work was 1 response and 306,325 tokens, 6.8% of the total with `--until`.

## Re-measure: 0000067-remeasure-run-6

ADR-0039 sets this section, and ADR-0044 adds the mean per response row. The run repeats 0000066, so the pair shows the spread (ADR-0048). ADR-0056 adds the total with `--until`.

| Field | Value |
|-------|-------|
| Feature | `0000067-remeasure-run-6` |
| PR | [#24](https://github.com/RAVINTIO/ravintio-north-star/pull/24) |
| Change | One added line in `ravintio-north-star/docs/token-meter.md` |
| Run window | `2026-12-08T00:36:35Z` to `2026-12-08T00:39:39Z` |
| Measured | `2026-12-08T00:40:05Z` |
| Command | `node ravintio-north-star/scripts/token-meter.mjs plan/_archive/0000067-remeasure-run-6-2026-12-08/build-log.md`, then the same with `--until 2026-12-08T00:40:05Z` |
| Sessions | One main session. The run dispatched no subagent |

### Input tokens

| Phase | Uncached | Cache read | Cache write | Total | Responses |
|-------|----------|------------|-------------|-------|-----------|
| P0 | 10 | 1546382 | 6894 | 1553286 | 5 |
| P1 | 0 | 0 | 0 | 0 | 0 |
| P2 | 2 | 313217 | 2741 | 315960 | 1 |
| P3 | 4 | 633661 | 3329 | 636994 | 2 |
| P4 | 8 | 1281890 | 2453 | 1284351 | 4 |
| Total | 24 | 3775150 | 15417 | 3790591 | 12 |
| post-merge (with `--until`) | 6 | 966350 | 1609 | 967965 | 3 |
| Total with `--until` | 30 | 4741500 | 17026 | 4758556 | 15 |

### Change from the baseline and from 0000066

| Measure | Baseline | 0000066 | This run | Change from baseline | Change from 0000066 |
|---------|----------|---------|----------|----------------------|---------------------|
| Total input tokens | 6180115 | 4180809 | 3790591 | -2389524 (-38.7%) | -390218 (-9.3%) |
| Responses | 61 | 14 | 12 | -49 (-80.3%) | -2 (-14.3%) |
| Mean tokens per response | 101313 | 298629 | 315883 | +214570 (+211.8%) | +17254 (+5.8%) |

### Notes

- The pair with 0000066 shows the spread between two matching runs. The totals differ by 9.8% of their mean. The means per response differ by 5.6%.
- P1 shows 0 responses. The agent wrote P1 in the same response that closed P0, so the meter placed it under P0.
- The session did not begin after `/clear`, against ADR-0047. Each response read about 316,000 tokens. The mean does not compare with records before 0000066.
- The `--until` bound is the time of this record, not the loop-end line. The loop-end report comes after the record, so the post-merge row leaves it out.
- The post-merge row holds 3 responses and 967,965 tokens, 20.3% of the total with `--until`. It covers the close-run wait, the merge records, and this metering.

## Re-measure: 0000072-remeasure-run-7

ADR-0039 sets this section, and ADR-0044 adds the mean per response row. The run begins after `/clear`, so its mean compares with 0000058 (ADR-0057). ADR-0056 adds the total with `--until`.

| Field | Value |
|-------|-------|
| Feature | `0000072-remeasure-run-7` |
| PR | [#28](https://github.com/RAVINTIO/ravintio-north-star/pull/28) |
| Change | One added line in `ravintio-north-star/docs/token-meter.md` |
| Run window | `2026-12-09T21:04:24Z` to `2026-12-09T21:08:48Z` |
| Measured | `2026-12-09T21:09:30Z` |
| Command | `node ravintio-north-star/scripts/token-meter.mjs plan/_archive/0000072-remeasure-run-7-2026-12-09/build-log.md`, then the same with `--until 2026-12-09T21:09:10Z` |
| Sessions | One main session. The run dispatched no subagent |

### Input tokens

| Phase | Uncached | Cache read | Cache write | Total | Responses |
|-------|----------|------------|-------------|-------|-----------|
| P0 | 36 | 1318001 | 27866 | 1345903 | 18 |
| P1 | 8 | 359565 | 6887 | 366460 | 4 |
| P2 | 12 | 582258 | 5713 | 587983 | 6 |
| P3 | 6 | 308907 | 7001 | 315914 | 3 |
| P4 | 20 | 1144132 | 10887 | 1155039 | 10 |
| between phases | 8 | 367409 | 4000 | 371417 | 4 |
| Total | 90 | 4080272 | 62354 | 4142716 | 45 |
| post-merge (with `--until`) | 6 | 355447 | 1542 | 356995 | 3 |
| Total with `--until` | 96 | 4435719 | 63896 | 4499711 | 48 |

### Change from the baseline and from 0000058

| Measure | Baseline | 0000058 | This run | Change from baseline | Change from 0000058 |
|---------|----------|---------|----------|----------------------|---------------------|
| Total input tokens | 6180115 | 3133422 | 4142716 | -2037399 (-33.0%) | +1009294 (+32.2%) |
| Responses | 61 | 35 | 45 | -16 (-26.2%) | +10 (+28.6%) |
| Mean tokens per response | 101313 | 89526 | 92060 | -9253 (-9.1%) | +2534 (+2.8%) |
| Mean with `--until` | 101313 | 89526 | 93744 | -7569 (-7.5%) | +4218 (+4.7%) |

### Notes

- The session began after `/clear`, so the mean compares with 0000058. It rose by 2.8%, to 9.1% below the baseline.
- The total rose by 32.2% from 0000058, because the run used 10 more responses. P0 used 18 responses against 10 in 0000058.
- Six responses fixed avoidable errors:
  - Two `block-forced-add` blocks, for a `git add` with a shell variable.
  - Two shell errors, from a command stored in a variable.
  - One prose block, for a passive sentence in `discovery.md`.
  - One `build-log-mark.mjs` refusal, for a GREEN in the same second as its RED.
- The `loop-continue` hook did not fire during the run.
- The meter now reports a `between phases` row, so this table has one more row than the 0000058 table.

## Re-measure: 0000074-remeasure-run-8

ADR-0039 sets this section, and ADR-0044 adds the mean per response row. The run begins after `/clear` and follows the read-range rule from 0000073 (ADR-0057, ADR-0059). ADR-0056 adds the total with `--until`.

| Field | Value |
|-------|-------|
| Feature | `0000074-remeasure-run-8` |
| PR | [#30](https://github.com/RAVINTIO/ravintio-north-star/pull/30) |
| Change | One added line in `ravintio-north-star/docs/token-meter.md` |
| Run window | `2026-12-09T22:56:43Z` to `2026-12-09T23:01:37Z` |
| Measured | `2026-12-09T23:02:20Z` |
| Command | `node ravintio-north-star/scripts/token-meter.mjs plan/_archive/0000074-remeasure-run-8-2026-12-09/build-log.md`, then the same with `--until 2026-12-09T23:02:20Z` |
| Sessions | One main session. The run dispatched no subagent |

### Input tokens

| Phase | Uncached | Cache read | Cache write | Total | Responses |
|-------|----------|------------|-------------|-------|-----------|
| P0 | 56 | 1850070 | 31928 | 1882054 | 28 |
| P1 | 12 | 518488 | 8129 | 526629 | 6 |
| P2 | 14 | 656892 | 6845 | 663751 | 7 |
| P3 | 10 | 503145 | 7167 | 510322 | 5 |
| P4 | 32 | 1790982 | 13360 | 1804374 | 16 |
| Total | 124 | 5319577 | 67429 | 5387130 | 62 |
| post-merge (with `--until`) | 18 | 1067171 | 5455 | 1072644 | 9 |
| Total with `--until` | 142 | 6386748 | 72884 | 6459774 | 71 |

### Change from the baseline, from 0000058, and from 0000072

| Measure | Baseline | 0000058 | 0000072 | This run | Change from baseline | Change from 0000058 | Change from 0000072 |
|---------|----------|---------|---------|----------|----------------------|---------------------|---------------------|
| Total input tokens | 6180115 | 3133422 | 4142716 | 5387130 | -792985 (-12.8%) | +2253708 (+71.9%) | +1244414 (+30.0%) |
| Responses | 61 | 35 | 45 | 62 | +1 (+1.6%) | +27 (+77.1%) | +17 (+37.8%) |
| Mean tokens per response | 101313 | 89526 | 92060 | 86889 | -14424 (-14.2%) | -2637 (-2.9%) | -5171 (-5.6%) |
| Mean with `--until` | 101313 | 89526 | 93744 | 90983 | -10330 (-10.2%) | +1457 (+1.6%) | -2761 (-2.9%) |

### Notes

- The session began after `/clear`, so the mean compares with 0000058 and 0000072. It fell by 5.6% from 0000072, to 14.2% below the baseline.
- The total rose by 30.0% from 0000072, because the run used 17 more responses. P0 used 28 responses against 18 in 0000072.
- Most extra P0 responses read the 0000072 archive in ranges and derived each artifact from it with `sed`. Each read was small, so the mean fell while the count rose.
- Three responses fixed avoidable errors:
  - One shell error, from a command stored in a variable.
  - One `block-forced-add` block, for a `git add` with a shell variable.
  - One prose block, for a 26-word user story in `design.md`.
- The `--until` time is the measure time. No later run starts, and the loop-end line follows this record.
- The meter printed no `between phases` row, because no response fell between two phase blocks.

## Re-measure: 0000078-remeasure-run-9

ADR-0039 sets this section, and ADR-0044 adds the mean per response row. The run begins after `/clear` and follows the subagent wait from 0000076 and the P0 cut from 0000077 (ADR-0060, ADR-0062). ADR-0056 adds the total with `--until`.

| Field | Value |
|-------|-------|
| Feature | `0000078-remeasure-run-9` |
| PR | [#35](https://github.com/RAVINTIO/ravintio-north-star/pull/35) |
| Change | One added line in `ravintio-north-star/docs/token-meter.md` |
| Run window | `2026-12-10T04:13:54Z` to `2026-12-10T04:18:31Z` |
| Measured | `2026-12-10T04:19:00Z` |
| Command | `node ravintio-north-star/scripts/token-meter.mjs plan/_archive/0000078-remeasure-run-9-2026-12-10/build-log.md`, then the same with `--until 2026-12-10T04:19:00Z` |
| Sessions | One main session. The run dispatched no subagent |

### Input tokens

| Phase | Uncached | Cache read | Cache write | Total | Responses |
|-------|----------|------------|-------------|-------|-----------|
| P0 | 36 | 1169036 | 27295 | 1196367 | 18 |
| P1 | 14 | 598179 | 9859 | 608052 | 7 |
| P2 | 18 | 839689 | 6279 | 845986 | 9 |
| P3 | 6 | 297155 | 6855 | 304016 | 3 |
| P4 | 24 | 1335005 | 13920 | 1348949 | 12 |
| between phases | 2 | 77869 | 1856 | 79727 | 1 |
| Total | 100 | 4316933 | 66064 | 4383097 | 50 |
| post-merge (with `--until`) | 8 | 469231 | 1719 | 470958 | 4 |
| Total with `--until` | 108 | 4786164 | 67783 | 4854055 | 54 |

### Change from the baseline and the clean re-measures

| Measure | Baseline | 0000058 | 0000072 | 0000074 | This run | Change from baseline | Change from 0000058 | Change from 0000072 | Change from 0000074 |
|---------|----------|---------|---------|---------|----------|----------------------|---------------------|---------------------|---------------------|
| Total input tokens | 6180115 | 3133422 | 4142716 | 5387130 | 4383097 | -1797018 (-29.1%) | +1249675 (+39.9%) | +240381 (+5.8%) | -1004033 (-18.6%) |
| Responses | 61 | 35 | 45 | 62 | 50 | -11 (-18.0%) | +15 (+42.9%) | +5 (+11.1%) | -12 (-19.4%) |
| Mean tokens per response | 101313 | 89526 | 92060 | 86889 | 87662 | -13651 (-13.5%) | -1864 (-2.1%) | -4398 (-4.8%) | +773 (+0.9%) |
| Mean with `--until` | 101313 | 89526 | 93744 | 90983 | 89890 | -11423 (-11.3%) | +364 (+0.4%) | -3854 (-4.1%) | -1093 (-1.2%) |

### Notes

- The session began after `/clear`, so the mean compares with 0000058, 0000072, and 0000074. It rose by 0.9% from 0000074, to 13.5% below the baseline.
- P0 used 18 responses against 28 in 0000074, a fall of 35.7%. It meets the target of 18 or fewer from 0000077.
- The total fell by 18.6% from 0000074, because the run used 12 fewer responses.
- `p0-draft.mjs` copied 13 stale facts from 0000074. The agent fixed them in one scripted edit.
- Five responses fixed avoidable errors:
  - Two prose blocks, for sentences over 25 words in `design.md`.
  - One `block-forced-add` block, for a `git add` with a shell variable.
  - One shell error, from a command stored in a variable.
  - One fix to the confirmation stamp, which a non-C locale printed as `a.m.`.
- The meter printed one `between phases` response, for the P0 close and the push before P1 opened.
- The `--until` time is the measure time. No later run starts, and the loop-end line follows this record.

## Re-measure: 0000086-remeasure-run-10

ADR-0039 sets this section, and ADR-0044 adds the mean per response row. The run begins after `/clear` and measures roadmap rows 28 to 36 together (ADR-0060). ADR-0056 adds the total with `--until`.

| Field | Value |
|-------|-------|
| Feature | `0000086-remeasure-run-10` |
| PR | [#47](https://github.com/RAVINTIO/ravintio-north-star/pull/47) |
| Change | One added line in `ravintio-north-star/docs/token-meter.md` |
| Run window | `2026-12-10T22:27:54Z` to `2026-12-10T22:31:33Z` |
| Measured | `2026-12-10T22:32:58Z` |
| Command | `node ravintio-north-star/scripts/token-meter.mjs plan/_archive/0000086-remeasure-run-10-2026-12-10/build-log.md`, then the same with `--until now` |
| Sessions | One main session. The run dispatched no subagent |

### Input tokens

| Phase | Uncached | Cache read | Cache write | Total | Responses |
|-------|----------|------------|-------------|-------|-----------|
| P0 | 30 | 934166 | 27045 | 961241 | 15 |
| P1 | 14 | 568986 | 8820 | 577820 | 7 |
| P2 | 22 | 992693 | 10022 | 1002737 | 11 |
| P3 | 16 | 811317 | 10990 | 822323 | 8 |
| P4 | 20 | 1138007 | 11488 | 1149515 | 10 |
| Total | 102 | 4445169 | 68365 | 4513636 | 51 |
| post-merge (with `--until`) | 6 | 354177 | 1278 | 355461 | 3 |
| Total with `--until` | 108 | 4799346 | 69643 | 4869097 | 54 |

### Change from the baseline and the clean re-measures

| Measure | Baseline | 0000058 | 0000072 | 0000074 | 0000078 | This run | Change from baseline | Change from 0000058 | Change from 0000072 | Change from 0000074 | Change from 0000078 |
|---------|----------|---------|---------|---------|---------|----------|----------------------|---------------------|---------------------|---------------------|---------------------|
| Total input tokens | 6180115 | 3133422 | 4142716 | 5387130 | 4383097 | 4513636 | -1666479 (-27.0%) | +1380214 (+44.0%) | +370920 (+9.0%) | -873494 (-16.2%) | +130539 (+3.0%) |
| Responses | 61 | 35 | 45 | 62 | 50 | 51 | -10 (-16.4%) | +16 (+45.7%) | +6 (+13.3%) | -11 (-17.7%) | +1 (+2.0%) |
| Mean tokens per response | 101313 | 89526 | 92060 | 86889 | 87662 | 88503 | -12810 (-12.6%) | -1023 (-1.1%) | -3557 (-3.9%) | +1614 (+1.9%) | +841 (+1.0%) |
| Mean with `--until` | 101313 | 89526 | 93744 | 90983 | 89890 | 90168 | -11145 (-11.0%) | +642 (+0.7%) | -3576 (-3.8%) | -815 (-0.9%) | +278 (+0.3%) |

### Notes

- The session began after `/clear`, so the mean compares with 0000058, 0000072, 0000074, and 0000078. It rose by 1.0% from 0000078, to 12.6% below the baseline.
- P0 used 15 responses against 18 in 0000078, a fall of 16.7%.
- P2 and P3 used 19 responses against 12 in 0000078. Each phase waited on a full suite in its own responses.
- The meter printed no `between phases` response, because `build-log-phase.mjs next` closes one phase and opens the next in one call.
- Three responses fixed avoidable errors:
  - One `prose-check.mjs` call with no subcommand.
  - One Stop hook block while a Monitor watched the suite.
  - One `block-forced-add` block, for a `git add` in a shell loop.
- The `--until` time is the measure time. Row 38 repeats this run after `/clear`.

## Re-measure: 0000087-remeasure-run-11

ADR-0039 sets this section, and ADR-0044 adds the mean per response row. The run begins after `/clear` and repeats 0000086 with no pack change between (ADR-0063). ADR-0056 adds the total with `--until`.

| Field | Value |
|-------|-------|
| Feature | `0000087-remeasure-run-11` |
| PR | [#48](https://github.com/RAVINTIO/ravintio-north-star/pull/48) |
| Change | One added line in `ravintio-north-star/docs/token-meter.md` |
| Run window | `2026-12-10T22:34:48Z` to `2026-12-10T22:39:17Z` |
| Measured | `2026-12-10T22:39:49Z` |
| Command | `node ravintio-north-star/scripts/token-meter.mjs plan/_archive/0000087-remeasure-run-11-2026-12-10/build-log.md`, then the same with `--until now` |
| Sessions | One main session. The run dispatched no subagent |

### Input tokens

| Phase | Uncached | Cache read | Cache write | Total | Responses |
|-------|----------|------------|-------------|-------|-----------|
| P0 | 30 | 918974 | 23539 | 942543 | 15 |
| P1 | 8 | 305711 | 5725 | 311444 | 4 |
| P2 | 14 | 580987 | 6558 | 587559 | 7 |
| P3 | 10 | 447453 | 7289 | 454752 | 5 |
| P4 | 20 | 1004835 | 12518 | 1017373 | 10 |
| Total | 82 | 3257960 | 55629 | 3313671 | 41 |
| post-merge (with `--until`) | 8 | 422236 | 2083 | 424327 | 4 |
| Total with `--until` | 90 | 3680196 | 57712 | 3737998 | 45 |

### Change from the baseline and the clean re-measures

| Measure | Baseline | 0000058 | 0000072 | 0000074 | 0000078 | 0000086 | This run | Change from baseline | Change from 0000058 | Change from 0000072 | Change from 0000074 | Change from 0000078 | Change from 0000086 |
|---------|----------|---------|---------|---------|---------|---------|----------|----------------------|---------------------|---------------------|---------------------|---------------------|---------------------|
| Total input tokens | 6180115 | 3133422 | 4142716 | 5387130 | 4383097 | 4513636 | 3313671 | -2866444 (-46.4%) | +180249 (+5.8%) | -829045 (-20.0%) | -2073459 (-38.5%) | -1069426 (-24.4%) | -1199965 (-26.6%) |
| Responses | 61 | 35 | 45 | 62 | 50 | 51 | 41 | -20 (-32.8%) | +6 (+17.1%) | -4 (-8.9%) | -21 (-33.9%) | -9 (-18.0%) | -10 (-19.6%) |
| Mean tokens per response | 101313 | 89526 | 92060 | 86889 | 87662 | 88503 | 80821 | -20492 (-20.2%) | -8705 (-9.7%) | -11239 (-12.2%) | -6068 (-7.0%) | -6841 (-7.8%) | -7682 (-8.7%) |
| Mean with `--until` | 101313 | 89526 | 93744 | 90983 | 89890 | 90168 | 83067 | -18246 (-18.0%) | -6459 (-7.2%) | -10677 (-11.4%) | -7916 (-8.7%) | -6823 (-7.6%) | -7101 (-7.9%) |

### Notes

- The session began after `/clear`, and no pack change landed after 0000086. The mean fell by 8.7% from 0000086, to 20.2% below the baseline.
- The gap of 8.7% between two runs of the same pack is the spread. A later cut smaller than this gap does not show in one run.
- P0 used 15 responses, the same as 0000086.
- P1 to P3 used 16 responses against 26 in 0000086. P2 and P3 each ran the full suite in the foreground, in one response.
- Three responses fixed avoidable errors:
  - Two `prose-check.mjs` calls without `check`.
  - One edit to remove times that `build-log-phase.mjs line` added twice.
- The `--until` time is the measure time. Row 39 changes the pack next, and row 40 measures it.

## Re-measure: 0000089-remeasure-run-12

ADR-0039 sets this section, and ADR-0044 adds the mean per response row. The run begins after `/clear` and measures the light-run section from 0000088 (ADR-0072). ADR-0056 adds the total with `--until`.

| Field | Value |
|-------|-------|
| Feature | `0000089-remeasure-run-12` |
| PR | [#50](https://github.com/RAVINTIO/ravintio-north-star/pull/50) |
| Change | One added line in `ravintio-north-star/docs/token-meter.md` |
| Run window | `2026-12-10T22:59:02Z` to `2026-12-10T23:03:12Z` |
| Measured | `2026-12-10T23:04:01Z` |
| Command | `node ravintio-north-star/scripts/token-meter.mjs plan/_archive/0000089-remeasure-run-12-2026-12-10/build-log.md`, then the same with `--until 2026-12-10T23:04:01Z` |
| Sessions | One main session. The run dispatched no subagent |

### Input tokens

| Phase | Uncached | Cache read | Cache write | Total | Responses |
|-------|----------|------------|-------------|-------|-----------|
| P0 | 24 | 748939 | 25070 | 774033 | 12 |
| P1 | 8 | 305276 | 2974 | 308258 | 4 |
| P2 | 8 | 316135 | 2447 | 318590 | 4 |
| P3 | 10 | 408461 | 2730 | 411201 | 5 |
| P4 | 18 | 783408 | 7131 | 790557 | 9 |
| Total | 68 | 2562219 | 40352 | 2602639 | 34 |
| post-merge (with `--until`) | 18 | 827693 | 5461 | 833172 | 9 |
| Total with `--until` | 86 | 3389912 | 45813 | 3435811 | 43 |

### Change from the baseline and the clean re-measures

| Measure | Baseline | 0000058 | 0000072 | 0000074 | 0000078 | 0000086 | 0000087 | This run | Change from baseline | Change from 0000058 | Change from 0000072 | Change from 0000074 | Change from 0000078 | Change from 0000086 | Change from 0000087 |
|---------|---------|---------|---------|---------|---------|---------|---------|---------|---------|---------|---------|---------|---------|---------|---------|
| Total input tokens | 6180115 | 3133422 | 4142716 | 5387130 | 4383097 | 4513636 | 3313671 | 2602639 | -3577476 (-57.9%) | -530783 (-16.9%) | -1540077 (-37.2%) | -2784491 (-51.7%) | -1780458 (-40.6%) | -1910997 (-42.3%) | -711032 (-21.5%) |
| Responses | 61 | 35 | 45 | 62 | 50 | 51 | 41 | 34 | -27 (-44.3%) | -1 (-2.9%) | -11 (-24.4%) | -28 (-45.2%) | -16 (-32.0%) | -17 (-33.3%) | -7 (-17.1%) |
| Mean tokens per response | 101313 | 89526 | 92060 | 86889 | 87662 | 88503 | 80821 | 76548 | -24765 (-24.4%) | -12978 (-14.5%) | -15512 (-16.8%) | -10341 (-11.9%) | -11114 (-12.7%) | -11955 (-13.5%) | -4273 (-5.3%) |
| Mean with `--until` | 101313 | 89526 | 93744 | 90983 | 89890 | 90168 | 83067 | 79903 | -21410 (-21.1%) | -9623 (-10.7%) | -13841 (-14.8%) | -11080 (-12.2%) | -9987 (-11.1%) | -10265 (-11.4%) | -3164 (-3.8%) |

### Notes

- The session began after `/clear`, and the light-run section from 0000088 landed after 0000087. The mean fell by 5.3% from 0000087, to 24.4% below the baseline.
- The fall is smaller than the 8.7% spread between 0000086 and 0000087. One run cannot split the light-run section from the spread.
- P0 used 12 responses against 15 in 0000087.
- P1 to P3 used 13 responses against 16 in 0000087. P4 used 9 against 10.
- Three responses fixed avoidable errors:
  - One `block-forced-add` block, for a `git add` with a shell variable.
  - One `merge-guard` block, for a merge chained after `git checkout --detach`.
  - One edit to reword the drafted story line in the requirement.
- The post-merge row holds the merge record and this record, up to the measure time. No later run starts, and the loop-end line follows this record.

## Re-measure: 0000092-remeasure-run-13

ADR-0039 sets this section, and ADR-0044 adds the mean per response row. The run begins after `/clear` and repeats 0000089 with no pack change between (ADR-0063). ADR-0056 adds the total with `--until`.

| Field | Value |
|-------|-------|
| Feature | `0000092-remeasure-run-13` |
| PR | [#52](https://github.com/RAVINTIO/ravintio-north-star/pull/52) |
| Change | One added line in `ravintio-north-star/docs/token-meter.md` |
| Run window | `2026-12-12T02:59:09Z` to `2026-12-12T03:03:13Z` |
| Measured | `2026-12-12T03:03:49Z` |
| Command | `node ravintio-north-star/scripts/token-meter.mjs plan/_archive/0000092-remeasure-run-13-2026-12-12/build-log.md`, then the same with `--until 2026-12-12T03:03:49Z` |
| Sessions | One main session. The run dispatched no subagent |

### Input tokens

| Phase | Uncached | Cache read | Cache write | Total | Responses |
|-------|----------|------------|-------------|-------|-----------|
| P0 | 32 | 1101714 | 18150 | 1119896 | 16 |
| P1 | 10 | 395406 | 2893 | 398309 | 5 |
| P2 | 8 | 326402 | 2483 | 328893 | 4 |
| P3 | 10 | 423700 | 3607 | 427317 | 5 |
| P4 | 16 | 722804 | 6356 | 729176 | 8 |
| Total | 76 | 2970026 | 33489 | 3003591 | 38 |
| post-merge (with `--until`) | 14 | 660389 | 3009 | 663412 | 7 |
| Total with `--until` | 90 | 3630415 | 36498 | 3667003 | 45 |

### Change from the baseline and the clean re-measures

| Measure | Baseline | 0000058 | 0000072 | 0000074 | 0000078 | 0000086 | 0000087 | 0000089 | This run | Change from baseline | Change from 0000058 | Change from 0000072 | Change from 0000074 | Change from 0000078 | Change from 0000086 | Change from 0000087 | Change from 0000089 |
|---------|---------|---------|---------|---------|---------|---------|---------|---------|---------|---------|---------|---------|---------|---------|---------|---------|---------|
| Total input tokens | 6180115 | 3133422 | 4142716 | 5387130 | 4383097 | 4513636 | 3313671 | 2602639 | 3003591 | -3176524 (-51.4%) | -129831 (-4.1%) | -1139125 (-27.5%) | -2383539 (-44.2%) | -1379506 (-31.5%) | -1510045 (-33.5%) | -310080 (-9.4%) | +400952 (+15.4%) |
| Responses | 61 | 35 | 45 | 62 | 50 | 51 | 41 | 34 | 38 | -23 (-37.7%) | +3 (+8.6%) | -7 (-15.6%) | -24 (-38.7%) | -12 (-24.0%) | -13 (-25.5%) | -3 (-7.3%) | +4 (+11.8%) |
| Mean tokens per response | 101313 | 89526 | 92060 | 86889 | 87662 | 88503 | 80821 | 76548 | 79042 | -22271 (-22.0%) | -10484 (-11.7%) | -13018 (-14.1%) | -7847 (-9.0%) | -8620 (-9.8%) | -9461 (-10.7%) | -1779 (-2.2%) | +2494 (+3.3%) |
| Mean with `--until` | 101313 | 89526 | 93744 | 90983 | 89890 | 90168 | 83067 | 79903 | 81489 | -19824 (-19.6%) | -8037 (-9.0%) | -12255 (-13.1%) | -9494 (-10.4%) | -8401 (-9.3%) | -8679 (-9.6%) | -1578 (-1.9%) | +1586 (+2.0%) |

### Notes

- The session began after `/clear`, and no pack change landed after 0000089. The mean rose by 3.3% from 0000089, to 22.0% below the baseline.
- The rise sits inside the 8.7% spread between 0000086 and 0000087. The pair 0000089 and 0000092 puts the light-run mean near 77,800, about 4% below 0000087.
- Before the Pipeline start, the session took 4 responses to extend the goal and add row 41. The meter window leaves them out.
- P0 used 16 responses against 12 in 0000089. The P0 draft held 9 stale facts across 3 files, and the baseline suite ran inside P0 after the drafts.
- P1 to P3 used 14 responses against 13 in 0000089. P4 used 8 against 9.
- Three responses fixed avoidable errors:
  - One prose-check failure, for a 26-word story line in the requirement.
  - One `block-forced-add` block, for a `git add` with a shell variable in a loop.
  - One `post-squash.mjs` refusal, because the new roadmap row held an empty PR cell in place of `-`. This one fell after the merge.
- The post-merge row holds the merge record and this record, up to the measure time. No later run starts, and the loop-end line follows this record.
