# Build report - 0000051-remeasure-run-2

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 0 | 56 | 0 |
| P1 Plan | 0 | primary | 0 | 51 | 0 |
| P2 Implement | 0 | primary | 0 | 30 | 0 |
| P3 Validate and Accept | 0 | primary | 0 | 42 | 0 |
| P4 Ship | 0 | primary | 0 | 10 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000051-remeasure-run-2

## Parallelism

- P2 ran 1 batch with one inline unit, so nothing ran in parallel.
- P3 ran the docs edit pass in the background while the agent wrote the reports.

## Self-corrections

Self-corrections: 0.

## Improvement suggestions

- P0: the agent passed a phase number to `build-log-phase.mjs line`, which takes text only. A fix commit then cleaned the P0 lines.
- P0: the prose check refused the first discovery commit for one passive line.
- P1: the plan added a living docs unit only after the consistency check asked for it. A plan copied from a run with an ADR loses its `docs/` write.
- P0 to P3: the pre-merge meter read 26 responses against 37 in 0000049 at the same point. The post-merge record gives the full comparison.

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
| content | inline | 1 | 0 |
