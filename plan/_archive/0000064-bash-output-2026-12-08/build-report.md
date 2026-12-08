# Build report - 0000064-bash-output

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 1 | 118 | 0 |
| P1 Plan | 0 | primary | 0 | 46 | 0 |
| P2 Implement | 0 | primary | 0 | 41 | 2 |
| P3 Validate and Accept | 1 | primary | 0 | 51 | 0 |
| P4 Ship | 0 | primary | 0 | 1 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000064-bash-output

## Parallelism

- P2 ran U1 and U2 inline, in two batches.
- P3 ran the docs edit pass in the background while the agent wrote the reports.

## Self-corrections

Self-corrections: 0.

## Improvement suggestions

- P0: the merge guard blocked two reads whose text named a setting with the word merge. A file read worked.
- P1: the read rule in backlog 0000070 holds the largest share left.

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
