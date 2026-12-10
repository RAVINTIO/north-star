# Build report - 0000080-p0-draft-facts

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 1 | 70 | 0 |
| P1 Plan | 0 | primary | 0 | 49 | 0 |
| P2 Implement | 0 | primary | 2 | 164 | 0 |
| P3 Validate and Accept | 0 | primary | 1 | 85 | 0 |
| P4 Ship | 0 | primary | 0 | 14 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000080-p0-draft-facts

## Parallelism

- Every unit ran inline. The run dispatched no subagent.

## Self-corrections

Self-corrections: 1.

- P3: the swapped adoption line still printed a Review line. It was avoidable with one more test assertion.

## Improvement suggestions

- P0: `run-start.mjs` named the wrong last archive. This run fixed it.
- P2: a Python insert split an `if` from its `else` in `ship-draft.mjs`. The agent moved the block.
- P2: the overview went 6 words over its cap. The agent cut words from the new sentence.

## Stops

- Rework: REQ-003 (U3): the title block split an `if` and its `else`.
- Rework: REQ-002 (U2): the swapped adoption line still printed a Review line.
- Stops: none

## Inherited failures

Inherited failures: none

## Workflow governance

| Metric | Value | Threshold | Result |
|--------|-------|-----------|--------|
| Rework loops per requirement (highest) | 1 (REQ-002) | 2 | ok |
| `Blocked:` stops | 0 | 1 | ok |
| Mid-pipeline design changes | 0 | 1 | ok |
| Human corrections at gates | 0 | 2 | ok |
| Longest CI run (seconds) | not measured | 420 | ok |

Breaches: 0. The gate reports and does not block. Counts come from marker lines only.

## Dispatch by class and tier

| Class | Tier | Units | Rework |
|-------|------|-------|--------|
| code | inline | 3 | 1 |
| content | inline | 1 | 0 |
| unclassified | unclassified | 0 | 1 |
