---
title: "Feature Brief - p1-manifest-phase"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - p1-manifest-phase

**Feature ID:** 0000068-p1-manifest-phase

> The agent drafted this brief from roadmap row 14 and the human's bug report.

## Business Goal

A run that follows the plan skill cannot finish ship when P1 writes a component manifest more than 60 s before P2 opens. Check 10 reads that commit as the first P2 artifact, and the archive gate refuses the log.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| p1-manifest-phase | As the agent, I archive a run whose P1 wrote a component manifest, so that ship ends without a false finding | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | `scripts/build-log-check.mjs` check 10 |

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
- The P2 path list in check 10.

### Out of Scope
- Moving the manifest writes to P2.

### Deferred
- Nothing deferred.

## Non-Functional Requirements

| NFR | Target | Measurement |
|-----|--------|-------------|
| Guard strength | Early P2 code still fails check 10 | the existing `src/app.js` test |

## Constraints and Assumptions

### Constraints
- The check keeps its 60 s grace.

### Assumptions
- P2 always commits code or tests outside the carved-out paths.

## Scenario Paths

**Happy path:** P1 commits the manifest, P2 opens later, and check 10 finds nothing.

> As above.

**First-run path:** A greenfield run writes its first manifest in P1 and archives at ship.

> As above.

**Error / sad path:** P2 code lands before the P2 `Start`. Check 10 still reports it.

> As above.

**Cross-session continuity:** The check reads git history only.

> As above.

## Acceptance Criteria

- [ ] A P1 manifest commit 90 s before the P2 `Start` gives no P2 finding.
- [ ] Early P2 code still gives the finding.
- [ ] The full suite passes.
