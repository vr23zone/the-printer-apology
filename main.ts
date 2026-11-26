// The Printer Apology — make.fun bounty u-eager-stork-81-9647-the-printer-apology-60229153
// One apology line, written as if an office printer wrote it:
// apologising to the people who keep jamming it, feeding it cheap paper
// and swearing at it.
// Node stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry I jammed — you feed me the cheapest paper, swear at me daily, and I still show up. I'm a printer, not a saint.";

// Length guard: entry must fit the 120-character limit and stay a single line.
if (entry.length > 120 || entry.includes("\n")) {
  throw new Error(`Entry invalid: ${entry.length} chars (max 120, single line)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);
