# Build report - 0000083-phase-next

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 0 | 56 | 0 |
| P1 Plan | 0 | primary | 0 | 41 | 0 |
| P2 Implement | 0 | primary | 1 | 86 | 0 |
| P3 Validate and Accept | 0 | primary | 0 | 46 | 0 |
| P4 Ship | 0 | primary | 0 | 16 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000083-phase-next

## Parallelism

- Every unit ran inline. The run dispatched no subagent.

## Self-corrections

Self-corrections: 0.

## Improvement suggestions

- P2: an older rules test pinned `close` in the close rule. ADR-0069 changed that contract, so the agent updated the test.
- P2: the overview went 4 words over its cap again. Each new script clause now costs a trim.
- P3: `build-log-check.mjs` reports the open P3 block mid-run. Only a full log passes it.

## Stops

- Stops: none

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
| code | inline | 1 | 0 |
| content | inline | 1 | 0 |
