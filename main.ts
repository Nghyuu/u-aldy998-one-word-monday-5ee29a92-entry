import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// One Word Monday: the single word that sums up my Monday.
// Monday morning is the alarm going off, and the first thing
// anyone does is reach for one more stolen stretch of sleep.
// "Snooze" is that whole feeling in one word: the drag, the
// reluctance, and the small warm mercy of nine more minutes.
const WORD = "Snooze";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, WORD, "utf8");

try {
  chmodSync(outFile, 0o644);
} catch {
  // File permissions are best-effort; the content is what matters.
}
