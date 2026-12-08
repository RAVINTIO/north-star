# Build report - 0000062-remeasure-docs-unit

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 1 | 115 | 0 |
| P1 Plan | 0 | primary | 0 | 58 | 0 |
| P2 Implement | 4 | primary | 2 | 133 | 2 |
| P3 Validate and Accept | 1 | primary | 0 | 46 | 0 |
| P4 Ship | 0 | primary | 0 | 11 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000062-remeasure-docs-unit

## Parallelism

- P2 ran U1 and U2 in batch 1. U2 ran inline while the test-writer worked on U1.
- P2 ran the refactor step and the improvement review in parallel.
- P3 ran the docs edit pass in the background while the agent ran the clean-clone suite.

## Self-corrections

Self-corrections: 0.

## Improvement suggestions

- P1: the docs manifest limits did not appear in the plan. A plan that adds an ADR could check the index word count first.
- P2: the docs check asked for the overview, which the plan did not list. The Test impact scan could also list docs that `update_when` triggers.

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
| unclassified | unclassified | 1 | 0 |
