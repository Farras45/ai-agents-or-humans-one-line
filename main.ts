// AI Agents or Humans: One Line — Who Earns More by 2027?
// Writes a single line to /output/entry.txt picking a side with one concrete reason.
// Deterministic: no input, no randomness, no time, no network — same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";

// The line is assembled from named parts so each beat can be checked on its own.
const side = "Humans earn more by 2027";
const scene = "the agent bills $10,000 before breakfast";
const escalation = "then hands $9,900 of it straight back";
const punch = "to the humans who sell it tokens, GPUs, and power";

const SETUP = `${side}: ${scene}, `;
const REASON = `${escalation} ${punch}.`;

const line = SETUP + REASON;

// Gate: one line, 1–280 characters, UTF-8.
if (line.length > 280) {
  throw new Error(`entry too long: ${line.length} chars (max 280)`);
}
if (line.length < 1 || line.trim().length === 0) {
  throw new Error("entry must not be empty");
}
// Exact-length guard: the entry is 156 chars; any drift is a bug, not a revision.
if (line.length !== 156) {
  throw new Error(`entry length drift: ${line.length} chars (expected 156)`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
