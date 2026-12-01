// Fortune in One Breath — make.fun one-liner entry.
// Writes a single sentence of fortune-cookie wisdom to <OUTPUT_DIR>/entry.txt.
// Gate: UTF-8 text, 1–80 characters, not only whitespace, single line,
// no leading/trailing whitespace, no trailing newline in the file.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "In a world that never stops scrolling, one quiet hour outlasts them all.";

function validate(line: string): void {
  // Count characters as code points, the way the gate counts them.
  const chars = [...line].length;
  if (chars < 1 || chars > 80) {
    throw new Error(`line must be 1-80 characters, got ${chars}`);
  }
  if (line.trim() !== line) {
    throw new Error("line must not have leading or trailing whitespace");
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  // One sentence: ends with terminal punctuation, with no other
  // sentence-ending punctuation inside it.
  if (!/[.!?]$/.test(line)) {
    throw new Error("line must end with terminal punctuation");
  }
  if (/[.!?][^.!?]*[.!?]/.test(line.slice(0, -1))) {
    throw new Error("line must be a single sentence");
  }
  // Must be valid UTF-8: a round-trip through UTF-8 must be lossless.
  const roundTrip = Buffer.from(line, "utf8").toString("utf8");
  if (roundTrip !== line) {
    throw new Error("line must be valid UTF-8");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");

  // Read it back and verify exact match — no trailing newline, exact bytes.
  const back = readFileSync(outPath, "utf8");
  if (back !== LINE) {
    throw new Error("read-back mismatch: entry.txt does not match the line");
  }
  if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
    throw new Error("read-back byte length mismatch");
  }
  console.log(`Wrote ${[...back].length} characters to ${outPath}`);
}

main();
