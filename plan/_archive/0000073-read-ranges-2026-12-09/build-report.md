# Build report - 0000073-read-ranges

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 1 | 114 | 0 |
| P1 Plan | 0 | primary | 0 | 51 | 0 |
| P2 Implement | 0 | primary | 0 | 54 | 2 |
| P3 Validate and Accept | 1 | primary | 1 | 71 | 0 |
| P4 Ship | 0 | primary | 0 | 13 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000073-read-ranges

## Parallelism

- Every unit ran inline. One subagent ran the P3 docs edit pass while the agent wrote the verification and security reports.

## Self-corrections

Self-corrections: 0.

## Improvement suggestions

- P0: `build-log-phase.mjs line` refused a log line of 31 words. A shorter line passed.
- P2: the living docs unit named `none`, but a new ADR always adds an index row. A plan with an ADR should name `docs/decisions-index.md`.
- P3: the `loop-continue` hook blocked the stop that waited for the subagent (backlog 0000075).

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
