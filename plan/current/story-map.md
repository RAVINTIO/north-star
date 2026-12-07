---
title: "Story Map - 0000060-prose-at-write"
summary: "The backbone of activities and steps, with the requirement that covers each step."
---
# Story Map - 0000060-prose-at-write

> Each row is one step under an activity. The Requirement cell names a requirement or a gap.

## Backbone

| Activity | Step | Story | Requirement |
|----------|------|-------|-------------|
| Log a step | Run `build-log-phase.mjs line` | US-001 | REQ-001 |
| Log a step | See a breach before the write | US-001 | REQ-001 |
| Write a record | Write or edit a Markdown file with a tool | US-002 | REQ-002 |
| Write a record | See its breaches as context | US-002 | REQ-002 |
| Write a record | Write a file with a Bash heredoc | none | gap: out of scope (the commit hook covers it) |
| Commit | Keep the commit subject under 72 characters | none | gap: out of scope (the commit-msg hook is the earliest point) |

## Gaps

- Bash heredoc writes: no hook sees the file path. The commit hook still checks the file.
- Commit subject: the commit-msg hook checks it when the subject exists.
