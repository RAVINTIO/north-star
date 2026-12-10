---
title: "Feature Brief - p1-p3-draft"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - p1-p3-draft

**Feature ID:** 0000082-p1-p3-draft

> The agent drafted this brief from roadmap row 33 and `plan/north-star.md`.

## Business Goal

The north star asks P1 and P3 to draft their files from a like run. In 0000078, P1 wrote nine files by hand.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| p1-p3-draft | As the agent, I get P1 and P3 drafts from a like run | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | `scripts/p1-p3-draft.mjs` drafts the P4 records |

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
- The `--phase` flag, the `run-start.mjs` line, and the skill lines.

### Out of Scope
- Drafts for P2 code.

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
- A like run's requirement names fit the new run.

## Scenario Paths

**Happy path:** At the start of P1 and P3, the agent runs the draft with `--phase`, then fixes each `Review:` line.

> As above.

**First-run path:** With no like run, `run-start.mjs` prints no draft command, and the agent writes by hand.

> As above.

**Error / sad path:** A like run with no file for the phase makes the script refuse and write nothing.

> As above.

**Cross-session continuity:** The drafts sit in `plan/current/`, so resume detection reads them.

> As above.

## Acceptance Criteria

- [ ] `p0-draft.mjs --phase 1` drafts the P1 files.
- [ ] `p0-draft.mjs --phase 3` drafts the P3 reports.
- [ ] `run-start.mjs` and the skills name the phase form.
