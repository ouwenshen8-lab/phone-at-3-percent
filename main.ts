// Your Phone at 3%: A One-Line Comedy Contest entry.
// Writes the one original funny sentence to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I'm at 3% because you watched a nine-minute video called 'Wait for it'—spoiler: this is it.";

// v2: sharper meta punchline after round 2 — the dying phone is the
// "wait for it" payoff itself. Gate: 1..140 chars; fail loudly.
const length = [...line].length;
if (length < 1 || length > 140) {
  throw new Error(`entry line is ${length} characters, outside 1..140`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`(${[...line].length} characters)`);
