---
title: "Feature Brief - ack-session-id"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - ack-session-id

**Feature ID:** 0000059-ack-session-id

> The agent drafted this brief from roadmap row 11, backlog 0000055, and `plan/north-star.md`.

## Business Goal

The north star asks the agent to cut the input tokens of a run. The strict-mode banner fires once in each run, because the ack holds a time, not the session id. Each banner costs a response, about 90,000 input tokens.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| ack-session-id | As the agent, I start a run with an ack that holds the session id, so that the strict-mode banner stays silent | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | `scripts/run-start.mjs` writes the ack |

### Data Ownership

| Data Store | Owner Component | Shared With |
|------------|----------------|-------------|
| `plan/.orchestrator-ack` | `run-start.mjs` at run start | the presence hook (read only) |

### Integration Points

The Claude Code Bash environment sets `CLAUDE_CODE_SESSION_ID`.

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
- The ack write in `run-start.mjs` and its tests.
- Rule `p0-start-strict-ack` in both copies of the orchestrator reference.

### Out of Scope
- The presence hook.

### Deferred
- Nothing deferred.

## Non-Functional Requirements

| NFR | Target | Measurement |
|-----|--------|-------------|
| Banner cost | 0 strict-mode banners in a run that starts with `run-start.mjs` | the next run's build log and transcript |

## Constraints and Assumptions

### Constraints
- The ack holds one line.

### Assumptions
- The Bash environment holds the hook's session id.

## Scenario Paths

**Happy path:** The variable holds the id. The ack matches, and the hook stays silent.

> As above.

**First-run path:** A repo with no ack gets one from `run-start.mjs`.

> As above.

**Error / sad path:** The variable is missing or malformed. The script writes the time, and the banner fires once, as before.

> As above.

**Cross-session continuity:** A new session gets a new id, so the banner fires once there. The agent writes the new id by hand.

> As above.

## Acceptance Criteria

- [ ] With a valid `CLAUDE_CODE_SESSION_ID`, the ack holds that id.
- [ ] With no valid id, the ack holds the run time.
- [ ] Rule `p0-start-strict-ack` matches the script, and the full suite passes.
