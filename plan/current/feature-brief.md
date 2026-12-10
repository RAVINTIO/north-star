---
title: "Feature Brief - p0-response-cut"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - p0-response-cut

**Feature ID:** 0000077-p0-response-cut

> The agent drafted this brief from roadmap row 26 and `plan/north-star.md`.

## Business Goal

The north star asks for fewer P0 responses in the small run. In 0000074, P0 took 28 of the 62 responses. Each response read about 87,000 input tokens.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| run-start-facts | As the agent, I get the P0 facts from `run-start.mjs`, so that I skip the version, archive, and backlog reads | must-have | 1 |
| p0-draft | As the agent, I draft P0 from a matching earlier run, so that I edit what differs and skip the archive reads | must-have | 1 |
| phase-usage | As the agent, I read each `build-log-phase.mjs` argument form from its usage, so that one call shows it | should-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | `scripts/run-start.mjs`, `scripts/p0-draft.mjs`, and `scripts/build-log-phase.mjs` |

### Data Ownership

| Data Store | Owner Component | Shared With |
|------------|----------------|-------------|
| `plan/current/` | the orchestrator | the scripts write P0 drafts there |

### Integration Points

None. The scripts read `product.yml`, `plan/_archive/`, `plan/backlog/`, and the skills inbox.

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
- The three script changes and their tests.
- One line in the P0 start reference, the overview, and ADR-0062.

### Out of Scope
- Drafts for P1 to P4 artifacts.

### Deferred
- Nothing deferred.

## Non-Functional Requirements

| NFR | Target | Measurement |
|-----|--------|-------------|
| P0 responses in the small run | 18 or fewer | the meter in row 27 |
| Script time | under 2 s each | a timed test |

## Constraints and Assumptions

### Constraints
- The new `run-start.mjs` output stays under 12 lines.

### Assumptions
- Archive folders sort by feature id.

## Scenario Paths

**Happy path:** `run-start.mjs` prints a `Like run:` line. The agent runs `p0-draft.mjs`, edits what differs, and stamps the confirmation.

> As above.

**First-run path:** No archive shares the slug stem. `run-start.mjs` prints no `Like run:` line, and the agent writes P0 by hand.

> As above.

**Error / sad path:** A draft target exists in `plan/current/`. `p0-draft.mjs` keeps it and names it in its output.

> As above.

**Cross-session continuity:** The drafts sit in `plan/current/` like any P0 artifact. Resume detection reads them as usual.

> As above.

## Acceptance Criteria

- [ ] `run-start.mjs` prints the P0 facts and, for a matching run, the draft command.
- [ ] `p0-draft.mjs` writes three drafts with the new id and versions, drops the confirmation, and lists lines to review.
- [ ] `build-log-phase.mjs` prints each argument form, and the full suite passes.
- [ ] The ninth re-measure P0 takes 18 responses or fewer.
