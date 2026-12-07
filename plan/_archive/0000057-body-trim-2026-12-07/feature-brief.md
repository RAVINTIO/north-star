---
title: "Feature Brief - body-trim"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - body-trim

**Feature ID:** 0000057-body-trim

> The agent drafted this brief from roadmap row 9 and `plan/north-star.md`.

## Business Goal

The north star asks the agent to cut the overexplanation from `CLAUDE.md` and the skill bodies, and to remove the tests that pin that text. Every response re-reads `CLAUDE.md`, and each loaded skill body stays in context. Shorter text lowers the context of each response.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| body-trim | As the agent, I load a boot file and skill bodies without waffle, change history, or script descriptions, so that each response re-reads less text | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | Its 11 skill bodies and `templates/standard-boot.md` shrink |

### Data Ownership

None.

### Integration Points

None.

## Stack

| Concern | Decision |
|---------|----------|
| Language | Markdown, JavaScript tests |
| Runtime | Node.js |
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
- The 11 skill bodies under `ravintio-north-star/skills/`.
- `ravintio-north-star/templates/standard-boot.md` and the local `CLAUDE.md` copy.
- The four tests that pin cut text, and one new cap test.
- The local `.claude/skills` copies.

### Out of Scope
- Reference files, standards, and templates other than the boot template.
- Backlogs 0000055 and 0000056.

### Deferred
- Nothing deferred.

## Non-Functional Requirements

| NFR | Target | Measurement |
|-----|--------|-------------|
| Body size | 11 bodies at most 62,100 characters, down from 69,711 | the cap test |
| Boot size | `standard-boot.md` at most 4,100 characters, down from 4,826 | the cap test |

## Constraints and Assumptions

### Constraints
- No rule changes meaning. Every rule id stays in its body.

### Assumptions
- A script or hook that does a step needs no prose that repeats what it does.

## Scenario Paths

**Happy path:** The bodies and the boot template shrink under the caps, every rule id stays, and the suite passes.

> As above.

**First-run path:** A fresh setup copies the trimmed boot template to `CLAUDE.md` and the trimmed skills to `.claude/skills`.

> As above.

**Error / sad path:** If a test pins cut text, the test drops that assertion and keeps any check of a rule that remains.

> As above.

**Cross-session continuity:** The skills load from `.claude/skills`, so the copies change with the pack in the same unit.

> As above.

## Acceptance Criteria

- [ ] The 11 bodies hold at most 62,100 characters, and `standard-boot.md` at most 4,100.
- [ ] Every rule id in the bodies before the trim is still in its body.
- [ ] No test pins cut text, the full suite passes, and the `.claude/skills` copies match the pack.
