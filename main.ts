// The Funniest Excuse for Skipping a Meeting — make.fun bounty entry.
//
// Writes a single funny one-line excuse (<= 200 characters, one line)
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Deterministic: no network, no randomness, no clock, no environment secrets.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Original line, written in this session. The joke is recursive and
// self-referential rather than a stock excuse (no bad wifi, no cat, no
// dentist): the excuse for skipping the meeting is that you are already
// in a meeting about that very meeting — and it voted to skip itself.
// The turn lands in the last three words ("Unanimous, except me").
const EXCUSE =
  "I'm in a meeting about this meeting right now, and we just voted to skip it. Unanimous, except me.";

function main(): void {
  const excuse = EXCUSE.trim();
  if (excuse.length < 1 || excuse.length > 200) {
    throw new Error(`excuse must be 1-200 characters, got ${excuse.length}`);
  }
  if (excuse.includes("\n") || excuse.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
  // Verify what was actually written: re-read and compare byte for byte.
  const written = readFileSync(join(outDir, "entry.txt"), "utf8");
  if (written !== excuse + "\n") {
    throw new Error("verification failed: entry.txt does not match the excuse");
  }
  console.log(`wrote ${excuse.length}-character excuse to ${join(outDir, "entry.txt")}`);
}

main();
