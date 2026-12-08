---
title: "Feature Brief - meter-loop-end"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - meter-loop-end

**Feature ID:** 0000065-meter-loop-end

> The agent drafted this brief from roadmap row 18 and ADR-0048.

## Business Goal

Each re-measure compares the input tokens of one run with the baseline. The meter stops at the merge, so it skips the merge records and the loop-end report. A flag lets the meter count them.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| meter-loop-end | As the agent, I meter the post-merge work with --until, so that a re-measure counts the whole run | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | `scripts/token-meter.mjs` and `docs/token-meter.md` |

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
- The `--until` flag and the `post-merge` row.

### Out of Scope
- Reading the next run's start by itself.

### Deferred
- Nothing deferred.

## Non-Functional Requirements

| NFR | Target | Measurement |
|-----|--------|-------------|
| Output content | Counts only, no message text | the existing meter test |

## Constraints and Assumptions

### Constraints
- The output holds counts only.

### Assumptions
- The agent knows when the post-merge work ends.

## Scenario Paths

**Happy path:** The agent passes the next run's Pipeline start as `--until`. The table gains a `post-merge` row.

> As above.

**First-run path:** With no `--until`, the table stays as before.

> As above.

**Error / sad path:** A bad `--until` refuses with exit 2 and one stderr line.

> As above.

**Cross-session continuity:** The meter reads transcripts and the log only.

> As above.

## Acceptance Criteria

- [ ] `--until` counts post-merge responses in their own row.
- [ ] No `--until` keeps the old count.
- [ ] A bad `--until` refuses with exit 2.
