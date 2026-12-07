---
title: "Requirement: REQ-001 - step-five-text"
summary: "North-star Step 5 defines the PR head SHA and bans a pipe on the merge."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - step-five-text

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000061-post-merge-traps
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I pass the right SHA and a bare merge command after CI, so that no post-merge step fails.

## Functional Requirements
- Step 5 says that `{sha}` is the PR head commit from the create call, `head.sha`, and never the squash commit.
- Item 4 says the merge command carries no pipe and no redirect.

## Acceptance Criteria
- [ ] AC-1: The SHA
  - Given the north-star skill
  - When the agent reads Step 5
  - Then it defines `{sha}` as the PR head commit
  - And it names the squash commit as the wrong input
- [ ] AC-2: The bare merge
  - Given Step 5 item 4
  - When the agent reads it
  - Then it bans a pipe and a redirect

## Dependencies
- `ci-wait.mjs` and `post-squash.mjs`.
