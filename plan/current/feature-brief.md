---
title: "Feature Brief - read-ranges"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - read-ranges

**Feature ID:** 0000073-read-ranges

> The agent drafted this brief from roadmap row 23 and `plan/north-star.md`.

## Business Goal

The north star asks the agent to read file ranges in place of whole files (backlog 0000070). Whole-file reads made 32.3% of the agent's Bash output.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| read-ranges | As the agent, I read a line range in place of a whole file, so that each response re-reads less context | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | `templates/standard-boot.md` gains the rule |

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
- A `Read ranges` rule in `ravintio-north-star/templates/standard-boot.md` and `CLAUDE.md`.
- Two cuts in both files, so the boot template stays under its cap.
- One test for the rule.

### Out of Scope
- A hook that blocks a whole-file read.
- Backlog 0000075.

### Deferred
- Nothing deferred.

## Non-Functional Requirements

| NFR | Target | Measurement |
|-----|--------|-------------|
| Boot size | At most 4,100 characters | `tests/body-trim.test.mjs` |

## Constraints and Assumptions

### Constraints
- The boot cap from ADR-0046.

### Assumptions
- The agent follows a boot rule without a hook.

## Scenario Paths

**Happy path:** The agent needs one section of a file. It finds the line with `grep -n` and reads a range around it.

**First-run path:** Setup copies the boot template to `CLAUDE.md`, so a new project gets the rule.

**Error / sad path:** If the agent still reads whole files, row 24 shows no fall in Bash output. The agent then files a backlog entry for a hook.

**Cross-session continuity:** `CLAUDE.md` loads in every session, so the rule holds after `/clear`.

## Acceptance Criteria

- [ ] The boot template and `CLAUDE.md` hold a `Read ranges` rule that names `grep -n` and a copy through `sed`.
- [ ] The boot template stays under its 4,100-character cap.
- [ ] The full suite passes.
