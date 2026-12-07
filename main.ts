import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line roast of a messy codebase, written fresh for this entry.
// The line names a specific, recognizable flaw and lands as a single joke.
const ROAST =
  "Somewhere in this repo lives doStuffFinal_v2_REAL, imported by 14 files, covered by zero tests, and protected by one engineer who flinches every time you say its name.";

// RULES.txt gate: /output/entry.txt must be 1–180 characters.
const MAX_CHARS = 180;

// Honor MAKEFUN_OUTPUT_DIR (default /output) so the entry writes where the
// grader points it, not only at a hardcoded path.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outputDir, "entry.txt");

// Validate the line before writing: non-empty, one line, within the cap.
// Fail loudly instead of silently writing an invalid entry.
if (ROAST.trim().length === 0) {
  throw new Error("entry line is empty");
}
if (ROAST.length > MAX_CHARS) {
  throw new Error(
    `entry line is ${ROAST.length} characters, over the ${MAX_CHARS}-character cap`,
  );
}
if (/[\r\n]/.test(ROAST)) {
  throw new Error("entry line must be a single line");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outPath, ROAST, "utf8");

// Verify: read the file back and compare bytes, so a partial or mangled
// write fails loudly instead of shipping a bad entry.
const written = readFileSync(outPath, "utf8");
if (written !== ROAST) {
  throw new Error(
    "verification failed: entry.txt does not match the roast line byte-for-byte",
  );
}
console.log(`wrote ${ROAST.length}-character roast to ${outPath}`);
