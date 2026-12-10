# Build report - 0000082-p1-p3-draft

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 1 | 74 | 0 |
| P1 Plan | 0 | primary | 0 | 41 | 0 |
| P2 Implement | 0 | primary | 2 | 129 | 0 |
| P3 Validate and Accept | 0 | primary | 1 | 78 | 0 |
| P4 Ship | 0 | primary | 0 | 13 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000082-p1-p3-draft

## Parallelism

- Every unit ran inline. The run dispatched no subagent.

## Self-corrections

Self-corrections: 1.

- P3: a requirement file name kept the old slug. A test with a slug in a file name would have caught it in P2.

## Improvement suggestions

- P2: with no `--phase` flag, the id parse skipped the first argument. The agent guarded the index.
- P2: the skill lines went 34 characters over the cap. The agent cut three sentences.
- P0: this run confirmed the design with `build-log-phase.mjs confirm`, with no stamp error.

## Stops

- Rework: REQ-001 (U1): with no `--phase` flag, the id parse skipped the first argument.
- Rework: REQ-001 (U1): a requirement file name kept the old slug.
- Stops: none

## Inherited failures

Inherited failures: none

## Workflow governance

| Metric | Value | Threshold | Result |
|--------|-------|-----------|--------|
| Rework loops per requirement (highest) | 2 (REQ-001) | 2 | ok |
| `Blocked:` stops | 0 | 1 | ok |
| Mid-pipeline design changes | 0 | 1 | ok |
| Human corrections at gates | 0 | 2 | ok |
| Longest CI run (seconds) | not measured | 420 | ok |

Breaches: 0. The gate reports and does not block. Counts come from marker lines only.

## Dispatch by class and tier

| Class | Tier | Units | Rework |
|-------|------|-------|--------|
| code | inline | 2 | 1 |
| content | inline | 1 | 0 |
| unclassified | unclassified | 0 | 1 |
