---
title: "Feature Brief - meter-loop-tail"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - meter-loop-tail

**Feature ID:** 0000084-meter-loop-tail

> The agent drafted this brief from roadmap row 35 and `plan/north-star.md`.

## Business Goal

The north star asks the meter to cover the loop end through its final merge.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| meter-loop-tail | As the agent, I meter the loop end through its final merge | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | `scripts/meter-loop-tail.mjs` drafts the P4 records |

### Data Ownership

| Data Store | Owner Component | Shared With |
|------------|----------------|-------------|
| none | none | the meter prints counts only |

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
- `--until now` and the `## Loop tail` template section.

### Out of Scope
- A repo record of the loop tail.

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
- The loop end runs in the same transcript folder as the last run.

## Scenario Paths

**Happy path:** After the final merge, the agent meters the last run with `--until now` and fills the loop tail.

> As above.

**First-run path:** With no archived run, the section reads `not recorded`.

> As above.

**Error / sad path:** A bad `--until` value exits 2 with one stderr line.

> As above.

**Cross-session continuity:** The meter reads the archived build log and the transcripts, so a new session can run it.

> As above.

## Acceptance Criteria

- [ ] `token-meter.mjs --until now` reads the clock.
- [ ] The report template holds a `## Loop tail` section with the meter command.
- [ ] The section takes the post-merge row as the loop tail.
