// One Word Monday — entry for make.fun bounty
// u-aldy998-one-word-monday-5ee29a92
//
// Writes exactly one word to /output/entry.txt: the entrant's Monday,
// in a single word. No trailing newline, no explanation, nothing else.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const WORD = "Mondaze";
const OUTPUT_PATH = "/output/entry.txt";

/**
 * Validate a candidate entry against the competition gate:
 * UTF-8 text of 1 to 16 characters, not only whitespace, a single word.
 * Counts Unicode code points, so one emoji counts as one character.
 */
function validateEntry(word: string): void {
  const chars = [...word];
  if (chars.length < 1 || chars.length > 16) {
    throw new Error(`entry must be 1-16 characters, got ${chars.length}`);
  }
  if (word.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/\s/.test(word)) {
    throw new Error("entry must be a single word with no whitespace");
  }
}

/**
 * Write the entry and read it back, verifying the bytes on disk are
 * exactly the word we meant to write — no trailing newline, no extra
 * content, nothing else.
 */
function writeEntry(word: string): void {
  validateEntry(word);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, word, "utf8");
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== word) {
    throw new Error(
      `read-back mismatch: expected ${JSON.stringify(word)}, ` +
        `got ${JSON.stringify(written)}`,
    );
  }
}

writeEntry(WORD);
