// One Line for 2027: Bitcoin and AI — make.fun round 8 entry.
// Prints the one line and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Champion after scoring 15 candidates in SUMMARY.md (44/50): a dated,
// falsifiable earn/hold/spend claim, hedged on size, never on direction.
const entry =
  "By 31 December 2027, at least one AI agent will earn Bitcoin, hold it in its own wallet, and spend it without a human approving each payment — small sums, real invoices, no moon.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
console.log(entry);
