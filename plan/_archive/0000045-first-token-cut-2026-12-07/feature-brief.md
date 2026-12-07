---
title: "Feature Brief - first-token-cut"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - first-token-cut

**Feature ID:** 0000045-first-token-cut

> The agent drafted this brief from roadmap row 3, `plan/north-star.md`, and `plan/token-baseline.md`.

## Business Goal

The baseline run used 6,180,115 input tokens. Pack instruction text is the largest source the pack owns, at about 15%. This feature moves trigger-only sections out of the four phase skill bodies, so a light local run loads less text at each phase start.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| first-token-cut | As the agent, I load phase skills that hold only the rules a light local run needs, so that each response re-reads fewer tokens | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | Four phase skills gain `references/` files and lose the moved text |

### Data Ownership

None. The feature moves text and owns no data.

### Integration Points

None.

## Stack

| Concern | Decision |
|---------|----------|
| Language | Markdown |
| Runtime | node (existing tests) |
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
- Moving trigger-only sections of the plan, implement, validate-and-accept, and ship skill bodies into reference files.
- A Pack Index row in each body for each moved file.
- The matching `.claude/skills/` copies, and a test that guards the move.

### Out of Scope
- Changing what any rule says.
- The orchestrator, north-star, and subagent skills.
- Cutting the response count.

### Deferred
- The response count cut. It blocks nothing. A later roadmap row can take it after row 4 measures this cut.

## Non-Functional Requirements

| NFR | Target | Measurement |
|-----|--------|-------------|
| Body size | The four bodies shrink by at least 20% in characters | `wc -c` before and after |

## Constraints and Assumptions

### Constraints
- Every rule id keeps one home in the pack.

### Assumptions
- A light local run never meets the moved triggers.

## Scenario Paths

**Happy path:** Each phase loads a shorter body. A run that meets a trigger reads the named reference.

> As above.

**First-run path:** Setup copies the new reference files to `.claude/skills/`.

> As above.

**Error / sad path:** If a test pins a moved rule, the suite fails. The section then stays in the body.

> As above.

**Cross-session continuity:** No state. The change is text in files.

> As above.

## Acceptance Criteria

- [ ] The four bodies shrink by at least 20% in characters, and each moved section sits verbatim in a reference with a Pack Index row.
- [ ] Every rule id in the four skills exists once across the body and its references, and the `.claude/` copies match.
- [ ] The full suite passes.
