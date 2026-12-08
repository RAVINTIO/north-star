---
title: "ADR 0055: Detach HEAD before the merge"
summary: "North-star Step 5 detaches HEAD before the merge, so gh prints no pulled file list. A read rule waits in backlog 0000070."
status: "proposed"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0055 - Detach HEAD before the merge

**Skill:** plan
**Feature:** 0000064-bash-output
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-08

## Context

Backlog 0000056 asked for shorter Bash output. The agent ranked the 294 Bash results of this session by size:

- The agent's own file reads made 57%.
- The merge command made 12.2%, with a mean of 2,465 characters.
- Each pack script printed under 400 characters on average.

With `--delete-branch` on the PR branch, gh checks out `main` and pulls it. The pull prints every changed file. Step 5 then cuts the next branch from `origin/main`, so the local pull serves no step. The repo keeps `delete_branch_on_merge` off, so the API shape would leave the remote branch behind.

## Decision

1. Step 5 item 4 runs `git checkout -q --detach` before the merge command.
2. The merge keeps the `gh pr` shape with `--delete-branch`.
3. Backlog 0000070 holds a rule for the agent's own reads. Those reads are the largest source.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Use the API merge shape | Prints a short JSON reply | Leaves the remote branch in this repo | Each run would add a branch delete step |
| Add the read rule in this run | Cuts the largest source | The skill bodies and boot template sit at their caps | It needs its own cuts and design |
| Quieten the pack scripts | Pack code only | They print under 6% in all | The gain is small |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | `skills/ravintio-north-star/SKILL.md` Step 5 item 4 |

## Consequences

**Positive:**
- Each merge prints two short lines in place of about 50.

**Negative:**
- HEAD stays detached until Step 5 item 6 checks out the next branch.

**Risks:**
- A later gh release may change when it pulls. The merge output would show the change.

## Related ADRs

- ADR-0051 - related-to: the bare merge command in Step 5
- ADR-0048 - related-to: the roadmap row this ADR serves
