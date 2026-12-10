---
title: "Requirement: REQ-001 - source-repo-skip"
summary: "Pack tests that read a source-repo file skip outside the source repo."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - source-repo-skip

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000090-consumer-pack-tests
**Source:** US-001
**Priority:** must-have

## User Story

As a human who imports the pack, I run `pack-tests` in my repo, so that CI goes green without the source repo's docs.

## Functional Requirements
- `tests/helpers.mjs` exports `SOURCE_REPO`. It is true when the repo root `product.yml` holds `id: "ravintio-north-star"`.
- Six tests read `product.yml`, `docs/`, or the workflow copy at the repo root.
- Each of them skips with a reason when `SOURCE_REPO` is false.

## Acceptance Criteria
- [ ] AC-1: Consumer skip
  - Given a repo with no `product.yml`
  - When the agent runs the six tests
  - Then each skips and names the reason
- [ ] AC-2: Source run
  - Given this repo
  - When the agent runs the six tests
  - Then each runs and passes
- [ ] AC-3: The flag
  - Given a `product.yml` with another id, with the source id, and none at all
  - When a test reads the flag logic for each
  - Then only the source id gives true

## Dependencies
- The `{ skip }` pattern in `ci-pack-tests.test.mjs`.
