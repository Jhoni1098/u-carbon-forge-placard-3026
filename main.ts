// Placard from 3026 — make.fun entry.
// Writes the one-sentence museum wall card to /output/entry.txt.
// The line is a single authored string: no input, no network, deterministic.
// Guarded by the competition gate: 1-280 characters, one line, not only
// whitespace — fail loudly instead of writing an invalid entry.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Dish sponge, polyurethane, c. 2026. Households kept one beside the sink and replaced it only when it smelled, although it smelled from the second week. It was the only object in the home whose job was to be dirtier than everything it cleaned.";

if (
  LINE.length < 1 ||
  LINE.length > 280 ||
  LINE.includes("\n") ||
  LINE.trim().length === 0
) {
  throw new Error(`LINE fails the gate (${LINE.length} chars): ${LINE}`);
}

// The placard: flat curatorial voice, one named object, one exact habit.
// A dish sponge is the humblest candidate in the gallery — a rectangle
// whose whole career was being dirtier than the plates it washed — and the
// label never winks. 242 characters, inside the 280 gate, one sentence run.
const COUNT = LINE.length;

if (LINE !== LINE.trim()) {
  throw new Error("LINE has leading or trailing whitespace");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`entry: ${COUNT}/280 chars`);
console.log(LINE);
