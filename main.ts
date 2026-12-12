import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Cut 1 cabbage into 2cm wedges, char dry 6 minutes a side, baste in 50g miso butter, rest 2 minutes — blackened edges, silky centre, steakhouse cabbage.";

const charCount = [...line].length;
if (charCount < 1 || charCount > 160 || line.trim().length === 0 || line.includes("\n")) {
  console.error(`Invalid entry: ${charCount} characters (must be one line, 1-160 characters, not only whitespace).`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`Characters: ${charCount}`);
