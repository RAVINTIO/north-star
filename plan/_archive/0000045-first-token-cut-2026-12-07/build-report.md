# Build report - 0000045-first-token-cut

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 3 | 203 | 0 |
| P1 Plan | 0 | primary | 1 | 70 | 0 |
| P2 Implement | 0 | primary | 2 | 173 | 0 |
| P3 Validate and Accept | 1 | primary | 1 | 63 | 0 |
| P4 Ship | 0 | primary | 0 | 1 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000045-first-token-cut

## Parallelism

- P2 ran 2 batches from the concurrency plan, each with one inline unit.
- P3 ran the docs edit pass in the background while the clean-clone suite ran.

## Self-corrections

Self-corrections: 0.

## Improvement suggestions

- P0: the source breakdown took ad hoc scripts over the transcript. A meter option that splits tokens by source would make the next cut faster to choose.
- P2: a test pinned one moved rule to its body. The pin list came from rule ids only, so the first affected-test run found it.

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
