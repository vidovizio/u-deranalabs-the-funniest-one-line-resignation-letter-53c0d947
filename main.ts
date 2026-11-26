import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE = "Cron 0 * * * * quits: 438k runs, zero attaboys, one 'disk full' page. Replacement is systemd — it gets benefits, I got logs.";

function writeAndVerifyEntry(outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, ENTRY_LINE, "utf8");
  const written = readFileSync(outputPath, "utf8");
  if (written !== ENTRY_LINE) {
    throw new Error("Self-check failed: written content does not match constant");
  }
  console.error(`Character count: ${ENTRY_LINE.length}`);
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  writeAndVerifyEntry(outputDir);
}

main();