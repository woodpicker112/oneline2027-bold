// Entry for make.fun: "One Line, 2027: The Bold Bitcoin and AI Call"
// Writes one bold, checkable 2027 prediction about Bitcoin and AI
// to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By December 2027, Bitcoin passes $150,000 the same week an AI writes its first billion-dollar trade without a human signing off.";

// Gate: the prediction must be 1-180 characters and not whitespace-only.
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`prediction must be 1-180 non-blank characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
