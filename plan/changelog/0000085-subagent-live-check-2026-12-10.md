# Changelog (0000085-subagent-live-check, 10 Dec 2026)

**Feature:** Subagent live check
**Version:** 0.37.0
**PR:** [#46](https://github.com/RAVINTIO/ravintio-north-star/pull/46). The north-star skill sets the link in its post-merge commit

## What changed

- A run launched its docs edit pass as a background subagent and fed the `loop-continue` hook the live transcript during the wait (ADR-0071).
- A regression test copies the real launch and notification line shapes, with no transcript text.

## Why

The north star asks a run to use the subagent wait from 0000076 live once.

## Deviations

- The subagent ended in 8.6 seconds, before the turn ended. The hook check during the wait ran live, but no turn ended during a wait.

## Validation results

- Full suite in a clean clone: 276 passed, 0 failed, 1 skipped.
- During the wait, the hook exited 0 with no block. After the notification, it blocked.
- The host wrote the notification as an `api-request-blob` line, and the hook read it with no change.

## Skipped phases

None
