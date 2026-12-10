---
title: "Feature Brief - ship-draft"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - ship-draft

**Feature ID:** 0000079-ship-draft

> The agent drafted this brief from roadmap row 30 and `plan/north-star.md`.

## Business Goal

The north star asks P4 to draft the changelog, build report, and PR body from a like run. In 0000078, P4 took 12 of the 50 responses, and each response re-read about 87,000 tokens.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| ship-draft | As the agent, I draft the changelog and build report from a like run | must-have | 1 |
| pr-request | As the agent, I write the PR request with one command | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | `scripts/ship-draft.mjs` drafts the P4 records |

### Data Ownership

| Data Store | Owner Component | Shared With |
|------------|----------------|-------------|
| none | none | the script writes P4 records only |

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
- `scripts/ship-draft.mjs` with draft and PR modes, and its tests.
- Ship Steps 1, 6, and 9, and one overview sentence.

### Out of Scope
- Drafts for P1 and P3. Row 33 covers them.

### Deferred
- Nothing deferred.

## Non-Functional Requirements

| NFR | Target | Measurement |
|-----|--------|-------------|
| Script time | under 2 s per mode | a timed test |

## Constraints and Assumptions

### Constraints
- The skill bodies stay at or under 62,100 characters.

### Assumptions
- A like run's changelog sits at `plan/changelog/{old-id}-*.md`.

## Scenario Paths

**Happy path:** The agent drafts the changelog and build report from the like run and fixes each `Review:` line. After the archive, one command writes the PR request.

> As above.

**First-run path:** With no like run, the agent writes the changelog and build report by hand, then uses the PR mode.

> As above.

**Error / sad path:** The PR mode finds an attribution line or a credential pattern. It refuses, names the check, and writes no file.

> As above.

**Cross-session continuity:** The drafts sit in `plan/`, so resume detection reads them as usual.

> As above.

## Acceptance Criteria

- [ ] The draft mode writes the changelog and build report sections from a like run, and prints `Review:` lines.
- [ ] The PR mode writes the request JSON and refuses on attribution or a credential pattern.
- [ ] Ship names the script, and the skill bodies stay under their cap.
