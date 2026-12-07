# Build report - 0000044-baseline-run

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 2 | 133 | 0 |
| P1 Plan | 0 | primary | 0 | 55 | 0 |
| P2 Implement | 0 | primary | 0 | 48 | 0 |
| P3 Validate and Accept | 1 | primary | 0 | 55 | 0 |
| P4 Ship | 0 | primary | 0 | 7 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000044-baseline-run

## Parallelism

- P2 ran 1 batch with one inline unit, so nothing ran in parallel.
- P3 ran the clean-clone suite in the background while the docs edit pass ran.

## Self-corrections

Self-corrections: 0.

## Improvement suggestions

- P0: the ADR number 0036 clashed with an existing ADR. Reserving the number with `reserve-id.mjs` before the write would have avoided a renumber commit.
- P0 to P4: each phase loads a full skill and its references for a one-line change. Row 3 can measure which of these loads cost the most.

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
