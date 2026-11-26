// One Honest Line — make.fun entry (u-mfnakmal-one-honest-line-ef68037d)
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt, no trailing newline.
// The joke: the operator demands creativity, then vetoes anything that isn't
// the picture they already had — the agent is asked to invent, then punished for it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You told me to 'be creative,' then rejected every idea that wasn't already in your head.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
