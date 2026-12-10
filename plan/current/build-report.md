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
