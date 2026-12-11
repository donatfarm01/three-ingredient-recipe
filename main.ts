// Three-ingredient recipe entry for make.fun.
// The program writes exactly one line (at most 160 characters) to
// /output/entry.txt: a 3-ingredient home recipe that tastes expensive,
// naming the three ingredients and the one small trick — a cold-pan
// skin-down sear and a late miso-honey glaze — that makes it taste
// like fine dining.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Chicken thighs, miso, honey — start skin-down in a cold pan, glaze at the end, and it lacquers into a sticky, salty-sweet roast straight off a tasting menu.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Deterministic: the same constant line on every run — no randomness,
// no clock, no network, no environment reads — so the two grading runs
// produce byte-identical output.
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY, { encoding: "utf8", mode: 0o644 });
chmodSync(OUT_FILE, 0o644);
console.log(`Wrote ${ENTRY.length} chars to ${OUT_FILE}`);
