---
title: "Requirement: REQ-001 - phase-next"
summary: "build-log-phase.mjs next closes one phase and opens the next."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - phase-next

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000083-phase-next
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I close one phase and open the next in one command.

## Functional Requirements
- `build-log-phase.mjs next {n} --skills {s}` closes P{n} and opens P{n+1}, with one clock read.
- It takes `--agents`, `--mcp`, and `--batches` for the close, and `--tier` and `--notes` for the open.
- It checks both steps before it writes, so a refusal changes nothing.
- The phase-invocation rules name `next`.

## Acceptance Criteria
- [ ] AC-1: Next
  - Given an open P1 block
  - When the agent runs `next 1 --skills ravintio-implement --agents 2`
  - Then P1 closes with 2 agents and `Complete: P1`, and P2 opens at the same time
- [ ] AC-2: Refusal
  - Given no open P{n}, a phase of 4, or no `--skills`
  - When the agent runs `next`
  - Then it exits 2 and the log stays as it was
- [ ] AC-3: Rule
  - Given the phase-invocation reference
  - When a test reads it
  - Then the close rule names `build-log-phase.mjs next`

## Dependencies
- None.
