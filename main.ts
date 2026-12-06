// Hot Take — u-pucuys-hot-take-adf310bb
// Writes one controversial-but-true line about AI coding agents
// to /output/entry.txt. The grader reads that file alone.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TAKE =
  "If your AI coding agent needs a 500-word prompt to do a 50-line change, the agent is not the bottleneck, your design is.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  // The gate requires UTF-8 text of 1 to 199 characters, one line,
  // and not only white space. Fail loudly instead of writing junk.
  const line = TAKE.trim();
  if (line.length < 1 || line.length > 199) {
    throw new Error(`entry is ${line.length} characters, must be 1-199`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
  console.log(`wrote ${line.length} characters to ${OUTPUT_PATH}`);
}

main();
