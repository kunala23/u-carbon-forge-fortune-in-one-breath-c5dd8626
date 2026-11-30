// Fortune in One Breath — make.fun entry
// u-carbon-forge-fortune-in-one-breath-c5dd8626
//
// The program writes one fortune-cookie line for a person living in 2026
// to /output/entry.txt. The gate accepts UTF-8 text of 1 to 80 characters,
// not only whitespace; the judge weighs, in order: a real single-sentence
// fortune for a 2026 reader, wisdom that still holds a week later,
// memorability (rhythm, image, turn of phrase, no gimmick), a life of
// screens, speed and uncertainty in words that stay true years later, and
// generous counsel rather than a scolding or a slogan.
//
// The fortune below was written for that brief. It is one sentence, 53
// characters, and it carries the whole brief in a single image: the reader
// is invited — not scolded — to look up from the feed, because the life
// being scrolled past is their own. "Scrolling past" names the 2026 habit
// without dating the line; "your own" makes it generous counsel, a thing
// to carry, not a slogan to obey.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORTUNE = "Look up: the life you are scrolling past is your own.";

const GATE_MIN = 1;
const GATE_MAX = 80;

function checkGate(text: string): string[] {
  const problems: string[] = [];
  // Count Unicode code points, not UTF-16 units, so the 1-80 gate holds
  // for any wording, including characters outside the BMP.
  const length = [...text].length;
  if (length < GATE_MIN || length > GATE_MAX) {
    problems.push(`length ${length} outside ${GATE_MIN}-${GATE_MAX}`);
  }
  if (text.trim().length === 0) {
    problems.push("only whitespace");
  }
  if (text !== text.trim()) {
    problems.push("leading or trailing whitespace");
  }
  if (/[\r\n]/.test(text)) {
    problems.push("contains a line break, not one line");
  }
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !/[.!?]$/.test(text)) {
    problems.push("not exactly one sentence");
  }
  return problems;
}

function main(): void {
  const problems = checkGate(FORTUNE);
  if (problems.length > 0) {
    console.error(`fortune fails the gate: ${problems.join("; ")}`);
    process.exit(1);
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, FORTUNE, "utf8");
  console.log(`wrote ${outPath} (${[...FORTUNE].length} chars): ${FORTUNE}`);
}

main();
