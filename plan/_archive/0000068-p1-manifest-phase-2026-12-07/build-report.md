# Build report - 0000068-p1-manifest-phase

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 0 | 49 | 0 |
| P1 Plan | 0 | primary | 0 | 25 | 0 |
| P2 Implement | 4 | primary | 1 | 112 | 2 |
| P3 Validate and Accept | 1 | primary | 1 | 60 | 0 |
| P4 Ship | 0 | primary | 0 | 11 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000068-p1-manifest-phase

## Parallelism

- P2 ran the refactor step and the improvement review in parallel.
- P3 ran the docs edit pass in the background while the agent ran the clean-clone suite.

## Self-corrections

Self-corrections: 0.

## Improvement suggestions

- P1: check 10 decides phase by path. Any file that two phases write can trip it again. A future plan rule could list such files.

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
| unclassified | unclassified | 1 | 0 |
