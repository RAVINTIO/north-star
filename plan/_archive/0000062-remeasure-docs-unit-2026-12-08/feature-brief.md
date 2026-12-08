---
title: "Feature Brief - remeasure-docs-unit"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - remeasure-docs-unit

**Feature ID:** 0000062-remeasure-docs-unit

> The agent drafted this brief from roadmap row 15 and ADR-0048.

## Business Goal

A re-measure run changes no doc, but check 10 demands a unit that writes under `docs/`. Each re-measure then writes an ADR it does not need. The fix lets a plan name a living docs unit that writes `none`.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| remeasure-docs-unit | As the agent, I plan a re-measure with a living docs unit that writes none, so that the consistency check passes first time | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | `scripts/consistency-check.mjs` check 10, the plan skill, and `docs/token-meter.md` |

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
- Check 10 accepts a living docs unit that writes `none`.
- The plan skill and the re-measure rule name that form.

### Out of Scope
- Removing check 10.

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
- `docs-check.mjs ship` still catches a doc that a run must change.

## Scenario Paths

**Happy path:** A re-measure plan names `U1 (living docs)` with `none` in Writes. Check 10 passes.

> As above.

**First-run path:** A plan that changes docs names them in its living docs unit, as before.

> As above.

**Error / sad path:** A plan with no living docs unit still fails check 10.

> As above.

**Cross-session continuity:** The check reads the plan file only.

> As above.

## Acceptance Criteria

- [ ] A living docs unit that writes `none` passes check 10.
- [ ] A plan with no living docs unit still fails.
- [ ] The plan skill and `token-meter.md` name the form, and the full suite passes.
