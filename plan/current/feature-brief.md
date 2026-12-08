---
title: "Feature Brief - inline-docs-pass"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - inline-docs-pass

**Feature ID:** 0000063-inline-docs-pass

> The agent drafted this brief from roadmap row 16 and ADR-0048.

## Business Goal

Each P3 dispatches a fresh-context subagent for the docs edit pass. A pass over one ADR and an index row costs about 40,000 tokens. A small diff can run the pass inline instead.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| inline-docs-pass | As the agent, I run a small docs edit pass inline, so that a small diff spends no subagent tokens | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | `skills/ravintio-validate-and-accept/SKILL.md` docs edit pass |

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
- The docs edit pass rule picks inline or subagent by the added line count.

### Out of Scope
- Dropping the pass.

### Deferred
- Nothing deferred.

## Non-Functional Requirements

| NFR | Target | Measurement |
|-----|--------|-------------|
| Skill body size | At most 62,100 characters in all | `tests/body-trim.test.mjs` |

## Constraints and Assumptions

### Constraints
- The skill bodies stay under the size cap.

### Assumptions
- An inline pass suffices for fewer than 30 added lines.

## Scenario Paths

**Happy path:** The changed docs add 12 lines. The agent runs the pass inline.

> As above.

**First-run path:** A run that adds a large doc dispatches the subagent, as before.

> As above.

**Error / sad path:** An inline pass fails `prose-check.mjs` 3 times. The agent escalates, as before.

> As above.

**Cross-session continuity:** The count reads git only.

> As above.

## Acceptance Criteria

- [ ] The rule runs a pass inline below 30 added lines.
- [ ] A larger pass keeps the subagent.
- [ ] The skill bodies stay under the cap, and the full suite passes.
