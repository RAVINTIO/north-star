---
title: "Feature Brief - token-meter"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - token-meter

**Feature ID:** 0000043-token-meter

> The agent drafted this brief from roadmap row 1 and `plan/north-star.md`.

## Business Goal

The north star asks for fewer input tokens per run, measured against a baseline after each change. No tool counts them today. A meter that reads the session transcripts gives every later change a before and after number.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| token-meter | As the agent, I run one script on a run's build log, so that I get the run's input tokens per phase and in total | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | Gains `scripts/token-meter.mjs` |

### Data Ownership

| Data Store | Owner Component | Shared With |
|------------|----------------|-------------|
| Claude Code transcripts | Claude Code | ravintio-north-star (read only) |

### Integration Points

| From | To | Method | Contract |
|------|-----|--------|----------|
| token-meter.mjs | transcript files | file read | JSONL `assistant` entries with `message.usage` |

## Stack

| Concern | Decision |
|---------|----------|
| Language | JavaScript |
| Runtime | Node |
| Framework | none |
| Frontend | none |
| Database | none |
| ORM | none |
| Testing | node:test |
| IaC | none |
| Cloud | none |
| Compute | local |
| CI | GitHub Actions |
| Build target | local |

## Scope Boundaries

### In Scope
- The meter script, its test, and its doc page.

### Out of Scope
- The baseline measurement and any token cut. Later roadmap rows own them.

### Deferred
- Nothing deferred.

## Non-Functional Requirements

| NFR | Target | Measurement |
|-----|--------|-------------|
| Latency | under 5 s for 10 MB of transcripts | wall clock on a laptop |
| Security | prints counts only, never message text | test asserts on the output |

## Constraints and Assumptions

### Constraints
- Node built-ins only.

### Assumptions
- The transcript format stays as seen on 2026-12-06.

## Scenario Paths

**Happy path:**

> The agent runs the script on a build log. It prints a table of input tokens per phase and a total.

**First-run path:**

> A run with no transcripts in its window prints zero rows and a zero total.

**Error / sad path:**

> A missing build log or transcript folder gives exit 2 and one stderr line.

**Cross-session continuity:**

> The script writes nothing, so an interruption leaves no state.

## Acceptance Criteria

- [ ] It sums uncached, cache-read, and cache-write input tokens apart, with a total.
- [ ] It places each response in a phase by the build-log Start and End times.
- [ ] It reads subagent transcripts as well as main sessions.
- [ ] It counts each `message.id` once and leaves out responses outside the run.
- [ ] It exits 2 with one stderr line when an input cannot be read.
