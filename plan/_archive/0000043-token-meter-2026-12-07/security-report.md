# Security Report - token-meter

**Skill:** [validate-and-accept](../skills/ravintio-validate-and-accept/SKILL.md)
**Feature:** 0000043-token-meter
**Version:** 0.2.0

> It is advisory - the review makes no code changes. All findings require human review before action.

## Summary

**Overall Risk Assessment:** low
**Components Reviewed:** ravintio-north-star (`scripts/token-meter.mjs`)
**Review Scope:** code review, dependency audit, threat model

## Findings

| ID | Severity | Category | Component | Description | Recommendation | Status |
|----|----------|----------|-----------|-------------|----------------|--------|
| S-001 | informational | data-exposure | ravintio-north-star | Transcripts hold prompts and file text. `scripts/token-meter.mjs` reads only `type`, `timestamp`, `message.id`, and `message.usage`, and prints numbers only. The fixture marker never appears in the output | None | mitigated |
| S-002 | low | data-exposure | ravintio-north-star | The refusal line in `refuse()` prints the path the caller gave, which can hold the home folder name | Accept. The path comes from the local caller and goes to the local terminal | accepted |
| S-003 | informational | injection | ravintio-north-star | `field()` builds a regex from a label. The labels are three fixed strings in the script, never input | None | false-positive |
| S-004 | informational | config | ravintio-north-star | The script reads paths from its own arguments with no network, no write, and no shell call. Path traversal grants nothing the local caller lacks | None | false-positive |

## Dependency Audit

| Package | Current Version | Known CVEs | Severity | Action Required |
|---------|----------------|------------|----------|----------------|
| Node built-ins only (`node:fs`, `node:os`, `node:path`) | runtime | none | low | none |

## Threat Model

| Threat | Attack Vector | Affected Component | Likelihood | Impact | Existing Mitigation | Gap |
|--------|--------------|-------------------|------------|--------|--------------------|----|
| Transcript text leaks into a PR or log | A later change prints entry content | ravintio-north-star | low | medium | Counts-only output and a test that checks for the marker | none |
| A large or hostile transcript stops the script | A huge file or deep JSON | ravintio-north-star | low | low | Local files only. A bad line is skipped | none |

## Risk register cross-check

- R-001 (format change): open. The response count shows a break.
- R-002 (double count): mitigated by the `message.id` set.
- R-003 (text leak): mitigated, see S-001.
- R-004 (second session): open. The doc page warns about it.

## Recommendations

1. None before production.
