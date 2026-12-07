---
title: "Feature Brief - prose-at-write"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - prose-at-write

**Feature ID:** 0000060-prose-at-write

> The agent drafted this brief from roadmap row 12 and `plan/north-star.md`.

## Business Goal

The north star asks the agent to cut the input tokens of a run. A prose block at commit stops the rest of a chained command. The agent then spends a response to find the state and a second to retry. 0000058 and 0000059 lost five responses this way.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| prose-at-write | US-001: a build-log line check. US-002: a write-time hook | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | `build-log-phase.mjs` checks each line. `prose-on-write.mjs` reports breaches after a write |

### Data Ownership

None. Both checks read and write no new data.

### Integration Points

The Claude Code PostToolUse hook event for Write and Edit.

## Stack

| Concern | Decision |
|---------|----------|
| Language | JavaScript (Node.js ES modules) |
| Runtime | Node.js |
| Framework | none |
| Frontend | none |
| Database | none |
| ORM | none |
| Testing | node:test |
| IaC | none |
| Cloud | none |
| Compute | none |
| CI | GitHub Actions |
| Build target | local |

## Scope Boundaries

### In Scope
- The line check in `build-log-phase.mjs`.
- The `prose-on-write.mjs` hook and its setup wiring.

### Out of Scope
- The commit subject length.
- Text that a Bash heredoc writes.

### Deferred
- Nothing deferred.

## Non-Functional Requirements

| NFR | Target | Measurement |
|-----|--------|-------------|
| Hook time | Under 1 second for a file of 1,000 lines | a timed test run |

## Constraints and Assumptions

### Constraints
- The hook never blocks.

### Assumptions
- PostToolUse input for Write and Edit holds `tool_input.file_path`.

## Scenario Paths

**Happy path:** A clean line or file passes with no output.

> As above.

**First-run path:** A repo with no prose baseline counts every rule from 0.

> As above.

**Error / sad path:** A breach stops the line before the write, or the hook prints it as context.

> As above.

**Cross-session continuity:** Both checks hold no state.

> As above.

## Acceptance Criteria

- [ ] `build-log-phase.mjs line` refuses a line with a prose breach and leaves the log unchanged.
- [ ] A clean line writes as before.
- [ ] The hook reports breaches above the baseline after a Write or Edit, and stays silent on a clean file.
- [ ] `setup.sh` wires the hook, and the full suite passes.
