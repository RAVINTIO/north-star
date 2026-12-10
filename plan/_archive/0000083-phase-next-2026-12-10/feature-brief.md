---
title: "Feature Brief - phase-next"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - phase-next

**Feature ID:** 0000083-phase-next

> The agent drafted this brief from roadmap row 34 and `plan/north-star.md`.

## Business Goal

The north star asks for one command that closes one phase and opens the next.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| phase-next | As the agent, I close one phase and open the next in one command | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | `scripts/phase-next.mjs` drafts the P4 records |

### Data Ownership

| Data Store | Owner Component | Shared With |
|------------|----------------|-------------|
| none | none | the script writes the build log only |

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
- The `next` command and the phase-invocation rule.

### Out of Scope
- Removing `open` and `close`.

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
- One commit can hold both the close and the open.

## Scenario Paths

**Happy path:** At a phase end, the agent runs `next`, then commits and pushes the log.

> As above.

**First-run path:** P0 opens from `run-start.mjs`, so `next` first runs at the P0 end.

> As above.

**Error / sad path:** If P{n} is not open, `next` refuses and writes nothing.

> As above.

**Cross-session continuity:** The blocks sit in the build log, so resume detection reads them.

> As above.

## Acceptance Criteria

- [ ] `next {n}` closes P{n} and opens P{n+1}.
- [ ] `next` takes the `close` and `open` flags.
- [ ] The phase-invocation rules name `next`.
