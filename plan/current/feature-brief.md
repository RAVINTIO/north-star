---
title: "Feature Brief - context-cut"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - context-cut

**Feature ID:** 0000053-context-cut

> The agent drafted this brief from roadmap row 7, backlog 0000052, and `plan/north-star.md`.

## Business Goal

The north star asks the agent to lower the context that each response re-reads. Six pack skill bodies hold about 16,800 tokens, and every response re-reads them. This row moves trigger-only text out of them and removes repeats.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| context-cut | As the agent, I load shorter skill bodies, so that each response re-reads less text | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | Six skill bodies shrink, and new reference files hold the moved text |

### Data Ownership

None.

### Integration Points

None.

## Stack

| Concern | Decision |
|---------|----------|
| Language | Markdown |
| Testing | node:test (existing suite) |
| CI | GitHub Actions |
| Build target | local |

## Scope Boundaries

### In Scope
- The six skill bodies, their new reference files, and the tests that read a moved rule.
- One cap test for the six bodies.

### Out of Scope
- The skill listing and the harness context.
- The ack fix (backlog 0000055) and Bash output size (backlog 0000056).

### Deferred
- Nothing deferred.

## Non-Functional Requirements

| NFR | Target | Measurement |
|-----|--------|-------------|
| Body size | At most 53,296 characters across the six bodies | `wc -c` on each `SKILL.md` |

## Constraints and Assumptions

### Constraints
- No rule changes meaning.

### Assumptions
- A trigger-only section can wait for its trigger.

## Scenario Paths

**Happy path:** The bodies shrink under the cap, each moved section has a Pack Index row, and the suite passes.

> As above.

**First-run path:** Each skill without a `references/` folder gets one.

> As above.

**Error / sad path:** If a test reads a moved rule, the test reads the reference file instead.

> As above.

**Cross-session continuity:** The skills load from `.claude/skills`, so the copies change with the pack.

> As above.

## Acceptance Criteria

- [ ] The six bodies hold at most 53,296 characters in total.
- [ ] Each moved section sits verbatim in a reference file, with a Pack Index row.
- [ ] The full suite passes, and the `.claude/skills` copies match.
