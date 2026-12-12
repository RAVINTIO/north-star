---
title: "Roadmap"
north-star: "plan/north-star.md"
---
# Roadmap

> The agent writes this file from `plan/north-star.md` and keeps it current. The human may read it, reorder rows, or drop rows at any time. The agent reads it again before each feature pick.

## Features

Status takes `planned`, `active`, `shipped`, or `dropped`. The agent picks the first `planned` row in order.

| Order | Feature id | Title | Outcome towards the north star | Status | PR |
|-------|-----------|-------|-------------------------------|--------|----|
| 1 | 0000043-token-meter | Token meter | A pack script reads a run's session transcripts, subagents included, and reports its input tokens per phase | shipped | [#2](https://github.com/RAVINTIO/north-star/pull/2) |
| 2 | 0000044-baseline-run | Baseline run | A one-line text change runs P0 to P4, and the meter records its input tokens as the baseline | shipped | [#3](https://github.com/RAVINTIO/north-star/pull/3) |
| 3 | 0000045-first-token-cut | First token cut | The largest input source in the baseline shrinks, and the same small run measures lower | shipped | [#4](https://github.com/RAVINTIO/north-star/pull/4) |
| 4 | 0000049-remeasure-run | Re-measure run | A one-line text change runs P0 to P4 after the first cut, and its meter total compares with the baseline | shipped | [#5](https://github.com/RAVINTIO/ravintio-north-star/pull/5) |
| 5 | 0000050-response-cut | Response cut | A small run needs fewer responses, and its phases join steps that ran one after another | shipped | [#6](https://github.com/RAVINTIO/ravintio-north-star/pull/6) |
| 6 | 0000051-remeasure-run-2 | Second re-measure run | A one-line text change runs P0 to P4 after the response cut, and its meter total compares with the baseline | shipped | [#7](https://github.com/RAVINTIO/ravintio-north-star/pull/7) |
| 7 | 0000053-context-cut | Context cut | The largest pack-owned source of context per response shrinks, and a small run reads a lower mean per response | shipped | [#9](https://github.com/RAVINTIO/ravintio-north-star/pull/9) |
| 8 | 0000054-remeasure-run-3 | Third re-measure run | A one-line text change runs P0 to P4 after the context cut, and its meter total compares with the baseline | shipped | [#10](https://github.com/RAVINTIO/ravintio-north-star/pull/10) |
| 9 | 0000057-body-trim | Body trim | `CLAUDE.md` and the skill bodies lose waffle, change history, and script descriptions, and the tests stop pinning that text | shipped | [#12](https://github.com/RAVINTIO/ravintio-north-star/pull/12) |
| 10 | 0000058-remeasure-run-4 | Fourth re-measure run | A one-line text change runs P0 to P4 after the body trim, and its meter total compares with the baseline | shipped | [#13](https://github.com/RAVINTIO/ravintio-north-star/pull/13) |
| 11 | 0000059-ack-session-id | Ack session id | `run-start.mjs` writes the session id to the ack, so the strict-mode banner costs no response | shipped | [#15](https://github.com/RAVINTIO/ravintio-north-star/pull/15) |
| 12 | 0000060-prose-at-write | Prose at write | The agent sees a prose breach when it writes a line, so no commit block costs a response | shipped | [#16](https://github.com/RAVINTIO/ravintio-north-star/pull/16) |
| 13 | 0000061-post-merge-traps | Post-merge traps | The post-merge steps name the PR head SHA and a merge command with no pipe | shipped | [#17](https://github.com/RAVINTIO/ravintio-north-star/pull/17) |
| 14 | 0000068-p1-manifest-phase | P1 manifest phase | `build-log-check.mjs` no longer counts the P1 component manifest and data contract as P2 artifacts, so ship can archive the run | shipped | [#18](https://github.com/RAVINTIO/ravintio-north-star/pull/18) |
| 15 | 0000062-remeasure-docs-unit | Re-measure docs unit | A re-measure plan holds a living docs unit, so the consistency check passes first time | shipped | [#19](https://github.com/RAVINTIO/ravintio-north-star/pull/19) |
| 16 | 0000063-inline-docs-pass | Inline docs pass | A small diff runs the docs edit pass inline, with no subagent | shipped | [#20](https://github.com/RAVINTIO/ravintio-north-star/pull/20) |
| 17 | 0000064-bash-output | Shorter Bash output | The pack scripts and the agent's reads print less into each response | shipped | [#21](https://github.com/RAVINTIO/ravintio-north-star/pull/21) |
| 18 | 0000065-meter-loop-end | Meter the loop end | The meter counts the post-merge record and report work | shipped | [#22](https://github.com/RAVINTIO/ravintio-north-star/pull/22) |
| 19 | 0000066-remeasure-run-5 | Fifth re-measure run | A one-line text change runs P0 to P4 after the fixes, and its meter total compares with the baseline | shipped | [#23](https://github.com/RAVINTIO/ravintio-north-star/pull/23) |
| 20 | 0000067-remeasure-run-6 | Sixth re-measure run | The same run again, so two runs show the spread | shipped | [#24](https://github.com/RAVINTIO/ravintio-north-star/pull/24) |
| 21 | 0000071-loop-continue | Loop continue | A Stop hook blocks the end of a turn while a planned or active row remains, so the loop never sits idle | shipped | [#27](https://github.com/RAVINTIO/ravintio-north-star/pull/27) |
| 22 | 0000072-remeasure-run-7 | Seventh re-measure run | A one-line text change runs P0 to P4 in a session started after `/clear`, and its mean compares with 0000058 | shipped | [#28](https://github.com/RAVINTIO/ravintio-north-star/pull/28) |
| 23 | 0000073-read-ranges | Read ranges | The agent reads a line range in place of a whole file | shipped | [#29](https://github.com/RAVINTIO/ravintio-north-star/pull/29) |
| 24 | 0000074-remeasure-run-8 | Eighth re-measure run | The same small run after `/clear`, after the read-range rule | shipped | [#30](https://github.com/RAVINTIO/ravintio-north-star/pull/30) |
| 25 | 0000076-subagent-wait | Subagent wait | The `loop-continue` hook lets a turn end while it waits on a background subagent (backlog 0000075) | shipped | [#33](https://github.com/RAVINTIO/ravintio-north-star/pull/33) |
| 26 | 0000077-p0-response-cut | P0 response cut | The small run's P0 takes fewer responses than the 28 in 0000074 | shipped | [#34](https://github.com/RAVINTIO/ravintio-north-star/pull/34) |
| 27 | 0000078-remeasure-run-9 | Ninth re-measure run | The same small run after `/clear`, after both changes | shipped | [#35](https://github.com/RAVINTIO/ravintio-north-star/pull/35) |
| 28 | 0000090-consumer-pack-tests | Consumer pack tests | `pack-tests` passes in a repo that imports the pack, and the archive log check reads only a run's own commits | shipped | [#38](https://github.com/RAVINTIO/ravintio-north-star/pull/38) |
| 29 | 0000091-pack-suite-on-main | Pack suite on main | The pack workflow runs the full pack suite on each push to `main`, so a PR guard can't hide a failure | shipped | [#39](https://github.com/RAVINTIO/ravintio-north-star/pull/39) |
| 30 | 0000079-ship-draft | Ship draft | P4 drafts the changelog, build report, and PR body from a like run, so the small run's P4 takes fewer than 12 responses | shipped | [#40](https://github.com/RAVINTIO/ravintio-north-star/pull/40) |
| 31 | 0000080-p0-draft-facts | P0 draft facts | `p0-draft.mjs` fills the facts `run-start.mjs` prints and passes the prose check, so P0 needs no fix of a stale fact | shipped | [#41](https://github.com/RAVINTIO/ravintio-north-star/pull/41) |
| 32 | 0000081-error-cuts | Error cuts | The four avoidable errors of 0000078 no longer cost a response | shipped | [#42](https://github.com/RAVINTIO/ravintio-north-star/pull/42) |
| 33 | 0000082-p1-p3-draft | P1 and P3 draft | P1 and P3 draft their artifacts from a like run | shipped | [#43](https://github.com/RAVINTIO/ravintio-north-star/pull/43) |
| 34 | 0000083-phase-next | Phase next | One command closes a phase and opens the next | shipped | [#44](https://github.com/RAVINTIO/ravintio-north-star/pull/44) |
| 35 | 0000084-meter-loop-tail | Meter the loop tail | The meter record counts the loop end through its final merge | shipped | [#45](https://github.com/RAVINTIO/ravintio-north-star/pull/45) |
| 36 | 0000085-subagent-live-check | Subagent live check | A run waits on a background subagent, and the `loop-continue` hook lets the turn end | shipped | [#46](https://github.com/RAVINTIO/ravintio-north-star/pull/46) |
| 37 | 0000086-remeasure-run-10 | Tenth re-measure run | The same small run after `/clear`, after rows 28 to 36 | shipped | [#47](https://github.com/RAVINTIO/ravintio-north-star/pull/47) |
| 38 | 0000087-remeasure-run-11 | Eleventh re-measure run | A repeat of row 37 after `/clear`, so the pair shows the spread | shipped | [#48](https://github.com/RAVINTIO/ravintio-north-star/pull/48) |
| 39 | 0000088-light-context | Light context | A light-track run re-reads less fixed context per response | shipped | [#49](https://github.com/RAVINTIO/ravintio-north-star/pull/49) |
| 40 | 0000089-remeasure-run-12 | Twelfth re-measure run | The same small run after `/clear`, after the context cut | shipped | [#50](https://github.com/RAVINTIO/ravintio-north-star/pull/50) |
| 41 | 0000092-remeasure-run-13 | Thirteenth re-measure run | A repeat of row 40 after `/clear`, with no pack change between | shipped | [#52](https://github.com/RAVINTIO/ravintio-north-star/pull/52) |

## Change log

One line per change to the table after the first commit: `{ISO-8601 time}: {change} ({reason})`.

- 2026-12-06T23:38:26Z: roadmap written from the north star (ADR-0035).
- 2026-12-06T23:50:06Z: 0000043-token-meter set to active (first planned row).
- 2026-12-07T00:03:02Z: 0000043-token-meter set to shipped (PR 2 squashed into main).
- 2026-12-07T00:33:13Z: 0000044-baseline-run set to active (first planned row).
- 2026-12-07T00:40:11Z: 0000044-baseline-run set to shipped (PR 3 squashed into main).
- 2026-12-07T00:40:38Z: 0000045-first-token-cut set to active (first planned row).
- 2026-12-07T00:43:34Z: 0000049-remeasure-run added (the cut needs a second small run to show its effect, ADR-0038).
- 2026-12-07T00:50:34Z: 0000045-first-token-cut set to shipped (PR 4 squashed into main).
- 2026-12-07T14:04:52Z: 0000049-remeasure-run set to active (first planned row).
- 2026-12-07T14:11:09Z: 0000049-remeasure-run set to shipped (PR 5 squashed into main).
- 2026-12-07T14:11:57Z: 0000050-response-cut and 0000051-remeasure-run-2 added (the re-measure showed that the response count drives the total, ADR-0040).
- 2026-12-07T14:23:22Z: 0000050-response-cut set to active (first planned row).
- 2026-12-07T16:30:12Z: 0000050-response-cut set to shipped (PR 6 squashed into main).
- 2026-12-07T16:30:19Z: 0000051-remeasure-run-2 set to active (first planned row).
- 2026-12-07T16:35:11Z: 0000051-remeasure-run-2 set to shipped (PR 7 squashed into main).
- 2026-12-07T16:46:17Z: 0000053-context-cut and 0000054-remeasure-run-3 added (the human extended the north star to cut context per response, ADR-0042).
- 2026-12-07T16:46:25Z: 0000053-context-cut set to active (first planned row).
- 2026-12-07T16:58:32Z: 0000053-context-cut set to shipped (PR 9 squashed into main).
- 2026-12-07T17:49:24Z: 0000054-remeasure-run-3 set to active (first planned row).
- 2026-12-07T17:55:19Z: 0000054-remeasure-run-3 set to shipped (PR 10 squashed into main).
- 2026-12-07T19:00:40Z: 0000057-body-trim and 0000058-remeasure-run-4 added (the human asked to cut overexplanation from CLAUDE.md and the skill bodies, ADR-0045).
- 2026-12-07T19:00:54Z: 0000057-body-trim set to active (first planned row).
- 2026-12-07T19:12:04Z: 0000057-body-trim set to shipped (PR 12 squashed into main).
- 2026-12-07T22:10:40Z: 0000058-remeasure-run-4 set to active (first planned row).
- 2026-12-07T22:15:39Z: 0000058-remeasure-run-4 set to shipped (PR 13 squashed into main).
- 2026-12-07T23:07:26Z: 0000059 to 0000067 added (the human asked to fix every outstanding review and backlog item, ADR-0048).
- 2026-12-07T23:07:34Z: 0000059-ack-session-id set to active (first planned row).
- 2026-12-07T23:14:17Z: 0000059-ack-session-id set to shipped (PR 15 squashed into main).
- 2026-12-07T23:14:17Z: 0000060-prose-at-write set to active (first planned row).
- 2026-12-07T23:24:35Z: 0000060-prose-at-write set to shipped (PR 16 squashed into main).
- 2026-12-07T23:24:36Z: 0000061-post-merge-traps set to active (first planned row).
- 2026-12-07T23:30:54Z: 0000061-post-merge-traps set to shipped (PR 17 squashed into main).
- 2026-12-07T23:31:17Z: 0000068-p1-manifest-phase added as row 14 (the human filed a high-severity bug: check 12 counts the P1 manifest as P2, ADR-0052).
- 2026-12-07T23:31:18Z: 0000068-p1-manifest-phase set to active (first planned row).
- 2026-12-07T23:36:52Z: 0000068-p1-manifest-phase set to shipped (PR 18 squashed into main).
- 2026-12-08T00:08:30Z: 0000062-remeasure-docs-unit set to active (first planned row).
- 2026-12-08T00:15:56Z: 0000062-remeasure-docs-unit set to shipped (PR 19 squashed into main).
- 2026-12-08T00:15:57Z: 0000063-inline-docs-pass set to active (first planned row).
- 2026-12-08T00:20:40Z: 0000063-inline-docs-pass set to shipped (PR 20 squashed into main).
- 2026-12-08T00:20:41Z: 0000064-bash-output set to active (first planned row).
- 2026-12-08T00:26:31Z: 0000064-bash-output set to shipped (PR 21 squashed into main).
- 2026-12-08T00:26:32Z: 0000065-meter-loop-end set to active (first planned row).
- 2026-12-08T00:32:49Z: 0000065-meter-loop-end set to shipped (PR 22 squashed into main).
- 2026-12-08T00:32:59Z: 0000066-remeasure-run-5 set to active (first planned row).
- 2026-12-08T00:36:34Z: 0000066-remeasure-run-5 set to shipped (PR 23 squashed into main).
- 2026-12-08T00:36:35Z: 0000067-remeasure-run-6 set to active (first planned row).
- 2026-12-08T00:40:04Z: 0000067-remeasure-run-6 set to shipped (PR 24 squashed into main).
- 2026-12-09T03:40:42Z: 0000071 to 0000074 added (the human extended the north star with the loop stop fix and read ranges, ADR-0057).
- 2026-12-09T03:41:00Z: 0000071-loop-continue set to active (first planned row).
- 2026-12-09T03:53:00Z: 0000071-loop-continue set to shipped (PR 27 squashed into main).
- 2026-12-09T21:04:24Z: 0000072-remeasure-run-7 set to active (first planned row).
- 2026-12-09T21:09:04Z: 0000072-remeasure-run-7 set to shipped (PR 28 squashed into main).
- 2026-12-09T21:09:10Z: 0000073-read-ranges set to active (first planned row).
- 2026-12-09T21:15:39Z: 0000073-read-ranges set to shipped (PR 29 squashed into main).
- 2026-12-09T22:56:43Z: 0000074-remeasure-run-8 set to active (first planned row).
- 2026-12-09T23:02:10Z: 0000074-remeasure-run-8 set to shipped (PR 30 squashed into main).
- 2026-12-10T02:11:47Z: Rows 25 to 27 added from the extended north star (ADR-0060).
- 2026-12-10T02:11:50Z: 0000076-subagent-wait set to active (first planned row).
- 2026-12-10T02:18:48Z: 0000076-subagent-wait set to shipped (PR 33 squashed into main).
- 2026-12-10T02:18:51Z: 0000077-p0-response-cut set to active (first planned row).
- 2026-12-10T02:27:39Z: 0000077-p0-response-cut set to shipped (PR 34 squashed into main).
- 2026-12-10T04:13:54Z: 0000078-remeasure-run-9 set to active (first planned row).
- 2026-12-10T04:18:51Z: 0000078-remeasure-run-9 set to shipped (PR 35 squashed into main).
- 2026-12-10T04:32:04Z: Rows 28 to 39 added from the extended north star (ADR-0063).
- 2026-12-10T04:32:40Z: 0000090-consumer-pack-tests set to active (first planned row).
- 2026-12-10T04:37:50Z: Row 29, 0000091-pack-suite-on-main, added from the human's consumer report (ADR-0064). Row 28 gains the archive log check fix.
- 2026-12-10T04:46:50Z: 0000090-consumer-pack-tests set to shipped (PR 38 squashed into main).
- 2026-12-10T04:46:56Z: 0000091-pack-suite-on-main set to active (first planned row).
- 2026-12-10T04:52:11Z: 0000091-pack-suite-on-main set to shipped (PR 39 squashed into main).
- 2026-12-10T04:52:18Z: 0000079-ship-draft set to active (first planned row).
- 2026-12-10T04:59:52Z: 0000079-ship-draft set to shipped (PR 40 squashed into main).
- 2026-12-10T05:00:04Z: 0000080-p0-draft-facts set to active (first planned row).
- 2026-12-10T05:07:49Z: 0000080-p0-draft-facts set to shipped (PR 41 squashed into main).
- 2026-12-10T05:09:02Z: 0000081-error-cuts set to active (first planned row).
- 2026-12-10T05:16:04Z: 0000081-error-cuts set to shipped (PR 42 squashed into main).
- 2026-12-10T05:16:10Z: 0000082-p1-p3-draft set to active (first planned row).
- 2026-12-10T05:23:06Z: 0000082-p1-p3-draft set to shipped (PR 43 squashed into main).
- 2026-12-10T05:23:13Z: 0000083-phase-next set to active (first planned row).
- 2026-12-10T05:28:30Z: 0000083-phase-next set to shipped (PR 44 squashed into main).
- 2026-12-10T05:29:10Z: 0000084-meter-loop-tail set to active (first planned row).
- 2026-12-10T05:33:53Z: 0000084-meter-loop-tail set to shipped (PR 45 squashed into main).
- 2026-12-10T05:34:13Z: 0000085-subagent-live-check set to active (first planned row).
- 2026-12-10T05:40:03Z: 0000085-subagent-live-check set to shipped (PR 46 squashed into main).
- 2026-12-10T22:27:54Z: 0000086-remeasure-run-10 set to active (first planned row).
- 2026-12-10T22:32:54Z: 0000086-remeasure-run-10 set to shipped (PR 47 squashed into main).
- 2026-12-10T22:34:48Z: 0000087-remeasure-run-11 set to active (first planned row).
- 2026-12-10T22:39:42Z: 0000087-remeasure-run-11 set to shipped (PR 48 squashed into main).
- 2026-12-10T22:40:21Z: 0000088-light-context set to active (first planned row).
- 2026-12-10T22:49:13Z: 0000088-light-context set to shipped (PR 49 squashed into main).
- 2026-12-10T22:59:02Z: 0000089-remeasure-run-12 set to active (first planned row).
- 2026-12-10T23:03:42Z: 0000089-remeasure-run-12 set to shipped (PR 50 squashed into main).
- 2026-12-12T02:58:52Z: 0000092-remeasure-run-13 added as planned (the human asked for a re-measure after the agent marked the goal achieved).
- 2026-12-12T02:59:09Z: 0000092-remeasure-run-13 set to active (first planned row).
- 2026-12-12T03:03:41Z: 0000092-remeasure-run-13 set to shipped (PR 52 squashed into main).
