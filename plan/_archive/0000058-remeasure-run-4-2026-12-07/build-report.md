# Build report - 0000058-remeasure-run-4

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 0 | 55 | 0 |
| P1 Plan | 0 | primary | 0 | 53 | 0 |
| P2 Implement | 0 | primary | 0 | 25 | 0 |
| P3 Validate and Accept | 1 | primary | 0 | 42 | 0 |
| P4 Ship | 0 | primary | 0 | 14 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000058-remeasure-run-4

## Parallelism

- P2 ran 1 batch with one inline unit, so nothing ran in parallel.
- P3 ran the docs edit pass in the background while the agent ran the clean-clone suite.

## Self-corrections

Self-corrections: 0.

## Improvement suggestions

- P0: the prose check blocked two commits for a long sentence each, one in the build log and one in the design. A design copied from an earlier run carried a sentence that grew past 25 words in the edit.
- P1: the plan again added a `docs/` write only after the consistency check asked for it. A re-measure copied from an earlier plan still has no living docs unit.
- P3: the strict-mode banner fired once and cost one response. Backlog 0000055 covers it.
- P0 to P3: the pre-merge meter read 26 responses and 2,062,760 tokens. The post-merge record gives the full comparison.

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
