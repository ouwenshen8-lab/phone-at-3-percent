// Your Phone at 3%: A One-Line Comedy Contest entry.
// Writes the one original funny sentence to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Please dim my screen and lower your expectations: in two minutes I'll be a very expensive mirror.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`(${[...line].length} characters)`);
