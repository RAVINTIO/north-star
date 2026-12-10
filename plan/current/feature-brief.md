---
title: "Feature Brief - light-context"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - light-context

**Feature ID:** 0000088-light-context

> The agent drafted this brief from roadmap row 39 and `plan/north-star.md`.

## Business Goal

The north star asks for a cut to the fixed context that each response of a light-track run re-reads. A light run loads the four phase skill bodies, 35,567 characters, one per phase from P1 to P4. Each body stays in context for every later response. A light run uses a small part of each body. One short light-run section in place of the four bodies lowers the context of every P1 to P4 response.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| light-context | As the agent on a light-track run, I read one short light-run section in place of the four phase skills, so that each P1 to P4 response re-reads less context | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | The orchestrator light-discovery reference gains the light-run steps. The phase invocation reference skips the four phase skills on the light track |

### Data Ownership

| Data Store | Owner Component | Shared With |
|------------|----------------|-------------|
| `plan/token-baseline.md` | the north-star loop | later features (read only) |

### Integration Points

None.

## Stack

| Concern | Decision |
|---------|----------|
| Language | Markdown |
| Runtime | none |
| Framework | none |
| Frontend | none |
| Database | none |
| ORM | none |
| Testing | node:test (existing suite) |
| IaC | none |
| Cloud | none |
| Compute | none |
| CI | GitHub Actions |
| Build target | local |

## Scope Boundaries

### In Scope
- A light-run section in `orchestrator-light-discovery.md`, at most 7,000 characters.
- A light-track exception in `orchestrator-phase-invocation.md`.
- A test that pins the section size and the exception.
- One line in `docs/architecture-overview.md`.

### Out of Scope
- A cut to the P0 skill bodies or `CLAUDE.md`.
- The re-measure, which row 40 runs.
- No open backlog entry.

### Deferred
- Nothing deferred.

## Non-Functional Requirements

| NFR | Target | Measurement |
|-----|--------|-------------|
| Light-run section size | At most 7,000 characters, under 20% of the four phase bodies | the new test |

## Constraints and Assumptions

### Constraints
- The skill body cap in `body-trim.test.mjs` leaves 9 characters, so the change adds no skill body text.

### Assumptions
- A light run that stays on the happy path needs no rule from the phase bodies beyond the light-run section.

## Scenario Paths

**Happy path:** A light run reads the light-run section at P1 and loads no phase skill. It drafts, checks, ships, and merges as before.

**First-run path:** A run with no like run writes the artifacts from the templates the section names.

**Error / sad path:** If a check fails, a hook blocks, or the run needs a subagent, the agent loads that phase's skill and follows it.

**Cross-session continuity:** The build log records `ravintio-orchestrator (light run)` under Skills loaded, so a resume reads the same section.

## Acceptance Criteria

- [ ] `orchestrator-light-discovery.md` holds a light-run section of at most 7,000 characters that names the draft, marker, check, archive, PR, and merge commands.
- [ ] `orchestrator-phase-invocation.md` tells a light run to read that section in place of the four phase skills, with a fallback to the phase skill.
- [ ] The full suite passes, with the body caps unchanged.
