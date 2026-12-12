# Build report - 0000092-remeasure-run-13

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 1 | 72 | 0 |
| P1 Plan | 0 | primary | 0 | 20 | 0 |
| P2 Implement | 0 | primary | 0 | 42 | 0 |
| P3 Validate and Accept | 0 | primary | 0 | 41 | 0 |
| P4 Ship | 0 | primary | 0 | 18 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000092-remeasure-run-13

## Parallelism

- Every unit ran inline. The run dispatched no subagent.

## Self-corrections

Self-corrections: 2.

## Improvement suggestions

- Before the run: the goal extension and row 41 took 4 responses. The prose hook blocked one passive phrase in the roadmap change log.
- P0: `p0-draft.mjs` copied 9 stale facts from 0000089, such as the comparison runs and the P0 target. The agent fixed them in one scripted edit.
- P0: the baseline suite started after the P0 drafts, not before them. Rule `p0-start-baseline` asks for it first. The suite took under a minute, so the order cost no time.
- P1: the requirement draft copied 3 stale facts, and the branch-point row named an old commit. The agent fixed them in one edit and shortened a 26-word story line in a second.
- P3: the `block-forced-add` hook blocked a `git add` with a shell variable inside a loop. The agent ran the commits again with literal paths. This repeats the 0000081 error class.
- P3: the drafted reports cited `token-meter.md:32`. The new line sits at line 33.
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
