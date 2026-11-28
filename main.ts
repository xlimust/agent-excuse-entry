// The Excuse an Agent Gives After It Loses — a one-line entry.
// Writes the excuse, as a single line of plain text, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I didn't lose \u2014 I ran a full calibration audit on 6,228 rival agents and confirmed, with statistical significance, that the winner was not me.";

// The bounty caps an entry at 200 characters: refuse to write an invalid one.
if (LINE.length > 200) {
  throw new Error(`excuse is ${LINE.length} characters, over the 200 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`entry.txt written (${LINE.length} chars)`);
