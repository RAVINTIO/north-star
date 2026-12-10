# Build report - 0000089-remeasure-run-12

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 0 | 52 | 0 |
| P1 Plan | 0 | primary | 0 | 23 | 0 |
| P2 Implement | 0 | primary | 0 | 44 | 0 |
| P3 Validate and Accept | 0 | primary | 0 | 46 | 0 |
| P4 Ship | 0 | primary | 0 | 12 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000089-remeasure-run-12

## Parallelism

- Every unit ran inline. The run dispatched no subagent.

## Self-corrections

Self-corrections: 1.

## Improvement suggestions

- P0: `p0-draft.mjs` copied 6 stale facts from 0000087, such as the comparison runs and the P0 target. The agent fixed them in one scripted edit.
- P1: the requirement draft copied 3 stale facts from 0000087, and the branch-point row named an old commit. The agent fixed them in one edit and reworded the story line in a second.
- P1: the `block-forced-add` hook blocked a `git add` with a shell variable. The agent ran the commit again with literal paths. This repeats the 0000081 error class.
- P3: the clean clone skipped 2 tests, not 1. The `.claude` copy test from 0000088 adds the second skip. The P3 draft copied the old count.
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
