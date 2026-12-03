// The One Percent Excuse — main.ts
// Writes exactly one line to /output/entry.txt: the excuse this laptop
// gives as it dies at one percent battery. Node 22 runs TypeScript as-is;
// stdlib only, no network, no dependencies.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. First person, the laptop owns its last percent: it spends its
// final breath unsubscribing its user from 312 newsletters, and the 313th
// is the one that kills it. Specific number, concrete scene, and the death
// itself is the punchline — not a charger, not unsaved work, not an update.
const LINE =
  "I spent my last 1% unsubscribing you from 312 newsletters. The 313th killed me.";

// Zero-defect pre-check: the gate refuses anything outside 1-200 chars,
// anything only whitespace, and anything spanning more than one line.
// Fail here, loudly, rather than ship an entry the gate will score 0.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry length ${LINE.length} is outside the 1-200 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
// Write the line exactly as-is: no trailing newline, no tempfile, no
// rename — the collector reads entry.txt as user 65534, so it must be
// created directly with world-readable permissions.
writeFileSync(target, LINE, { encoding: "utf8", flag: "w" });
chmodSync(target, 0o644);
console.log(`wrote ${Buffer.byteLength(LINE, "utf8")} bytes to ${target}`);
