# Build report - 0000053-context-cut

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 2 | 132 | 0 |
| P1 Plan | 0 | primary | 5 | 359 | 0 |
| P2 Implement | 0 | primary | 1 | 80 | 0 |
| P3 Validate and Accept | 0 | primary | 0 | 54 | 0 |
| P4 Ship | 0 | primary | 0 | 13 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000053-context-cut

## Parallelism

- P2 ran 2 batches. U2 depended on U1, so nothing ran in parallel.
- P3 ran the docs edit pass in the background while the agent wrote the reports.

## Self-corrections

Self-corrections: 2. Both were avoidable.

- The prose check refused a reference header with a passive trigger. Active trigger text avoids it.
- The docs check ran before the commit it reads. Commit first, then check.

## Improvement suggestions

- P0: the source ranking needed an ad hoc script. A pack script that ranks the sources of a run would make the next cut faster.
- P1: a scratch copy with every move applied gave the full test impact before P2. A move-and-test dry run suits any text move.
- P2: U1 changed 30 files in one inline unit. The agreed ranges and the verbatim check made that safe, but the inline rule names one file.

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
