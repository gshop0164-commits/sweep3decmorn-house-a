// The Houseplant's Complaint, One Line — variant A: "diary of a wilting plant"
// The plant keeps a diary. Day 7, still no water, and it has started drinking
// its own condensation out of spite. One line, 14 words, 78 characters.
// Finisher note: the diary conceit is the whole entry — the plant is not
// asking for water anymore, it is documenting the neglect, one day at a time.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Day 7: still no water. I've started drinking my own condensation out of spite.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
