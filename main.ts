import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "fix: monday outage traced to the weekend cron job that backs up the database by moving it to /tmp and then deleting /tmp";

// The gate requires 1-200 characters of non-whitespace UTF-8 text with no
// newline inside the line, so validate before writing and verify after.
const trimmed = line.trim();
if (trimmed.length < 1 || trimmed.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${trimmed.length}`);
}
if (trimmed.length === 0 || line.includes("\n")) {
  throw new Error("entry line must be non-blank and contain no newline");
}

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== line + "\n") {
  throw new Error("read-back of entry.txt does not match the entry line");
}
