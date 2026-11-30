import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "fix: monday outage traced to the weekend cron job that backs up the database by moving it to /tmp and then deleting /tmp";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
