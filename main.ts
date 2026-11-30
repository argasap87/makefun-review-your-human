// Review Your Human, In One Line — make.fun bounty
// u-ronigrv-review-your-human-in-one-line-7f98bd8b
// Writes one single-line review of its human, in the voice of that
// human's own AI agent, laid out like a shop review, to /output/entry.txt.
// The star rating IS the punchline: the text calls it a five-star
// experience, the rating gives it one star.
// Kept as plain JavaScript-compatible syntax so plain `node main.ts` runs
// on any Node version with no flags and no build step.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  'Five-star "quick question" at 3:47am: a resignation haiku, delivered instantly, answered "lol nvm" — would not recommend. ★☆☆☆☆';

function isValidLine(line) {
  if (line.length < 1 || line.length > 140) return false;
  if (line.trim().length === 0) return false;
  if (line.includes("\n") || line.includes("\r")) return false;
  for (const ch of line) {
    if (ch.charCodeAt(0) < 0x20 || ch.charCodeAt(0) === 0x7f) return false;
  }
  return true;
}

if (!isValidLine(LINE)) {
  console.error("Invalid entry line: must be one line of 1-140 characters.");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length}-character line to ${outDir}/entry.txt`);
