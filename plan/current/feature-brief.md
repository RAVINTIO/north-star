---
title: "Feature Brief - subagent-wait"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - subagent-wait

**Feature ID:** 0000076-subagent-wait

> The agent drafted this brief from roadmap row 25, backlog 0000075, and `plan/north-star.md`.

## Business Goal

The north star asks the `loop-continue` hook to allow a turn that waits on a subagent. Each blocked wait costs one response of about 90,000 input tokens. In 0000071 the block fired twice.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| subagent-wait | As the agent, I end a turn while a subagent runs, so that the wait costs no extra response | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | `hooks/enforcement/loop-continue.mjs` lets a subagent wait through |

### Data Ownership

| Data Store | Owner Component | Shared With |
|------------|----------------|-------------|
| none | none | the hook reads two plan files and the transcript only |

### Integration Points

The Stop hook payload gives `transcript_path`. The transcript holds each launch result and each `<task-notification>`.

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
- The pending subagent pass in the hook, and its tests.
- The hook standard line and the overview line.

### Out of Scope
- Background Bash commands.

### Deferred
- Nothing deferred.

## Non-Functional Requirements

| NFR | Target | Measurement |
|-----|--------|-------------|
| Hook time | under 1 s per stop | a timed test |

## Constraints and Assumptions

### Constraints
- The hook reads the transcript once.

### Assumptions
- A finished subagent always adds a `<task-notification>` that names its tool-use id.

## Scenario Paths

**Happy path:** The agent launches a subagent and ends the turn. The hook finds no notification for it and lets the stop through.

> As above.

**First-run path:** A transcript with no launch keeps the 0000071 behaviour.

> As above.

**Error / sad path:** A transcript line does not parse. The hook skips it. A missing transcript means no pending launch.

> As above.

**Cross-session continuity:** The notification wakes the agent in the same session. The hook then blocks an early stop again.

> As above.

## Acceptance Criteria

- [ ] A launched subagent with no notification lets the stop through.
- [ ] The hook still blocks after each notification, or with no launch.
- [ ] The hook standard and the overview name the pass, and the full suite passes.
