// The Dog Reviews the Mailman — one-line review, written by the dog.
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, stdlib only, deterministic.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));

const ENTRY =
  "Dave's been here 312 mornings at 6:42 sharp — one biscuit, one nod, gone by 6:43, never once rattled my gate. Five stars: the only human I've never had to bite.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(repoDir, "..", "output");
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
void inputDir;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
