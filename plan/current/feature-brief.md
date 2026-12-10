---
title: "Feature Brief - subagent-live-check"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - subagent-live-check

**Feature ID:** 0000085-subagent-live-check

> The agent drafted this brief from roadmap row 36 and `plan/north-star.md`.

## Business Goal

The north star asks a run to use the subagent wait from 0000076 live once.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| subagent-live-check | As the agent, I end a turn while a background subagent works | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | `scripts/subagent-live-check.mjs` drafts the P4 records |

### Data Ownership

| Data Store | Owner Component | Shared With |
|------------|----------------|-------------|
| none | none | the hook reads the transcript only |

### Integration Points

None.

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
- The live wait and a regression test from the real line shapes.

### Out of Scope
- A hook change, unless the check finds a defect.

### Deferred
- Nothing deferred.

## Non-Functional Requirements

| NFR | Target | Measurement |
|-----|--------|-------------|
| Script time | under 2 s | a timed test |

## Constraints and Assumptions

### Constraints
- The skill bodies stay at or under 62,100 characters.

### Assumptions
- The host writes the launch result and the notification to the transcript.

## Scenario Paths

**Happy path:** The agent launches the subagent, ends the turn, and resumes on the notification.

> As above.

**First-run path:** With no subagent, the hook blocks a stop as before.

> As above.

**Error / sad path:** If the hook blocks the wait, the run fixes the hook in this row.

> As above.

**Cross-session continuity:** The build log records each step, so a new session can read the result.

> As above.

## Acceptance Criteria

- [ ] The run ends a turn while a background subagent works.
- [ ] The hook, fed this session's transcript during the wait, writes no block.
- [ ] A regression test holds the real line shapes.
