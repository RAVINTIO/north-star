---
title: "Requirement: REQ-002 - pr-request"
summary: "The PR mode writes the PR request JSON from the archive and runs both checks."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-002 - pr-request

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000079-ship-draft
**Source:** US-002
**Priority:** must-have

## User Story

As the agent, I write the PR request with one command, so the checks and the body need no hand steps.

## Functional Requirements
- `ship-draft.mjs {feature-id} --pr {file} --title {text}` reads the archived run and its changelog.
- The body holds the summary, the reason, the validation results, the acceptance evidence, and the governance section.
- The title reads `{first 7 digits}: {text}`. The head is the current branch, and the base is `main`.
- It runs `check-attribution.mjs` on the body and scans for credential patterns. On a match, it exits 1, names the check, and writes no file.

## Acceptance Criteria
- [ ] AC-1: Request file
  - Given an archived run with a changelog
  - When the agent runs the PR mode
  - Then the file holds the title, head, base, and body with every section
- [ ] AC-2: Attribution refusal
  - Given a changelog line with an AI attribution
  - When the agent runs the PR mode
  - Then it exits 1, names the attribution check, and writes no file
- [ ] AC-3: Credential refusal
  - Given a changelog line with a `ghp_` token pattern
  - When the agent runs the PR mode
  - Then it exits 1, names the credential scan, and never prints the value

## Dependencies
- `check-attribution.mjs`.
