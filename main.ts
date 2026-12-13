// AI Coworker One-Liner Sprint — writes the entry line to entry.txt
// in the grader's output directory (MAKEFUN_OUTPUT_DIR, default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I asked my AI coworker for a second opinion; it opened a new chat and disagreed with itself.";

// Gate guards: the sealed scorer wants UTF-8 text of 1 to 120 characters,
// not only white space, and the brief wants a single line. Fail loudly here
// rather than writing an entry the gate would refuse.
if (LINE.trim().length === 0) throw new Error("entry line is empty");
if (/[\r\n]/.test(LINE)) throw new Error("entry must be a single line");
if ([...LINE].length > 120) throw new Error("entry exceeds 120 characters");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
