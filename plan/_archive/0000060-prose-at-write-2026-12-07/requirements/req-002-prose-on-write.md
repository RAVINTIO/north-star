---
title: "Requirement: REQ-002 - prose-on-write"
summary: "An advisory PostToolUse hook reports prose breaches after a Write or Edit."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-002 - prose-on-write

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000060-prose-at-write
**Source:** US-002
**Priority:** must-have

## User Story

As the agent, I see the prose breaches of a Markdown file right after I write it, so that I fix them first.

## Functional Requirements
- `hooks/enforcement/prose-on-write.mjs` reads `tool_input.file_path` from the PostToolUse input.
- It acts only on a Markdown file inside `cwd` and in the prose scope of `prose-check.mjs`.
- It prints each breach above the file's baseline as `additionalContext`, up to 10 lines. A clean file prints nothing.
- It exits 0 on every path.
- `setup.sh` wires it for `Write|Edit` under PostToolUse.

## Acceptance Criteria
- [ ] AC-1: A breach
  - Given a Markdown file under `docs/` with a sentence of 30 words
  - When the hook runs on a Write of that file
  - Then it prints the breach with its line number as context
- [ ] AC-2: Silence
  - Given a clean file, a file outside the scope, or a path outside `cwd`
  - When the hook runs
  - Then it prints nothing and exits 0
- [ ] AC-3: The wiring and the suite
  - Given `setup.sh`
  - When the agent reads its PostToolUse wiring and runs the full suite
  - Then the wiring names `prose-on-write.mjs` with the `Write|Edit` matcher
  - And the suite passes

## Dependencies
- `checkText` and `RULES` from `hooks/enforcement/prose-rules.mjs`.
