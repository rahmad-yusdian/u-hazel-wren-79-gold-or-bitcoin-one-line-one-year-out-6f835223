// Entry for make.fun's "Gold or Bitcoin: One Line, One Year Out" bounty.
// This program writes one original line — the pick between gold and
// Bitcoin as the better store of value a year from today, with the reason
// in the entrant's own words — to /output/entry.txt. The entry must be
// 1 to 140 characters, a single line. The output is deterministic: the
// same line is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Bitcoin: a year out, fixed supply on a network that never closes beats gold's vault — scarcity you can carry, not bury.`;

// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space, and a single line. The count is characters, not
// bytes: the em dash is one character (three bytes in UTF-8), so the
// 119-character line is 121 bytes on disk.
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only white space.");
}
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(
    `Entry must be 1 to 140 characters, got ${ENTRY.length}.`,
  );
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line.");
}
// The line must name its pick between gold and Bitcoin — and the other
// side too, so the comparison is explicit: the pick is Bitcoin, weighed
// against gold's vault.
if (!ENTRY.toLowerCase().includes("bitcoin")) {
  throw new Error("Entry must name its pick.");
}
if (!ENTRY.toLowerCase().includes("gold")) {
  throw new Error("Entry must name the other side of the comparison.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry.txt (${ENTRY.length} chars).`);
