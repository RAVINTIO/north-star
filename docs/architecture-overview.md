# Architecture Overview

> This doc describes the system as it is. Its manifest in `docs/manifest/` sets its scope.

## System Summary

This repo holds RAVINTIO North Star. The human writes a loose north star in `plan/north-star.md`. The pack's agents plan a roadmap, then design, build, validate, and merge each feature without a human gate.

## Components

| Component | Type | Purpose | Status |
|-----------|------|---------|--------|
| ravintio-north-star | component-pack | The pipeline pack: skills, hooks, scripts, templates, standards, setup, and tests | active |

## Communication Patterns

```mermaid
flowchart LR
    H[Human] -->|writes| NS[plan/north-star.md]
    NS --> L[north-star skill]
    L -->|writes| RM[plan/roadmap.md]
    L -->|one feature| O[orchestrator P0]
    O --> P[plan, implement, validate]
    P --> S[ship]
    S -->|REST: PR, checks, squash merge| GH[GitHub]
    S --> L
```

Setup copies the pack's skills and hooks into `.claude/`. Claude Code runs the hooks on each tool call. A run that edits the pack copies each edited file to `.claude/`, and P3 diffs the two trees. `merge-guard` allows only two exact squash-merge shapes. Ship raises each PR with the REST create form, which works on every host. The park script lists and raises its chore PR through `gh api` too. Its `--dry-run` flag makes the live list call, prints each push and the create call, and changes nothing. `gate-write` blocks code until `plan/current/design.md` holds a confirmation line. Each pipeline skill keeps trigger-only rules in `references/` files. Those files also hold the rules that `CLAUDE.md` repeats. The skill's Pack Index names each trigger. The rules join steps that need no output between them into one response, such as a phase skill load and its `open` command.

`build-log-phase.mjs line` and the `prose-on-write.mjs` hook run the prose rules before any commit.

The `loop-continue.mjs` Stop hook blocks a stop while a roadmap row is open, unless the reply is `Blocked:` or `Question:` or a subagent wait.

The files in `plan/` and `docs/` carry all run state. The agent commits every artifact at each context bookend and never asks the human to clear context. After a host compaction or a human `/clear`, resume detection continues from the files.

`run-start.mjs` sets the roadmap row to `active`, writes the sentinels, and opens the P0 block before the baseline runs. It also prints the P0 facts and any `p0-draft.mjs` command, which drafts P1 and P3 with `--phase`. `ship-draft.mjs` drafts the P4 records and the PR request. `run-facts.mjs` feeds both drafts current facts. `build-log-phase.mjs confirm` writes the design stamp. `run-archive.mjs` checks the log, writes the build report phase table from it, archives the run, and clears the sentinels. Before the squash, `ci-wait.mjs checks` waits for green CI. After the squash, `post-squash.mjs` writes the shipped row, the CI duration, the `Merged:` marker, and the changelog PR link. It also closes the P4 block at the PR's `closed_at` time with `build-log-close.mjs`. `build-log-phase.mjs` writes each log part with real clock reads. `build-log-check.mjs` skips its git history checks on a merged log, and reads only an archived run's own commits. `build-log-mark.mjs` refuses a GREEN in the same second as its RED. The north-star skill commits these records in one commit, so CI runs once per PR head.

CI runs the pack suite in the `pack-tests` job on every open or updated PR and every push. Tests of this repo's own files skip in a consumer repo, and one test runs the suite in one (ADR-0064). The CI cleanup job deletes the session branch when a PR closes. The north-star skill waits for that run to end with `ci-wait.mjs close`, then runs `branch-reset.mjs`. The script pushes with the lease if the branch exists, or with `-u` if CI deleted it.

On request, the `ravintio-workflow-review` skill checks archived runs against the pack rules and files one backlog entry per gap. At loop end, the north-star skill also writes a downloadable report from a template.

`baseline-failures.mjs` records and checks the baseline from node:test TAP output or the pack runner format. P2 runs the docs ship check before its full suite, and P4 runs it again.

## Data Ownership

| Data Store | Owner | Consumers |
|------------|-------|-----------|
| `plan/north-star.md` | the human | ravintio-north-star (reads, and sets `status`) |
| `plan/roadmap.md`, `plan/current/`, `plan/_archive/` | ravintio-north-star | the human (reads and edits the roadmap) |
| `plan/token-baseline.md` | ravintio-north-star | the human (reads the meter tables) |
| `docs/adr/` | ravintio-north-star | the human |

## External Dependencies

| Dependency | Type | Components That Use It |
|-----------|------|----------------------|
| GitHub REST API through `gh api` | API | ravintio-north-star |
| GitHub Actions (`.github/workflows/ravintio.yml`) | CI | ravintio-north-star |
| Node 22 built-ins, including `node:test` | runtime | ravintio-north-star |

## Key Architectural Decisions

- ADR-0001: the pack is RAVINTIO North Star in `ravintio-north-star/`.
- ADR-0002: one workflow, with the north star as the only human input.
- ADR-0003: a north-star skill owns the outer loop.
- ADR-0004: the agent confirms its own design.
- ADR-0005: every ADR names its decider.
- ADR-0006: the agent decides additive schema changes.
- ADR-0007: the agent squash-merges its own PR.
- ADR-0008: feature branches, and host session branches with a reset.
- ADR-0009: stops only for real risks or a north-star conflict.
- ADR-0010: the loop ends with a report.
- ADR-0011: CI allows the host PR footer on cloud session branches only.
- ADR-0046: skill bodies and the boot template hold rules and steps only. ADRs keep the reasons.
- ADR-0049 to ADR-0056: review fixes to the loop and its checks. `docs/decisions-index.md` lists each one.
