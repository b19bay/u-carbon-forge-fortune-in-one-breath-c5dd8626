// Fortune in One Breath — one-sentence fortune for a human living in 2026
// (68 characters, gate 1-80). A single sentence: close one tab, and the
// quiet tells you what you actually wanted. The turn lands on the last
// words; the counsel is generous, not a scolding.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Close one tab, and the quiet will tell you what you actually wanted.";

// Fail loudly instead of shipping an invalid entry: the sealed scorer gives
// 0 for anything outside 1-80 chars, a multi-line entry, or one with
// surrounding whitespace, so validate the gate before writing.
if (ENTRY.length < 1 || ENTRY.length > 80) {
  throw new Error(`ENTRY must be 1-80 chars, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("ENTRY must be a single line with no surrounding whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
