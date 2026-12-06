---
title: "ADR 0036: Token meter count"
summary: "The token meter counts each response once by message id and places it in a phase by its timestamp against the build-log times."
status: "proposed"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0036 - Token meter count

**Skill:** [plan](../../ravintio-north-star/skills/ravintio-plan/SKILL.md)
**Feature:** 0000043-token-meter
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-06

## Context

The north star measures each run's input tokens, cache reads and writes included. Claude Code writes one transcript per session and one per subagent. One API response can span several transcript entries that repeat the same usage. A run can also span more than one session.

## Decision

- The meter counts each `message.id` once.
- It reads every transcript in the project folder and its `subagents/` folders, and keeps the responses inside the run window.
- It places each response in the build-log phase whose Start and End hold its timestamp.
- It reports uncached, cache-read, and cache-write tokens apart, with their total. The glossary names the terms.
- It uses Node built-ins only, as the pack stack declares.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Sum every `assistant` entry | Simplest code | Counts one response two or more times | Gives wrong numbers |
| Take the session ids from the build log | Exact session set | The build log does not record session ids | Needs a new log field and misses subagents |
| Read the last usage of each session only | One number per session | Usage is per response, not cumulative | Gives wrong numbers |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | Gains `scripts/token-meter.mjs` |

## Consequences

**Positive:**
- Later features get a per-phase count with no manual step.

**Negative:**
- A second session in the same project inside the run window adds its tokens to the run.

**Risks:**
- A transcript format change makes the count read zero.

## Related ADRs

- ADR-0035 - depends-on: the roadmap that asks for the meter
