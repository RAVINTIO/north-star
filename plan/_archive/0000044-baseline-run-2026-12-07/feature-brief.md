---
title: "Feature Brief - baseline-run"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - baseline-run

**Feature ID:** 0000044-baseline-run

> The agent drafted this brief from roadmap row 2 and `plan/north-star.md`.

## Business Goal

The north star needs a baseline: the input tokens of a very small run. This run makes a one-line text change through P0 to P4. The meter then counts the run, and the count becomes the number each later cut must beat.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| baseline-run | As the agent, I run a one-line text change through the pipeline and meter it, so that later cuts have a number to beat | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | `docs/token-meter.md` gains one line |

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
- One line in `ravintio-north-star/docs/token-meter.md`.
- `plan/token-baseline.md`, written after the merge (ADR-0037).

### Out of Scope
- Any token cut (row 3).
- Backlog 0000046.

### Deferred
- Nothing deferred.

## Non-Functional Requirements

| NFR | Target | Measurement |
|-----|--------|-------------|
| Run size | One changed line outside `plan/` and `docs/adr/` | `git diff --stat origin/main` |

## Constraints and Assumptions

### Constraints
- One session in the project folder during the run, so the meter counts this run only.

### Assumptions
- The transcript format matches the one the meter reads.

## Scenario Paths

**Happy path:** The doc gains its line, CI passes, the PR merges, and the meter output lands in `plan/token-baseline.md`.

> As above.

**First-run path:** No baseline file exists. The agent creates it.

> As above.

**Error / sad path:** If the meter reports 0 responses for a phase that ran, the transcript format changed. The agent records the failure rather than a number.

> As above.

**Cross-session continuity:** The archived build log keeps the phase times, so the meter can run again after a reset.

> As above.

## Acceptance Criteria

- [ ] `ravintio-north-star/docs/token-meter.md` holds the new line, and the prose check passes.
- [ ] The full suite passes.
- [ ] After the merge, `plan/token-baseline.md` holds the meter table for the whole run with a non-zero response count in each phase.
