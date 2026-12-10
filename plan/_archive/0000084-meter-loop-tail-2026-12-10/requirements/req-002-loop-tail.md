---
title: "Requirement: REQ-002 - loop-tail"
summary: "The review report template holds a Loop tail section with the meter command."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-002 - loop-tail

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000084-meter-loop-tail
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I meter the loop end through its final merge, so the report shows its cost.

## Functional Requirements
- The review report template gains a `## Loop tail` section.
- It names `token-meter.mjs` on the last archived run's build log with `--until now`, run after the final merge.
- It takes the post-merge row as the loop tail, with its responses and tokens.
- The meter doc names `--until now`.

## Acceptance Criteria
- [ ] AC-1: Section
  - Given the review report template
  - When a test reads it
  - Then a `## Loop tail` section names `token-meter.mjs`, `--until now`, and the final merge
- [ ] AC-2: Row
  - Given the section
  - When a test reads it
  - Then it names the post-merge row

## Dependencies
- REQ-001.
