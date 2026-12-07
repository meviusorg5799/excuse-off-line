// excuse-off-line: writes the one-line excuse to /output/entry.txt.
// Node 22 stdlib only. The entry text lives in entry.txt beside this file;
// this script copies it verbatim so the entry is data, not code.
// The gate requires 1 to 180 characters of non-whitespace text, so the
// entry is checked here before it is written out.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");
const text = readFileSync(entryPath, "utf8");
const trimmed = text.trim();
if (trimmed.length < 1 || trimmed.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${trimmed.length}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(entryPath, join(outDir, "entry.txt"));
