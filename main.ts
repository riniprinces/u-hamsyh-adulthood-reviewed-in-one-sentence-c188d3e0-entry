// Adulthood, Reviewed in One Sentence — make.fun entry
// Writes a single one-sentence product review of being an adult to
// /output/entry.txt. Deterministic: the same bytes on every run.
// Gate: UTF-8, 1-160 chars, at most 25 words, exactly one line.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Would not recommend. Adulthood's free trial ended at eighteen; now every month auto-renews in rent, laundry, and existential dread.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 160;
const MAX_WORDS = 25;

function validate(sentence: string): void {
  const chars = [...sentence].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${chars}`);
  }
  const words = sentence.trim().split(/\s+/).length;
  if (words > MAX_WORDS) {
    throw new Error(`entry must be at most ${MAX_WORDS} words, got ${words}`);
  }
  if (sentence.includes("\n") || sentence.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(REVIEW);
  if (!existsSync(OUTPUT_DIR)) {
    mkdirSync(OUTPUT_DIR, { recursive: true });
  }
  // No trailing newline: the gate counts every byte in the file.
  writeFileSync(OUTPUT_FILE, REVIEW, "utf8");
}

main();
