#!/usr/bin/env node
// Drafts the P0 artifacts from a matching earlier run (0000077 REQ-002, ADR-0062).
//
// Usage: node p0-draft.mjs <feature-id> --from plan/_archive/<run>
//   Run from the repo root, after run-start.mjs. The script:
//   1. Reads discovery.md, design.md, and feature-brief.md from the archived run.
//   2. Swaps the old feature id and slug for the new ones.
//   3. Swaps the old version pair from the design line "Version: {a} to {b}" for the
//      current version in product.yml and its next minor.
//   4. Drops each line that opens with "Agent confirmed against", so the design needs a new stamp.
//   5. Writes each draft to plan/current/ and keeps a file that exists.
//   6. Prints up to 20 "Review:" lines, one per draft line that names another feature id.
//
// The script never runs a git write. A refusal exits 2 with one stderr line and writes no file.

import { readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { basename, join } from 'node:path';

const FILES = ['discovery.md', 'design.md', 'feature-brief.md'];
const REVIEW_CAP = 20;

function refuse(message) {
  process.stderr.write(`p0-draft: ${message}\n`);
  process.exit(2);
}

const args = process.argv.slice(2);
const fromAt = args.indexOf('--from');
const from = fromAt >= 0 ? args[fromAt + 1] : undefined;
const fid = args.find((a, i) => !a.startsWith('--') && i !== fromAt + 1);
if (!fid || !/^\d{7}-[a-z0-9]+(-[a-z0-9]+)*$/.test(fid ?? '')) refuse(`malformed or missing feature id. Usage: p0-draft.mjs <feature-id> --from plan/_archive/<run>`);
if (!from) refuse('no --from archive');
if (!existsSync(from) || !statSync(from).isDirectory()) refuse(`no archive at ${from}`);
if (!existsSync('plan/current')) refuse('no plan/current/. Run run-start.mjs first');

const match = basename(from).match(/^(\d{7}-.+)-\d{4}-\d{2}-\d{2}$/);
if (!match) refuse(`${from} is not an archive folder name`);
const oldId = match[1];
const sources = FILES.filter((f) => existsSync(join(from, f)));
if (!sources.length) refuse(`${from} holds no P0 artifact`);

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const exact = (s) => new RegExp(`(?<![\\w.])${escape(s)}(?![\\w])`, 'g');

let versions = null;
const oldDesign = existsSync(join(from, 'design.md')) ? readFileSync(join(from, 'design.md'), 'utf8') : '';
const pair = oldDesign.match(/Version: (\d+\.\d+\.\d+) to (\d+\.\d+\.\d+)/);
const cur = (existsSync('product.yml') ? readFileSync('product.yml', 'utf8') : '').match(/^version:\s*["']?(\d+)\.(\d+)(?:\.(\d+))?["']?\s*$/m);
if (pair && cur) {
  versions = { oldFrom: pair[1], oldTo: pair[2], from: `${cur[1]}.${cur[2]}.${cur[3] ?? 0}`, to: `${cur[1]}.${Number(cur[2]) + 1}.0` };
}

function rewrite(text) {
  const marks = ['\u0000A', '\u0000B', '\u0000C', '\u0000D'];
  let out = text.replace(exact(oldId), marks[0]).replace(exact(oldId.slice(8)), marks[1]);
  if (versions) out = out.replace(exact(versions.oldTo), marks[2]).replace(exact(versions.oldFrom), marks[3]);
  out = out.split(marks[0]).join(fid).split(marks[1]).join(fid.slice(8));
  if (versions) out = out.split(marks[2]).join(versions.to).split(marks[3]).join(versions.from);
  return out.split('\n').filter((l) => !l.startsWith('Agent confirmed against')).join('\n');
}

const reviews = [];
for (const f of sources) {
  const target = join('plan/current', f);
  if (existsSync(target)) {
    console.log(`kept ${target}`);
    continue;
  }
  const text = rewrite(readFileSync(join(from, f), 'utf8'));
  writeFileSync(target, text);
  console.log(`wrote ${target}`);
  text.split('\n').forEach((line, i) => {
    const ids = line.match(/(?<!\d)\d{7}(?!\d)/g) ?? [];
    if (ids.some((id) => id !== fid.slice(0, 7))) reviews.push(`Review: ${target}:${i + 1}: ${line.trim().slice(0, 120)}`);
  });
}
if (!versions) console.log('Versions: not swapped. Set the version line by hand');
for (const r of reviews.slice(0, REVIEW_CAP)) console.log(r);
if (reviews.length > REVIEW_CAP) console.log(`Review: ${reviews.length - REVIEW_CAP} more line(s)`);
console.log('Next: edit what differs, then stamp the design confirmation.');
