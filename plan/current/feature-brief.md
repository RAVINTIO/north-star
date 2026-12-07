---
title: "Feature Brief - post-merge-traps"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - post-merge-traps

**Feature ID:** 0000061-post-merge-traps

> The agent drafted this brief from roadmap row 13 and `plan/north-star.md`.

## Business Goal

The north star asks the agent to cut the input tokens of a run. Three post-merge traps each cost a response in this session. The text that leads the agent into them sits in north-star Step 5 and the merge-guard message.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| post-merge-traps | US-001: Step 5 names the head SHA and a bare merge. US-002: the guard names a search route that works | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | North-star Step 5 and the merge-guard message change |

### Data Ownership

None.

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
- North-star Step 5 text.
- The merge-guard message and rule `ob-hook-merge-guard`.

### Out of Scope
- The guard match logic.

### Deferred
- Nothing deferred.

## Non-Functional Requirements

| NFR | Target | Measurement |
|-----|--------|-------------|
| Guard logic | 0 changes to the allowed shapes | `merge-guard.test.mjs` passes unchanged |

## Constraints and Assumptions

### Constraints
- The guard still allows two shapes only.

### Assumptions
- The PR create call returns `head.sha`.

## Scenario Paths

**Happy path:** The agent passes the head SHA and a bare merge, and every post-merge step passes.

> As above.

**First-run path:** Not applicable. Each run reads the same Step 5.

> As above.

**Error / sad path:** A read that names the merge command still trips the guard. Its message now names a route that works.

> As above.

**Cross-session continuity:** The text holds no state.

> As above.

## Acceptance Criteria

- [ ] Step 5 defines `{sha}` and bans a pipe on the merge.
- [ ] The guard message and rule name a search route that works with no Grep tool.
- [ ] The tests pin the new text, and the full suite passes.
