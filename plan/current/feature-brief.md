---
title: "Feature Brief - pack-suite-on-main"
summary: "The business case, scope, and product requirements for the feature."
status: "approved"
version: "0.1.0"
---
# Feature Brief - pack-suite-on-main

**Feature ID:** 0000091-pack-suite-on-main

> The agent drafted this brief from roadmap row 29, the human's consumer report, and `plan/north-star.md`.

## Business Goal

The human's consumer repo ran `pack-tests` only when a PR changed the pack. Five failures stayed hidden for a day. A run on each push to `main` shows a new failure at once.

## Features

| Feature | User Stories | Priority | Wave |
|---------|-------------|----------|------|
| pack-suite-on-main | As a human who imports the pack, I see the pack suite run on each push to `main` | must-have | 1 |

## Target Architecture

### Components

| Component | Type | New or Existing | Responsibility |
|-----------|------|-----------------|---------------|
| ravintio-north-star | component-pack | existing | `hooks/ravintio.yml` runs `pack-tests` on a push |

### Data Ownership

| Data Store | Owner Component | Shared With |
|------------|----------------|-------------|
| none | none | the job reads the repo only |

### Integration Points

None.

## Stack

| Concern | Decision |
|---------|----------|
| Language | JavaScript (Node.js ES modules) |
| Runtime | Node.js |
| Framework | none |
| Frontend | none |
| Database | none |
| ORM | none |
| Testing | node:test |
| IaC | none |
| Cloud | none |
| Compute | none |
| CI | GitHub Actions |
| Build target | local |

## Scope Boundaries

### In Scope
- The `pack-tests` `if:` line in both workflow copies, and its test.
- One overview sentence.

### Out of Scope
- A report of a failed `main` run to the next feature's P0.

### Deferred
- Nothing deferred.

## Non-Functional Requirements

| NFR | Target | Measurement |
|-----|--------|-------------|
| Job time | under 2 minutes | the CI run duration |

## Constraints and Assumptions

### Constraints
- The job keeps `contents: read`.

### Assumptions
- The workflow's `push` trigger already covers `main` and `master`.

## Scenario Paths

**Happy path:** A squash lands on `main`, and `pack-tests` runs on that commit.

> As above.

**First-run path:** A consumer that copies the new workflow gains the push run at its next setup.

> As above.

**Error / sad path:** A failed push run shows a red mark on the `main` commit.

> As above.

**Cross-session continuity:** Not applicable. The job holds no state.

> As above.

## Acceptance Criteria

- [ ] The `pack-tests` job runs on an open or updated PR and on a push.
- [ ] The job still skips the PR close event and reads the repo only.
- [ ] The repo workflow matches the pack file, and the overview names the push run.
