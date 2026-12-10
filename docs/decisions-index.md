# Decisions Index

> This doc lists each decision record in `docs/adr/`.

## All decision records

| ADR | Title | Status |
|-----|-------|--------|
| [ADR-0001](adr/0001-pack-name-and-folder.md) | Pack name and folder | accepted |
| [ADR-0002](adr/0002-one-workflow.md) | One workflow with the north star as entry point | accepted |
| [ADR-0003](adr/0003-north-star-skill.md) | A north-star skill owns the outer loop | accepted |
| [ADR-0004](adr/0004-self-confirmed-p0.md) | The agent confirms its own design | accepted |
| [ADR-0005](adr/0005-agent-decision-records.md) | ADRs name the decider | accepted |
| [ADR-0006](adr/0006-schema-hard-limits.md) | The agent decides additive schema changes | accepted |
| [ADR-0007](adr/0007-agent-squash-merge.md) | The agent squash-merges its own PR | accepted |
| [ADR-0008](adr/0008-session-branches.md) | Feature branches and host session branches | accepted |
| [ADR-0009](adr/0009-exception-stops.md) | Exception stops and the north-star conflict | accepted |
| [ADR-0010](adr/0010-loop-end.md) | Loop end and final report | accepted |
| [ADR-0011](adr/0011-host-pr-footer.md) | Host PR footer on cloud session branches | accepted |
| [ADR-0012](adr/0012-roadmap-context-clear.md) | One-feature roadmap for the context-clear wording | accepted |
| [ADR-0013](adr/0013-context-hygiene-actions.md) | Context hygiene names agent actions only | accepted |
| [ADR-0014](adr/0014-roadmap-review-backlog.md) | Four-feature roadmap for the review backlog | accepted |
| [ADR-0015](adr/0015-ship-step-order.md) | Ship sets the version first and writes post-PR records after the merge | accepted |
| [ADR-0016](adr/0016-deleted-branch-reset.md) | Reset the session branch after the cleanup run | accepted |
| [ADR-0017](adr/0017-check-automation.md) | Read TAP in the baseline script and check docs at the P2 close | accepted |
| [ADR-0018](adr/0018-pack-housekeeping.md) | Keep the local copy in step, name the PR create form, and ignore run files | accepted |
| [ADR-0019](adr/0019-roadmap-open-backlog.md) | Three-feature roadmap for the open backlog | accepted |
| [ADR-0020](adr/0020-run-metrics.md) | Close P4 at the merge time and name the unit in rework markers | accepted |
| [ADR-0021](adr/0021-branch-reset-script.md) | Run the branch reset from one tested script | accepted |
| [ADR-0022](adr/0022-review-skills.md) | Add a workflow review skill and a downloadable north star report | accepted |
| [ADR-0023](adr/0023-roadmap-review-backlog.md) | Four-feature roadmap for the review backlog | accepted |
| [ADR-0024](adr/0024-ci-pack-tests.md) | Run the pack suite in a CI job with a shell glob | accepted |
| [ADR-0025](adr/0025-post-squash-scripts.md) | Run the CI waits and post-squash records from pack scripts | accepted |
| [ADR-0026](adr/0026-host-command-docs.md) | Lead with the REST PR form and name the read route in merge-guard | accepted |
| [ADR-0027](adr/0027-log-fidelity.md) | Record wall clocks in seconds and refuse a same-second GREEN | accepted |
| [ADR-0028](adr/0028-roadmap-open-backlog.md) | Two-feature roadmap for backlog 0000033 and 0000034 | accepted |
| [ADR-0029](adr/0029-phase-block-script.md) | Write build-log blocks and the Summary from one pack script | accepted |
| [ADR-0030](adr/0030-park-rest-api.md) | Raise the park chore PR through the REST API | accepted |
| [ADR-0031](adr/0031-roadmap-review-0000037.md) | Three-feature roadmap for backlog 0000037 to 0000039 | accepted |
| [ADR-0032](adr/0032-archive-log-check.md) | Skip the history checks on a merged build log | accepted |
| [ADR-0033](adr/0033-run-scripts.md) | Start and archive each run from pack scripts | accepted |
| [ADR-0034](adr/0034-park-dry-run.md) | Park dry run | accepted |
| [ADR-0035](adr/0035-token-roadmap.md) | Three-feature roadmap to cut run input tokens | accepted |
| [ADR-0036](adr/0036-token-meter-count.md) | Count each response once and place it by build-log phase | accepted |
| [ADR-0037](adr/0037-baseline-record.md) | Meter the baseline run after the merge and keep it in `plan/token-baseline.md` | accepted |
| [ADR-0038](adr/0038-first-token-cut.md) | Move trigger-only phase skill text into reference files | accepted |
| [ADR-0039](adr/0039-remeasure-record.md) | Add each re-measure run beside the baseline in `plan/token-baseline.md` | accepted |
| [ADR-0040](adr/0040-response-cut-rows.md) | Add a response cut and a second re-measure to the roadmap | accepted |
| [ADR-0041](adr/0041-join-steps.md) | Join pipeline steps into fewer responses, and print the baseline as TAP | accepted |
| [ADR-0042](adr/0042-context-cut-rows.md) | Add a context cut and a third re-measure to the roadmap | accepted |
| [ADR-0043](adr/0043-context-cut-moves.md) | Move trigger-only and repeated text out of six skill bodies | accepted |
| [ADR-0044](adr/0044-mean-per-response.md) | Compare the mean tokens per response in each re-measure record | accepted |
| [ADR-0045](adr/0045-body-trim-rows.md) | Add a body trim and a fourth re-measure to the roadmap | accepted |
| [ADR-0046](adr/0046-body-trim-cuts.md) | Cut overexplanation from the skill bodies and the boot template | accepted |
| [ADR-0047](adr/0047-remeasure-clean-start.md) | Start each re-measure run after `/clear` | accepted |
| [ADR-0048](adr/0048-review-fix-rows.md) | Add seven review fixes and two re-measures to the roadmap | accepted |
| [ADR-0049](adr/0049-ack-session-id.md) | Write the session id to the ack in `run-start.mjs` | accepted |
| [ADR-0050](adr/0050-prose-at-write.md) | Check prose when a build-log line or a Markdown file is written | accepted |
| [ADR-0051](adr/0051-post-merge-traps.md) | Name the head SHA, a bare merge, and a working search route | accepted |
| [ADR-0052](adr/0052-p1-manifest-phase.md) | Leave the P1 manifest out of the P2 artifact paths | accepted |
| [ADR-0053](adr/0053-none-docs-unit.md) | Let a living docs unit write none | accepted |
| [ADR-0054](adr/0054-inline-docs-pass.md) | Run a small docs edit pass inline | accepted |
| [ADR-0055](adr/0055-detach-before-merge.md) | Detach HEAD before the merge | accepted |
| [ADR-0056](adr/0056-meter-until.md) | Meter the post-merge work with --until | accepted |
| [ADR-0057](adr/0057-loop-stop-and-range-rows.md) | Add the loop stop fix, read ranges, and two re-measures to the roadmap | accepted |
| [ADR-0058](adr/0058-loop-continue-hook.md) | Block the end of a turn while a roadmap row is open | accepted |
| [ADR-0059](adr/0059-read-ranges-rule.md) | Read a line range in place of a whole file | accepted |
| [ADR-0060](adr/0060-subagent-wait-and-p0-rows.md) | Add the subagent wait fix, a P0 cut, and a re-measure | accepted |
| [ADR-0061](adr/0061-subagent-wait-pass.md) | Let a stop through while a subagent runs | accepted |
| [ADR-0062](adr/0062-p0-facts-and-draft.md) | Print the P0 facts and draft P0 from a matching run | accepted |
| [ADR-0063](adr/0063-response-cut-and-context-rows.md) | Add the consumer test fix, response cuts, and context cut rows | accepted |
| [ADR-0064](adr/0064-source-repo-tests-and-archive-range.md) | Skip source-repo tests elsewhere and limit the archive log range | accepted |
| [ADR-0065](adr/0065-ship-draft.md) | Draft the P4 records and the PR request with ship-draft.mjs | accepted |
| [ADR-0066](adr/0066-run-facts.md) | One module reads the run facts for both drafts | accepted |
| [ADR-0067](adr/0067-error-cuts.md) | A confirm command, a GREEN wait, and a boot shell line | accepted |
| [ADR-0068](adr/0068-phase-drafts.md) | p0-draft.mjs drafts the P1 files and the P3 reports | accepted |
| [ADR-0069](adr/0069-phase-next.md) | build-log-phase.mjs next closes one phase and opens the next | accepted |
| [ADR-0070](adr/0070-meter-loop-tail.md) | The meter takes --until now, and the report meters the loop tail | accepted |
| [ADR-0071](adr/0071-subagent-live-check.md) | A run waits on a real background subagent, and a test keeps the real line shapes | accepted |
| [ADR-0072](adr/0072-light-run-section.md) | A light run reads one short section for P1 to P4 in place of the four phase skills | proposed |

## Status key

| Status | Meaning |
|--------|---------|
| proposed | The run that wrote it has not shipped yet |
| accepted | The decision stands |
| superseded | A later ADR replaces it |
