# Build report - 0000090-consumer-pack-tests

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 2 | 163 | 0 |
| P1 Plan | 0 | primary | 2 | 174 | 0 |
| P2 Implement | 0 | primary | 5 | 321 | 0 |
| P3 Validate and Accept | 0 | primary | 1 | 74 | 0 |
| P4 Ship | 0 | primary | 0 | 12 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000090-consumer-pack-tests

## Parallelism

- Every unit ran inline. The run dispatched no subagent.
- U1 and U2 shared a batch in the plan but ran one after the other in one context.

## Self-corrections

Self-corrections: 0.

## Improvement suggestions

- P0: the human's report came in two messages. The second added a sixth test and a log check defect, so P1 took an additive requirement change.
- P2: the agent marked U3 GREEN while its test still failed, because a `grep` in the chain exited 0. A GREEN marker could run the unit's test itself.
- P2: the nested `node --test` run inherited `NODE_TEST_CONTEXT` and ran no test. The consumer test now asserts a pass count.
- P2: the overview passed its 800-word cap with two added sentences. The agent cut three detail sentences.

## Stops

- Rework: REQ-003 (U2): the existing check 13 test used an archive path. It now uses `plan/current/`, where check 13 still applies.
- Rework: REQ-002 (U3): the inner runner ran no test, until the test cleared `NODE_TEST_CONTEXT`.
- Rework: REQ-002 (U3): the GREEN marker was wrong. The copy lacked the root `.gitignore` lines that setup adds.
- Stops: none

## Inherited failures

Inherited failures: none

## Workflow governance

| Metric | Value | Threshold | Result |
|--------|-------|-----------|--------|
| Rework loops per requirement (highest) | 2 (REQ-002) | 2 | ok |
| `Blocked:` stops | 0 | 1 | ok |
| Mid-pipeline design changes | 1 | 1 | ok |
| Human corrections at gates | 0 | 2 | ok |
| Longest CI run (seconds) | not measured | 420 | ok |

Breaches: 0. The gate reports and does not block. Counts come from marker lines only.

## Dispatch by class and tier

| Class | Tier | Units | Rework |
|-------|------|-------|--------|
| code | inline | 3 | 3 |
| content | inline | 1 | 0 |
