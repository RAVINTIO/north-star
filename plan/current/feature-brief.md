---
title: "Feature Brief - error-cuts"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - error-cuts

**Feature ID:** 0000081-error-cuts

> The agent drafted this brief from roadmap row 32 and `plan/north-star.md`.

## Business Goal

The north star asks the pack to remove four avoidable errors. Each one cost a response in 0000078.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| error-cuts | As the agent, I meet none of the four errors | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | `scripts/error-cuts.mjs` drafts the P4 records |

### Data Ownership

| Data Store | Owner Component | Shared With |
|------------|----------------|-------------|
| none | none | the scripts write plan files only |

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
- The stamp command, the GREEN wait, and the boot line.

### Out of Scope
- A change to the forced-add hook.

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
- A wait of under 1 s per GREEN costs less than a refused call.

## Scenario Paths

**Happy path:** The agent confirms with one command, marks GREEN with no refusal, and stages literal paths.

> As above.

**First-run path:** With no `design.md`, the confirm command refuses and writes nothing.

> As above.

**Error / sad path:** A test clock in the same second still refuses, so a test can pin the rule.

> As above.

**Cross-session continuity:** The stamp sits in `design.md`, so resume detection reads it.

> As above.

## Acceptance Criteria

- [ ] `build-log-phase.mjs confirm` writes the stamp and the confirmed line in any locale.
- [ ] `build-log-mark.mjs` waits for the next second instead of refusing a GREEN.
- [ ] The boot template names literal `git add` paths and the zsh word split.
