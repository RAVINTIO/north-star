# Build report - 0000087-remeasure-run-11

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 1 | 61 | 0 |
| P1 Plan | 0 | primary | 0 | 22 | 0 |
| P2 Implement | 0 | primary | 0 | 52 | 0 |
| P3 Validate and Accept | 0 | primary | 0 | 48 | 0 |
| P4 Ship | 0 | primary | 0 | 15 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000087-remeasure-run-11

## Parallelism

- Every unit ran inline. The run dispatched no subagent.

## Self-corrections

Self-corrections: 0.

## Improvement suggestions

- P0: `p0-draft.mjs` copied 6 stale facts from 0000086, such as the comparison runs and the P0 target. The agent fixed them in one scripted edit.
- P1: the requirement draft copied 3 stale facts from 0000086, and the branch-point row named an old commit. The agent fixed them in two edits.
- P2: the agent called `prose-check.mjs` twice without `check`, and it printed its usage both times. The implement skill could name `check --files`. This repeats the 0000086 error.
- P2: the agent passed a time to `build-log-phase.mjs line`, which adds its own. The log held two times on two lines, and the agent removed the copies. The script could refuse a trailing time.
- P3: the agent first cited `token-meter.md:32` for the new line and corrected it to line 31 before the commit.
- P2 and P3 ran each full suite in the foreground, so no Stop hook block occurred.

## Stops

Stops: none

## Inherited failures

Inherited failures: none

## Workflow governance

| Metric | Value | Threshold | Result |
|--------|-------|-----------|--------|
| Rework loops per requirement (highest) | 0 | 2 | ok |
| `Blocked:` stops | 0 | 1 | ok |
| Mid-pipeline design changes | 0 | 1 | ok |
| Human corrections at gates | 0 | 2 | ok |
| Longest CI run (seconds) | not measured | 420 | ok |

Breaches: 0. The gate reports and does not block. Counts come from marker lines only.

## Dispatch by class and tier

| Class | Tier | Units | Rework |
|-------|------|-------|--------|
| content | inline | 2 | 0 |
