---
title: "Feature Brief - loop-continue"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - loop-continue

**Feature ID:** 0000071-loop-continue

> The agent drafted this brief from roadmap row 21, backlog 0000069, and `plan/north-star.md`.

## Business Goal

The north star asks the loop to stop ending a turn while a roadmap row remains. On 2026-12-07 the run sat idle for 31 minutes after a status reply. A Stop hook catches that stop and sends the agent on to the next row.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| loop-continue | As the human, I want the loop to go on after a status reply, so that no planned row sits idle | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | `hooks/enforcement/loop-continue.mjs` blocks an early stop |

### Data Ownership

| Data Store | Owner Component | Shared With |
|------------|----------------|-------------|
| none | none | the hook reads `plan/north-star.md` and `plan/roadmap.md` only |

### Integration Points

The Claude Code Stop hook payload gives `stop_hook_active`, `last_assistant_message`, `transcript_path`, and `cwd`.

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
- The hook and its tests.
- The Stop wiring in `setup.sh`, `setup.ps1`, the install list, and the local settings.
- One line in north-star Step 3, and the hook standard.

### Out of Scope
- A stop the human asks for in chat with no pause or park file.

### Deferred
- Nothing deferred.

## Non-Functional Requirements

| NFR | Target | Measurement |
|-----|--------|-------------|
| Hook time | under 1 s per stop | a timed test |

## Constraints and Assumptions

### Constraints
- The skill bodies stay under 62,100 characters.

### Assumptions
- Claude Code sets `stop_hook_active` on the stop after a block.

## Scenario Paths

**Happy path:** The agent writes a status reply mid-run. The hook blocks the stop, and the agent starts the next row.

> As above.

**First-run path:** A repo with no north star or no roadmap gets no block.

> As above.

**Error / sad path:** The payload or a file does not parse. The hook exits 0 and prints nothing.

> As above.

**Cross-session continuity:** A re-measure row needs `/clear`. The agent ends the turn with a `Question:` line, and the hook lets it through.

> As above.

## Acceptance Criteria

- [ ] An active north star with an open row blocks the stop and names the row.
- [ ] An achieved north star, no open row, or `stop_hook_active` gives no output.
- [ ] A `Blocked:` or `Question:` reply, a pause file, or a park file gives no output.
- [ ] Both setup scripts wire the hook, Step 3 names the rule, and the full suite passes.
