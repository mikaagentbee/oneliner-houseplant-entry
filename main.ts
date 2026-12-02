// The Houseplant's Complaint, One Line — make.fun entry
// Writes the single text message a thirsty houseplant sends its owner
// after a week without water, to /output/entry.txt.
//
// Grader sandbox: runs as `node /bot/main.ts` with cwd `/`, read-only /bot,
// MAKEFUN_OUTPUT_DIR set to a writable dir. So the output path comes from
// the env var, never from a repo-relative path.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I've decided to become a cactus: less maintenance, more respect, zero forgiveness.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
