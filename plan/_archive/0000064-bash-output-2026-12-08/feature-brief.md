---
title: "Feature Brief - bash-output"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - bash-output

**Feature ID:** 0000064-bash-output

> The agent drafted this brief from roadmap row 17 and backlog 0000056.

## Business Goal

Bash output fills the context that each later response reads again. The merge command prints about 50 lines for each run, because gh pulls `main`. That pull serves no step, since the next branch comes from `origin/main`.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| bash-output | As the agent, I detach HEAD before the merge, so that gh prints no pulled file list | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | `skills/ravintio-north-star/SKILL.md` Step 5 |

### Data Ownership

None.

### Integration Points

GitHub, through `gh`.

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
- Step 5 item 4 detaches HEAD before the merge.

### Out of Scope
- A rule for the agent's own file reads.

### Deferred
- The read rule, as a backlog entry.

## Non-Functional Requirements

| NFR | Target | Measurement |
|-----|--------|-------------|
| Skill body size | At most 62,100 characters in all | `tests/body-trim.test.mjs` |

## Constraints and Assumptions

### Constraints
- The skill bodies stay under the size cap.

### Assumptions
- gh pulls `main` only when the PR branch is the current branch.

## Scenario Paths

**Happy path:** The agent detaches HEAD, merges, and sees two short lines.

> As above.

**First-run path:** A host that refuses `gh pr` uses the API shape, which prints a short JSON reply.

> As above.

**Error / sad path:** The merge fails. Step 5 item 5 stops, as before.

> As above.

**Cross-session continuity:** Step 5 item 6 checks out the next branch.

> As above.

## Acceptance Criteria

- [ ] Step 5 detaches HEAD before the merge.
- [ ] This run's merge prints no file list.
- [ ] The skill bodies stay under the cap, and the full suite passes.
