---
title: "Requirement: REQ-001 - token-meter"
summary: "A pack script that reports a run's input tokens per build-log phase."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - token-meter

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000043-token-meter
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I run one script on a build log, so that I get a run's input tokens per phase.

## Functional Requirements
- `node ravintio-north-star/scripts/token-meter.mjs {build-log}` prints one row per phase and a total row.
- Each row shows uncached, cache-read, cache-write, and total input tokens, and the response count.
- The script reads every `*.jsonl` file in the transcript folder and in each `{session}/subagents/` folder.
- The default folder is `~/.claude/projects/{slug}`, and `--transcripts {dir}` overrides it.
- The script counts each `message.id` once and skips responses outside the run window.
- A response inside the window but outside every phase block counts under `between phases`.
- `--json` prints the same numbers as JSON.
- The output never holds message text.
- The script exits 2 with one stderr line if it cannot read the build log or the folder.

## Acceptance Criteria
- [ ] AC-1: Phase split
  - Given a build log with P0 and P1 blocks and a transcript with responses in each
  - When the agent runs the script
  - Then each phase row shows the sums of its own responses
  - And the total row shows the sum of all phases
- [ ] AC-2: Subagents and duplicates
  - Given a main transcript and a subagent transcript, with one `message.id` written twice
  - When the agent runs the script
  - Then the totals include the subagent responses and count the repeated id once
  - And the totals skip a response dated before the Pipeline start
- [ ] AC-3: Empty and unreadable input
  - Given an empty transcript folder
  - When the agent runs the script
  - Then every row reads 0
  - But a missing build log gives exit 2 and one stderr line

## Dependencies
- The Claude Code transcript format, as recorded in `plan/current/discovery.md`.
