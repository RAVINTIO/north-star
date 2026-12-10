---
title: "Requirement: REQ-002 - p0-draft"
summary: "p0-draft.mjs drafts the P0 artifacts from a matching earlier run."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-002 - p0-draft

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000077-p0-response-cut
**Source:** US-002
**Priority:** must-have

## User Story

As the agent, I draft P0 from a matching earlier run, so that I edit what differs and skip the archive reads.

## Functional Requirements
- `node ravintio-north-star/scripts/p0-draft.mjs {feature-id} --from plan/_archive/{name}` runs from the repo root.
- It reads `discovery.md`, `design.md`, and `feature-brief.md` from the archive.
- It swaps the old feature id for the new one, then the old slug for the new slug.
- It reads the old version pair from the archive design line `Version: {a} to {b}`. It swaps `{b}` for the next minor and `{a}` for the current version from `product.yml`.
- It drops every line that opens with `Agent confirmed against`, so the agent must stamp the design again.
- It writes each draft to `plan/current/`. It keeps a file that exists and names it.
- It prints one line per file, then up to 20 `Review:` lines. Each names a draft line that holds a 7-digit id other than the new one.
- It exits 2 with a `p0-draft:` message on a bad id, a missing archive, or a missing `plan/current/`.

## Acceptance Criteria
- [ ] AC-1: The drafts
  - Given an archive for `0000004-demo-run-2` at `0.4.0 to 0.5.0`, and a repo at `0.7.0`
  - When `p0-draft.mjs 0000009-demo-run-3 --from` that archive runs
  - Then the three drafts name `0000009-demo-run-3` and `0.7.0 to 0.8.0`, and none holds `Agent confirmed against`
- [ ] AC-2: Review and keep
  - Given a draft line that names `0000002` and an existing `plan/current/design.md`
  - When the script runs
  - Then it prints a `Review:` line for the `0000002` line and keeps the existing design
- [ ] AC-3: Refusals
  - Given a bad feature id, a missing archive, or no `plan/current/`
  - When the script runs
  - Then it exits 2 with a `p0-draft:` message and writes no file

## Dependencies
- `run-start.mjs` creates `plan/current/` before the draft runs.
