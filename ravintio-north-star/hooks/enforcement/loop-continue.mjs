#!/usr/bin/env node
/**
 * Stop hook: loop continue (feature 0000071, REQ-001).
 *
 * Blocks the end of a turn while plan/north-star.md is active and the
 * roadmap holds a planned or active row. The block sends the agent back
 * to work on that row in the same turn.
 *
 * A reply whose first non-empty line holds Blocked: or Question: lets the
 * stop through. So does stop_hook_active, plan/current/pause.md, and
 * plan/current/park.md. Every path exits 0.
 *
 * Receives: JSON on stdin (Claude Code Stop payload).
 * Outputs: JSON { decision: "block", reason } on stdout when it blocks.
 */

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { readStdin } from "./read-stdin.mjs";

const OPEN_STATUSES = ["planned", "active"];

// Returns the status value from the front matter, or null.
function northStarStatus(text) {
  const front = /^---\n([\s\S]*?)\n---/.exec(text);
  if (!front) return null;
  const line = /^status:\s*"?([^"\n]*?)"?\s*$/m.exec(front[1]);
  return line ? line[1].trim() : null;
}

// Returns the first roadmap row with an open status, or null.
function firstOpenRow(text) {
  for (const line of text.split("\n")) {
    if (!line.trim().startsWith("|")) continue;
    const cells = line.split("|").slice(1, -1).map((c) => c.trim());
    const status = cells[4] ?? "";
    if (OPEN_STATUSES.includes(status)) return { id: cells[1], status };
  }
  return null;
}

function textOf(content) {
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return "";
  return content
    .filter((b) => b && b.type === "text" && typeof b.text === "string")
    .map((b) => b.text)
    .join("\n");
}

// Returns the text of the last assistant message in the transcript, or "".
function transcriptReply(path) {
  if (typeof path !== "string" || !existsSync(path)) return "";
  const lines = readFileSync(path, "utf-8").split("\n");
  for (let i = lines.length - 1; i >= 0; i--) {
    let entry;
    try {
      entry = JSON.parse(lines[i]);
    } catch {
      continue;
    }
    const message = entry?.message ?? entry;
    if ((message?.role ?? entry?.type) !== "assistant") continue;
    const text = textOf(message?.content);
    if (text.trim()) return text;
  }
  return "";
}

try {
  const input = JSON.parse(await readStdin());
  const cwd = input?.cwd ?? process.cwd();

  if (input?.stop_hook_active === true) process.exit(0);
  if (existsSync(join(cwd, "plan/current/pause.md"))) process.exit(0);
  if (existsSync(join(cwd, "plan/current/park.md"))) process.exit(0);

  const northPath = join(cwd, "plan/north-star.md");
  if (!existsSync(northPath)) process.exit(0);
  if (northStarStatus(readFileSync(northPath, "utf-8")) !== "active") process.exit(0);

  const roadmapPath = join(cwd, "plan/roadmap.md");
  if (!existsSync(roadmapPath)) process.exit(0);
  const row = firstOpenRow(readFileSync(roadmapPath, "utf-8"));
  if (row === null) process.exit(0);

  const given = input?.last_assistant_message;
  const reply = typeof given === "string" && given.trim() ? given : transcriptReply(input?.transcript_path);
  const firstLine = reply.split("\n").find((l) => l.trim() !== "") ?? "";
  if (firstLine.includes("Blocked:") || firstLine.includes("Question:")) process.exit(0);

  const reason =
    `[RAVINTIO] Loop continue: plan/north-star.md is active and roadmap row ${row.id} is ${row.status}. ` +
    "Go on with it in this turn. To stop, end with a Blocked: or Question: line.";
  process.stdout.write(JSON.stringify({ decision: "block", reason }));
  process.exit(0);
} catch {
  // Stop must never block a turn for a hook fault. Silent fallback.
  process.exit(0);
}
