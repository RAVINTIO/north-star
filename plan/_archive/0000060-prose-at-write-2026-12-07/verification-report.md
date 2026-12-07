# Verification Report - 0000060-prose-at-write

## Setup

- The agent ran `build-log-phase.mjs` on a scratch log outside the repo with `--log`.
- It ran the installed hook copy on a temp project with a 1,003-line Markdown file, both direct and through `guard-run.mjs`.
- The agent removed each temp folder after its check.

## Criteria

| Criterion | Method | Outcome | Observation |
|-----------|--------|---------|-------------|
| REQ-001 AC-1 A breach | `line` with a 26-word sentence | verified | Exit 2, stderr `sentence-length: 26 words`, log hash unchanged |
| REQ-001 AC-2 A clean line | `line "Track: light."` | verified | Exit 0, line written |
| REQ-002 AC-1 A breach | Hook on `docs/x.md` with one 30-word sentence | verified | Context named `docs/x.md:1003 sentence-length: 30 words` |
| REQ-002 AC-2 Silence | 7 hook tests, including a symlink out of `cwd` | verified | Exit 0 and no output on each silent case |
| REQ-002 AC-3 Wiring and suite | Two setup runs, clean-clone suite | verified | PostToolUse held `clock-context.mjs` and `Write|Edit` with `prose-on-write.mjs` after each run. Suite green |
| NFR-001 Hook time | Timed run on 1,003 lines | verified | 91 ms |
| NFR-002 Never blocks | Hook tests | verified | Exit 0 on every case |
