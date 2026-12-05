import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const entry = "By June 30, 2027, an autonomous AI agent will be Bitcoin's most-copied trader: BTC at $214,000, zero human keystrokes, every trade signed by code.";

// Include Unicode line separators when enforcing the single-line requirement.
if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must be a single line.");
}
const characterCount = Array.from(entry).length;
if (characterCount === 0 || characterCount > 180) {
  throw new Error("Entry must contain 1 to 180 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), entry, "utf8");
