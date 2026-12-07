# Build report - 0000049-remeasure-run

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 1 | 98 | 0 |
| P1 Plan | 0 | primary | 1 | 61 | 0 |
| P2 Implement | 0 | primary | 0 | 37 | 0 |
| P3 Validate and Accept | 1 | primary | 0 | 49 | 0 |
| P4 Ship | 0 | primary | 0 | 7 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000049-remeasure-run

## Parallelism

- P2 ran 1 batch with one inline unit, so nothing ran in parallel.
- P3 ran the docs edit pass in the background while the agent wrote the reports.

## Self-corrections

Self-corrections: 0.

## Improvement suggestions

- P0: the prose check refused the first design commit for three long sentences. Short acceptance lines in the brief would have avoided the retry.
- P0 to P4: the pre-merge meter read 14% fewer input tokens than the baseline at the same point. The post-merge record gives the full comparison.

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
