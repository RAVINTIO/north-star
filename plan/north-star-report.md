---
title: "North Star Report"
summary: "What the agent built towards the north star, and what remains open."
---
# North Star Report

**Achieved:** 2026-12-12T03:04:32Z
**North star:** `plan/north-star.md`

## Summary

One more feature shipped, as PR #52. The human asked for a re-measure after the agent marked the goal achieved. Row 41 repeats 0000089 after `/clear`, with no pack change between.

The results:

- In 0000092, the run used 38 responses against 34 in 0000089.
- The total rose to 3,003,591, which is 51.4% below the baseline.
- The mean per response rose 3.3%, to 79,042. It sits 22.0% below the baseline of 101,313.
- The pair 0000089 and 0000092 puts the light-run mean near 77,800, about 4% below 0000087.

`plan/token-baseline.md` holds the baseline and each re-measure.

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
| 9 | 0000057-body-trim | Body trim | [#12](https://github.com/RAVINTIO/ravintio-north-star/pull/12) | 0.10.0 |
| 10 | 0000058-remeasure-run-4 | Fourth re-measure run | [#13](https://github.com/RAVINTIO/ravintio-north-star/pull/13) | 0.11.0 |
| 11 | 0000059-ack-session-id | Ack session id | [#15](https://github.com/RAVINTIO/ravintio-north-star/pull/15) | 0.12.0 |
| 12 | 0000060-prose-at-write | Prose check at write time | [#16](https://github.com/RAVINTIO/ravintio-north-star/pull/16) | 0.13.0 |
| 13 | 0000061-post-merge-traps | Post-merge traps | [#17](https://github.com/RAVINTIO/ravintio-north-star/pull/17) | 0.14.0 |
| 14 | 0000068-p1-manifest-phase | P1 manifest phase (a bug the human filed) | [#18](https://github.com/RAVINTIO/ravintio-north-star/pull/18) | 0.15.0 |
| 15 | 0000062-remeasure-docs-unit | Re-measure docs unit | [#19](https://github.com/RAVINTIO/ravintio-north-star/pull/19) | 0.16.0 |
| 16 | 0000063-inline-docs-pass | Inline docs pass | [#20](https://github.com/RAVINTIO/ravintio-north-star/pull/20) | 0.17.0 |
| 17 | 0000064-bash-output | Shorter Bash output | [#21](https://github.com/RAVINTIO/ravintio-north-star/pull/21) | 0.18.0 |
| 18 | 0000065-meter-loop-end | Meter the loop end | [#22](https://github.com/RAVINTIO/ravintio-north-star/pull/22) | 0.19.0 |
| 19 | 0000066-remeasure-run-5 | Fifth re-measure run | [#23](https://github.com/RAVINTIO/ravintio-north-star/pull/23) | 0.20.0 |
| 20 | 0000067-remeasure-run-6 | Sixth re-measure run | [#24](https://github.com/RAVINTIO/ravintio-north-star/pull/24) | 0.21.0 |
| 21 | 0000071-loop-continue | Loop continue | [#27](https://github.com/RAVINTIO/ravintio-north-star/pull/27) | 0.22.0 |
| 22 | 0000072-remeasure-run-7 | Seventh re-measure run | [#28](https://github.com/RAVINTIO/ravintio-north-star/pull/28) | 0.23.0 |
| 23 | 0000073-read-ranges | Read ranges | [#29](https://github.com/RAVINTIO/ravintio-north-star/pull/29) | 0.24.0 |
| 24 | 0000074-remeasure-run-8 | Eighth re-measure run | [#30](https://github.com/RAVINTIO/ravintio-north-star/pull/30) | 0.25.0 |
| 25 | 0000076-subagent-wait | Subagent wait | [#33](https://github.com/RAVINTIO/ravintio-north-star/pull/33) | 0.26.0 |
| 26 | 0000077-p0-response-cut | P0 response cut | [#34](https://github.com/RAVINTIO/ravintio-north-star/pull/34) | 0.27.0 |
| 27 | 0000078-remeasure-run-9 | Ninth re-measure run | [#35](https://github.com/RAVINTIO/ravintio-north-star/pull/35) | 0.28.0 |
| 28 | 0000090-consumer-pack-tests | Consumer pack tests | [#38](https://github.com/RAVINTIO/ravintio-north-star/pull/38) | 0.29.0 |
| 29 | 0000091-pack-suite-on-main | Pack suite on main | [#39](https://github.com/RAVINTIO/ravintio-north-star/pull/39) | 0.30.0 |
| 30 | 0000079-ship-draft | Ship draft | [#40](https://github.com/RAVINTIO/ravintio-north-star/pull/40) | 0.31.0 |
| 31 | 0000080-p0-draft-facts | P0 draft facts | [#41](https://github.com/RAVINTIO/ravintio-north-star/pull/41) | 0.32.0 |
| 32 | 0000081-error-cuts | Error cuts | [#42](https://github.com/RAVINTIO/ravintio-north-star/pull/42) | 0.33.0 |
| 33 | 0000082-p1-p3-draft | P1 and P3 draft | [#43](https://github.com/RAVINTIO/ravintio-north-star/pull/43) | 0.34.0 |
| 34 | 0000083-phase-next | Phase next | [#44](https://github.com/RAVINTIO/ravintio-north-star/pull/44) | 0.35.0 |
| 35 | 0000084-meter-loop-tail | Meter the loop tail | [#45](https://github.com/RAVINTIO/ravintio-north-star/pull/45) | 0.36.0 |
| 36 | 0000085-subagent-live-check | Subagent live check | [#46](https://github.com/RAVINTIO/ravintio-north-star/pull/46) | 0.37.0 |
| 37 | 0000086-remeasure-run-10 | Tenth re-measure run | [#47](https://github.com/RAVINTIO/ravintio-north-star/pull/47) | 0.38.0 |
| 38 | 0000087-remeasure-run-11 | Eleventh re-measure run | [#48](https://github.com/RAVINTIO/ravintio-north-star/pull/48) | 0.39.0 |
| 39 | 0000088-light-context | Light context | [#49](https://github.com/RAVINTIO/ravintio-north-star/pull/49) | 0.40.0 |
| 40 | 0000089-remeasure-run-12 | Twelfth re-measure run | [#50](https://github.com/RAVINTIO/ravintio-north-star/pull/50) | 0.41.0 |
| 41 | 0000092-remeasure-run-13 | Thirteenth re-measure run | [#52](https://github.com/RAVINTIO/ravintio-north-star/pull/52) | 0.42.0 |

## Measurements

| Run | Total input tokens | Responses | Mean tokens per response | Change in total from the baseline | Change in mean from the baseline |
|-----|--------------------|-----------|--------------------------|-----------------------------------|----------------------------------|
| 0000044 baseline | 6180115 | 61 | 101313 | none | none |
| 0000049 after the first cut | 5592564 | 56 | 99867 | -9.5% | -1.4% |
| 0000051 after the response cut | 4028390 | 37 | 108875 | -34.8% | +7.5% |
| 0000054 after the context cut | 5333965 | 56 | 95249 | -13.7% | -6.0% |
| 0000058 after the body trim | 3133422 | 35 | 89526 | -49.3% | -11.6% |
| 0000066 after the review fixes | 4180809 | 14 | 298629 | -32.4% | +194.8% |
| 0000067, a repeat of 0000066 | 3790591 | 12 | 315883 | -38.7% | +211.8% |
| 0000072 after the loop-continue hook | 4142716 | 45 | 92060 | -33.0% | -9.1% |
| 0000074 after the read-range rule | 5387130 | 62 | 86889 | -12.8% | -14.2% |
| 0000078 after the subagent wait and P0 cut | 4383097 | 50 | 87662 | -29.1% | -13.5% |
| 0000086 after rows 28 to 36 | 4513636 | 51 | 88503 | -27.0% | -12.6% |
| 0000087, a repeat of 0000086 | 3313671 | 41 | 80821 | -46.4% | -20.2% |
| 0000089 after the light-run section | 2602639 | 34 | 76548 | -57.9% | -24.4% |
| 0000092, a repeat of 0000089 | 3003591 | 38 | 79042 | -51.4% | -22.0% |

The 0000054 session began after `/clear`, and the 0000051 session carried a compacted summary. The meter cannot split the fall in the mean between that difference and the context cut.

The 0000058 session also began after `/clear`, so it compares with 0000054 on the same start state (ADR-0047). The meter cannot split its fall between the body trim and the run's own path.

The 0000066 and 0000067 sessions did not begin after `/clear`, against ADR-0047. Each carried a compacted summary and the work of earlier runs, so their means read about three times the baseline. Their response counts do compare, and they fell from 35 to 14 and 12. With `--until`, the post-merge work added 306,325 tokens to 0000066 and 967,965 to 0000067.

The 0000072 and 0000074 sessions began after `/clear`, so their means compare with 0000058 (ADR-0057). Each fix sits alone between two clean runs, so the change from 0000072 to 0000074 shows the read-range rule.

The 0000078 session also began after `/clear`. It follows two fixes, so the change from 0000074 shows both together (ADR-0060). The P0 cut accounts for 10 of the 12 fewer responses.

The 0000086 and 0000087 sessions ran the same pack after `/clear`. Their means differ by 8.7%, which is the spread between two runs.

The 0000089 session follows the light-run section alone. Its mean fell 5.3% from 0000087, which is inside the spread. Its response count fell from 41 to 34.

The 0000092 session repeats 0000089 with no pack change between. Its mean rose 3.3%, which is inside the 8.7% spread. P0 took 16 responses against 12, because the draft held 9 stale facts.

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
| ADR-0045 | Add a body trim and a fourth re-measure to the roadmap | agent |
| ADR-0046 | Cut overexplanation from the skill bodies and the boot template | agent |
| ADR-0047 | Start each re-measure run after `/clear` | agent |
| ADR-0048 | Add seven review fixes and two re-measures to the roadmap | agent |
| ADR-0049 | Write the session id to the ack in `run-start.mjs` | agent |
| ADR-0050 | Check prose when a build-log line or a Markdown file is written | agent |
| ADR-0051 | Name the head SHA, a bare merge, and a working search route | agent |
| ADR-0052 | Leave the P1 manifest out of the P2 artifact paths | agent |
| ADR-0053 | Let a living docs unit write none | agent |
| ADR-0054 | Run a small docs edit pass inline | agent |
| ADR-0055 | Detach HEAD before the merge | agent |
| ADR-0056 | Meter the post-merge work with --until | agent |
| ADR-0057 | Loop stop and read range rows | agent |
| ADR-0058 | Loop continue Stop hook | agent |
| ADR-0059 | Read ranges rule | agent |
| ADR-0060 | Subagent wait and P0 cut rows | agent |
| ADR-0061 | Subagent wait pass | agent |
| ADR-0062 | P0 facts and draft | agent |
| ADR-0063 | Response cut and context rows | agent |
| ADR-0064 | Source-repo tests and archive range | agent |
| ADR-0065 | Ship draft | agent |
| ADR-0066 | Run facts | agent |
| ADR-0067 | Error cuts | agent |
| ADR-0068 | Phase drafts | agent |
| ADR-0069 | Phase next | agent |
| ADR-0070 | Meter the loop tail | agent |
| ADR-0071 | Subagent live check | agent |
| ADR-0072 | Light run section | agent |

## Stops

| Feature id | Stop | Resolution |
|-----------|------|-----------|
| 0000050-response-cut | `ci-wait.mjs` timed out because the `prose` check run kept the status `in_progress` with a `success` result | The human approved the merge. A later read showed every check complete. The stop is not in the build log |
| between 0000068 and 0000062 | The agent ended its turn after the PR #18 merge while planned rows remained. The run sat idle from 23:36 to 00:07 UTC | The human asked for a status. The agent resumed and filed backlog 0000069 |

## Open items

- None. Row 25 closed backlog 0000075.

## Departures

- Row 14, 0000068, came from a bug report the human filed mid-run. The agent put it before the remaining fixes.
- Row 17 did not close backlog 0000056 when it picked it up. The loop-end commit closes it.
- The overview and the decisions index both hit their word caps. ADR-0053 raised the index cap, and row 18 folded eight ADR lines in the overview into one.
- Row 41 came from a chat request, not from an edit of the north star by the human. The agent wrote the goal line and set the status to `active`.
- Row 41 held an empty PR cell in place of `-`, so `post-squash.mjs` refused once. The agent fixed the cell and ran the script again.
