// One Star, Five Stars for the Food — u-po-pu-one-star-five-stars-for-the-food-f9166ee7
//
// A small deterministic Node 22 program. It writes exactly one
// sentence — a one-star review of Earth from an alien tourist who
// still slips in a real compliment about the food — to
// /output/entry.txt. The same line is written on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry: first person, as the alien tourist. Three beats —
// the 14-credit parking fee for the saucer, the locals pointing
// at the third eye, and the quiet turn: the nasi padang lady on
// Jalan Sudirman piled the plate like the alien was her own lost
// son. 175 characters, one sentence after the "One star." token.
const LINE =
  "One star. I paid 14 credits to park my saucer, the locals kept " +
  "pointing at my third eye, yet the nasi padang lady on Jalan " +
  "Sudirman piled my plate like I was her own lost son.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// The gate: /output/entry.txt must hold UTF-8 text of 1 to 200
// characters, not only whitespace. Fail loudly instead of writing
// an entry the scorer would mark invalid.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`Line is ${LINE.length} characters; must be 1-200.`);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");

// Read it back: the file must hold exactly the line, byte for byte.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line exactly.");
}
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
