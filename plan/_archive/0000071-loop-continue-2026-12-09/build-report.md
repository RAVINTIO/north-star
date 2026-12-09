# Build report - 0000071-loop-continue

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 1 | 117 | 0 |
| P1 Plan | 0 | primary | 1 | 81 | 0 |
| P2 Implement | 5 | primary | 4 | 299 | 2 |
| P3 Validate and Accept | 0 | primary | 1 | 88 | 0 |
| P4 Ship | 0 | primary | 0 | 15 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000071-loop-continue

## Parallelism

- P2 ran U2 inline while the U1 test-writer and implementer ran in the background.
- P2 batch 2 ran U3, the living docs, while the U1 refactor ran.

## Self-corrections

Self-corrections: 0.

## Improvement suggestions

- P0: `build-log-phase.mjs line` adds the bullet and the time itself. The agent passed both, which cost one fix.
- P2: the test-writer sliced Step 3 at its own heading. The agent fixed the test inline.
- P2: the implementer added the hook to the Codex fallback list, which Codex does not run. A brief that names that list as out of scope avoids it.
- P2: the live hook blocked two stops made to wait for a subagent. Backlog 0000075 holds the fix.

## Stops

- Rework REQ-001 (U2): the Step 3 test cut the section at its own heading.
- Rework REQ-001 (U1): the Codex fallback list named a hook that Codex does not run.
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
| content | inline | 2 | 0 |
| unclassified | unclassified | 1 | 2 |
