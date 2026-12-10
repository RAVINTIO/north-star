# Build report - 0000078-remeasure-run-9

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 1 | 70 | 0 |
| P1 Plan | 0 | primary | 0 | 32 | 0 |
| P2 Implement | 0 | primary | 0 | 36 | 0 |
| P3 Validate and Accept | 0 | primary | 0 | 31 | 0 |
| P4 Ship | 0 | primary | 0 | 10 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000078-remeasure-run-9

## Parallelism

- Every unit ran inline. The run dispatched no subagent.

## Self-corrections

Self-corrections: 0.

## Improvement suggestions

- P0: `p0-draft.mjs` copied facts from 0000074 that a later run made stale. These were the archive, the PR number, the comparison runs, the ADRs, and the backlog. The agent fixed 13 `Review:` lines by hand. The draft could fill these from `run-start.mjs` output.
- P0: under a non-C locale, `date -u "+%p"` printed `a.m.` again, as in 0000074. The gate rule could name `LC_ALL=C`.
- P0: the pre-commit prose check stopped two sentences over 25 words in `design.md`. The agent split one and cut the other.
- P1: the block-forced-add hook stopped a commit that staged paths through a variable, as in 0000074. The agent staged each path by name.
- P2: `build-log-mark.mjs` refused a GREEN in the same second as RED for U2. The agent ran the docs check again, then marked GREEN.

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
