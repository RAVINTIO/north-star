# Build report - 0000074-remeasure-run-8

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 1 | 94 | 0 |
| P1 Plan | 0 | primary | 0 | 25 | 0 |
| P2 Implement | 0 | primary | 0 | 35 | 2 |
| P3 Validate and Accept | 0 | primary | 0 | 33 | 0 |
| P4 Ship | 0 | primary | 0 | 14 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000074-remeasure-run-8

## Parallelism

- Every unit ran inline. The run dispatched no subagent.

## Self-corrections

Self-corrections: 0.

## Improvement suggestions

- P0: under a non-C locale, `date -u "+%p"` printed `p.m.`, so the design confirmation stamp needed `LC_ALL=C`. The gate rule could name that variable.
- P0: the pre-commit prose check stopped a 26-word user story in `design.md`. The agent cut it to 23 words.
- P1: the block-forced-add hook stopped a loop that staged paths through a variable. The agent staged each path by name.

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
