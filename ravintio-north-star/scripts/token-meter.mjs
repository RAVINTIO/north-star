#!/usr/bin/env node
// Reports a run's input tokens per build-log phase (0000043 ADR-0036).
//
// Usage: node token-meter.mjs <build-log> [--transcripts <dir>] [--json]
//
// The script reads the Pipeline start and each phase Start and End from the build log.
// An End of "pending" reads as now. The run window runs from the Pipeline start to the
// latest End. It reads every *.jsonl file in the transcript folder and in each
// {session}/subagents/ folder. It counts each assistant response once by message id and
// skips responses outside the window. A response inside the window but outside every
// phase block counts under "between phases".
//
// The default folder is ~/.claude/projects/{slug}. The slug is the working directory
// with each "/" and "." replaced by "-".
// The output holds counts only and never holds message text.
// It refuses with exit 2, one stderr line, and empty stdout when it cannot read the
// build log or the folder, or when the log has no readable Pipeline start.

import { readFileSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

function refuse(message) {
  process.stderr.write(`token-meter: ${message}\n`);
  process.exit(2);
}

const args = process.argv.slice(2);
const json = args.includes('--json');
const flag = args.indexOf('--transcripts');
const log = args[0];
if (!log || log.startsWith('--')) refuse('usage: token-meter.mjs <build-log> [--transcripts <dir>] [--json]');
const folder = flag > 0 && args[flag + 1]
  ? args[flag + 1]
  : join(homedir(), '.claude', 'projects', process.cwd().replace(/[/.]/g, '-'));

let text;
try {
  text = readFileSync(log, 'utf8');
} catch (err) {
  refuse(`cannot read ${log}: ${err.code || err.message}`);
}

const pipeline = /\| Pipeline start \| `([^`]+)` \|/.exec(text);
const pipelineStart = pipeline ? Date.parse(pipeline[1]) : NaN;
if (Number.isNaN(pipelineStart)) refuse('the log has no readable Pipeline start');

const now = Date.now();
const phases = [];
for (const block of text.split(/^(?=### P\d+:)/m).filter((b) => /^### P\d+:/.test(b))) {
  const name = /^### (P\d+):/.exec(block)[1];
  const start = /\| Start \| `([^`]+)` \|/.exec(block);
  const end = /\| End \| `([^`]+)` \|/.exec(block);
  if (!start || !end) continue;
  const from = Date.parse(start[1]);
  const to = end[1] === 'pending' ? now : Date.parse(end[1]);
  if (Number.isNaN(from) || Number.isNaN(to)) continue;
  phases.push({ phase: name, from, to });
}
const windowEnd = Math.max(pipelineStart, ...phases.map((p) => p.to));

const files = [];
try {
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    if (entry.isFile() && entry.name.endsWith('.jsonl')) files.push(join(folder, entry.name));
    if (entry.isDirectory()) {
      const sub = join(folder, entry.name, 'subagents');
      let names = [];
      try {
        names = readdirSync(sub);
      } catch {
        // A session folder with no subagents folder has nothing to add.
      }
      for (const name of names) if (name.endsWith('.jsonl')) files.push(join(sub, name));
    }
  }
} catch (err) {
  refuse(`cannot read ${folder}: ${err.code || err.message}`);
}

const zero = () => ({ uncached: 0, cacheRead: 0, cacheWrite: 0, total: 0, responses: 0 });
const rows = phases.map((p) => ({ phase: p.phase, ...zero() }));
const between = { phase: 'between phases', ...zero() };
const seen = new Set();

for (const file of files) {
  let content;
  try {
    content = readFileSync(file, 'utf8');
  } catch {
    continue;
  }
  for (const line of content.split('\n')) {
    let entry;
    try {
      entry = JSON.parse(line);
    } catch {
      continue;
    }
    const usage = entry?.type === 'assistant' ? entry.message?.usage : undefined;
    const id = entry?.message?.id;
    if (!usage || !id || seen.has(id)) continue;
    const at = Date.parse(entry.timestamp);
    if (Number.isNaN(at) || at < pipelineStart || at > windowEnd) continue;
    seen.add(id);
    const index = phases.findIndex((p) => at >= p.from && at < p.to);
    const row = index >= 0 ? rows[index] : between;
    row.uncached += usage.input_tokens || 0;
    row.cacheRead += usage.cache_read_input_tokens || 0;
    row.cacheWrite += usage.cache_creation_input_tokens || 0;
    row.responses += 1;
  }
}

if (between.responses > 0) rows.push(between);
const total = zero();
for (const row of rows) {
  row.total = row.uncached + row.cacheRead + row.cacheWrite;
  for (const key of Object.keys(total)) total[key] += row[key];
}

if (json) {
  process.stdout.write(`${JSON.stringify({ phases: rows, total })}\n`);
} else {
  const cells = (label, r) => `| ${label} | ${r.uncached} | ${r.cacheRead} | ${r.cacheWrite} | ${r.total} | ${r.responses} |`;
  const out = [
    '| Phase | Uncached | Cache read | Cache write | Total | Responses |',
    '|-------|----------|------------|-------------|-------|-----------|',
    ...rows.map((r) => cells(r.phase, r)),
    cells('Total', total),
  ];
  process.stdout.write(`${out.join('\n')}\n`);
}
