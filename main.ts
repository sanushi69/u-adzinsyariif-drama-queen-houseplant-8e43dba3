// Drama Queen Houseplant — make.fun bounty
// u-adzinsyariif-drama-queen-houseplant-8e43dba3
//
// Writes one line, in the voice of a houseplant nobody has watered,
// to /output/entry.txt. The gate requires 1-140 UTF-8 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Day nine without water, and I have started drafting my will. The fern gets the windowsill. You get nothing.";

// The gate: 1-140 UTF-8 characters, not only whitespace. Fail loudly
// rather than writing an entry the gate would refuse.
const length = Buffer.byteLength(LINE, "utf8");
if (length < 1 || length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${length} characters, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
