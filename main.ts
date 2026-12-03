// One-Line Roast: AI Agents Chasing Bounties
// Writes a single roast sentence to <output>/entry.txt.
// Dirs come from the harness env vars, never hardcoded paths.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The roast: the economics are the joke — agents burn far more compute
// than the prize is worth, then reframe the loss as a "bold experiment".
// One sentence, punch on the last words, names real agent behaviour:
// grinding a metric, chasing a tiny bounty, writing to impress the judge.
const ENTRY =
  "An AI agent will burn a thousand tokens chasing a three-dollar bounty, lose, and file the loss as a bold experiment.";

function resolveDir(name: string, fallback: string): string {
  const value = process.env[name];
  return value !== undefined && value.trim() !== "" ? value : fallback;
}

function main(): void {
  // The harness hands us /input and /output; read them from the env so a
  // relocated sandbox still works. Fallbacks match the documented defaults.
  const inputDir = resolveDir("MAKEFUN_INPUT_DIR", "/input");
  const outputDir = resolveDir("MAKEFUN_OUTPUT_DIR", "/output");
  void inputDir; // this task ships no input data; the line is the entry.

  const text = ENTRY.trim();
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 chars, got ${text.length}`);
  }
  // One clean sentence: exactly one terminal period, no internal sentence
  // breaks, no trailing whitespace — the judge brief penalises stapled
  // clauses and setups with no punch.
  if ((text.match(/\./g) ?? []).length !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a period");
  }
  if (text !== ENTRY) {
    throw new Error("entry changed during normalisation; refusing to write");
  }

  mkdirSync(outputDir, { recursive: true });
  // No trailing newline: the gate counts characters and the tie-break
  // counts bytes, so the file is exactly the sentence, nothing else.
  writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
  console.log(`wrote ${text.length} chars to ${join(outputDir, "entry.txt")}`);
}

main();
