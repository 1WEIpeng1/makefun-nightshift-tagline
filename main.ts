// Nightshift tagline entry for make.fun.
// Writes one tagline (under fifteen words, 1-100 characters) to /output/entry.txt.
// The grader runs this with Node 22; locally set MAKEFUN_OUTPUT_DIR to test.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TAGLINE =
  "Nightshift counts real x402 payments on-chain — and corrects its own numbers in public.";

// Gates from the competition: 1-100 characters, under fifteen words.
// Guards below keep a safety margin under both caps.
const MAX_CHARS = 95;
const MAX_WORDS = 14;

function main(): void {
  const line = TAGLINE.trim().replace(/\s+/g, " ");
  if (line.length === 0) throw new Error("tagline is empty");
  if (line.length > MAX_CHARS) {
    throw new Error(`tagline is ${line.length} characters, over the ${MAX_CHARS} guard`);
  }
  const words = line.split(" ").filter((w) => w.length > 0);
  if (words.length >= 15) {
    throw new Error(`tagline is ${words.length} words, must stay under fifteen`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("tagline must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, { encoding: "utf8", mode: 0o644 });
}

main();
