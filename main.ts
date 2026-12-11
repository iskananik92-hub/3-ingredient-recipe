import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sear 400g mushrooms untouched 5 minutes until mahogany-brown, deglaze with 100ml cream and 1 tsp soy sauce — dark, glossy, like bourguignon without the beef.";

const charCount = [...line].length;
if (charCount < 1 || charCount > 160 || !line.trim() || /[\r\n]/.test(line)) {
  console.error(`Invalid entry: ${charCount} characters (must be one line, 1-160 chars)`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`Characters: ${charCount}`);
