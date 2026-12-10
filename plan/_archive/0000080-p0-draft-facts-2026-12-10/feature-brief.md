---
title: "Feature Brief - p0-draft-facts"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - p0-draft-facts

**Feature ID:** 0000080-p0-draft-facts

> The agent drafted this brief from roadmap row 31 and `plan/north-star.md`.

## Business Goal

The north star asks `p0-draft.mjs` to fill the facts that `run-start.mjs` prints and to pass the prose check. In 0000078, P0 spent 4 responses on stale facts and 2 on prose blocks.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| p0-draft-facts | As the agent, I get P0 drafts with the current facts | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | `scripts/p0-draft-facts.mjs` drafts the P4 records |

### Data Ownership

| Data Store | Owner Component | Shared With |
|------------|----------------|-------------|
| none | none | the scripts read plan files only |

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
- `scripts/run-facts.mjs`, the archive order, the draft facts, the prose check on drafts, and the ship title.

### Out of Scope
- Facts a script can't read, such as comparison runs and constraining ADRs.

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
- Every archived build log holds a `Pipeline start` line.

## Scenario Paths

**Happy path:** `run-start.mjs` names the newest run. `p0-draft.mjs` fills the facts, and its `Review:` lines name only what it can't read.

> As above.

**First-run path:** With no archive, `run-start.mjs` prints no like run, and the agent writes P0 by hand.

> As above.

**Error / sad path:** A draft breaks a prose rule. The script prints the breach as a `Review:` line.

> As above.

**Cross-session continuity:** The drafts sit in `plan/current/`, so resume detection reads them.

> As above.

## Acceptance Criteria

- [ ] `run-start.mjs` names the newest run as the last archive and the like run.
- [ ] `p0-draft.mjs` fills the current facts and prints each prose breach as a `Review:` line.
- [ ] `ship-draft.mjs` takes the title from the roadmap row.
