---
title: "Requirement: REQ-002 - draft-facts"
summary: "p0-draft.mjs fills the current facts and runs the prose check on its drafts."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-002 - draft-facts

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000080-p0-draft-facts
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I get P0 drafts with the current facts, so P0 needs no fix of a stale fact.

## Functional Requirements
- `p0-draft.mjs` swaps in the last archive path, its PR number, the current version, the prior feature, the open backlog, and the roadmap row number.
- It swaps the `Detection signal`, `Git pre-flight`, `Current version`, `Prior features`, and `Backlog` lines of `discovery.md`, the archive in the design's adoption line, and the brief's roadmap row.
- It runs `prose-check.mjs check --files` on its drafts and prints each breach as a `Review:` line.

## Acceptance Criteria
- [ ] AC-1: Facts
  - Given a newer archive than the like run, with a changelog PR link
  - When the agent runs `p0-draft.mjs`
  - Then the drafts name that archive, its PR, the current version, and the roadmap row
- [ ] AC-2: Backlog
  - Given no open backlog entry
  - When the agent runs `p0-draft.mjs`
  - Then the discovery backlog line reads `none open`
- [ ] AC-3: Prose
  - Given a like run line of 30 words
  - When the agent runs `p0-draft.mjs`
  - Then a `Review:` line names the sentence-length breach

## Dependencies
- REQ-001.
