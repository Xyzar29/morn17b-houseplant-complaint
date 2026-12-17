// Houseplant's One-Line Complaint: Comedy Sprint
// Writes the plant's single text message to entry.txt in the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Tightened to a text-message cadence: day count, zero water, leaf losses,
// then the sting — the owner's next "plant" is only a framed photo.
const line =
  "Day 7: 0 water, 4 leaves down. Keep going and your next houseplant is just a framed photo of me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
