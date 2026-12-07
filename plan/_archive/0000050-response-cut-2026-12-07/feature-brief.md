---
title: "Feature Brief - response-cut"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - response-cut

**Feature ID:** 0000050-response-cut

> The agent drafted this brief from roadmap row 5, `plan/north-star.md`, and backlog 0000046.

## Business Goal

The re-measure run showed that the response count drives the input total. Each response re-reads the whole context. This feature joins steps that need no answer between them, so a small run spends fewer responses.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| response-cut | As the agent, I join steps that need no answer between them, so that a run spends fewer responses | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | Four rules join steps, and the baseline command prints TAP |

### Data Ownership

None. The feature owns no data.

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
- Rule `phase-load-skill`: load the phase skill in the same response as the open command.
- Rule `p3-commit-reports`: write the three reports in one response and commit each by path.
- Rule `ship-ci-wait` and north-star Step 5: wait for CI in the foreground.
- Rule `p0-start-baseline` and `baselineCommand`: print TAP, and record the failures with the script (backlog 0000046).
- One new test file.

### Out of Scope
- The commit cadence rules, hooks, and the ship step order.
- Backlog 0000052.

### Deferred
- Nothing deferred.

## Non-Functional Requirements

| NFR | Target | Measurement |
|-----|--------|-------------|
| Response count | About 10 fewer responses in a small run | Row 6 meter output |

## Constraints and Assumptions

### Constraints
- Each artifact still gets its own commit.

### Assumptions
- A Skill call can share a response with a Bash call.

## Scenario Paths

**Happy path:** The rules land, the suite passes, and row 6 reads fewer responses.

> As above.

**First-run path:** Not applicable. The rules change an existing pipeline.

> As above.

**Error / sad path:** If CI runs past the 10-minute tool limit, the agent runs the wait again.

> As above.

**Cross-session continuity:** The rules live in the pack files, so a new session reads them.

> As above.

## Acceptance Criteria

- [ ] The four rules name the joined steps, and the `.claude/` copies match.
- [ ] `baselineCommand` prints TAP, and `baseline-failures.mjs record` reads its output with exit 0.
- [ ] A new test pins each rule, and the full suite passes.
