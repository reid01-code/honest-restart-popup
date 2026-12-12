// The update dialog, minus the corporate fog: it admits whose tabs are at risk.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Restart required: your update is ready, your 40 unsaved tabs are not, and somehow only one of those is our problem.";

function checkShape(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`line length ${text.length} is outside 1..199`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("line must stay on a single line");
  }
  if (text !== text.trim()) {
    throw new Error("line must not have leading or trailing whitespace");
  }
  if (text.includes("  ")) {
    throw new Error("line must not contain double spaces");
  }
  const lowered = text.toLowerCase();
  if (!lowered.includes("restart required")) {
    throw new Error('line must mention "Restart required"');
  }
  if (!lowered.includes("unsaved tabs")) {
    throw new Error('line must mention "unsaved tabs"');
  }
  // The popup has to open with the demand itself, the way the real one
  // interrupts you, and close like a sentence rather than a fragment.
  if (!lowered.startsWith("restart required")) {
    throw new Error('line must open with "Restart required"');
  }
  if (!text.endsWith(".")) {
    throw new Error("line must end with a period");
  }
  if (/[^\x20-\x7e]/.test(text)) {
    throw new Error("line must be plain printable ASCII");
  }
}

function main(): void {
  checkShape(LINE);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outputDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  mkdirSync(outputDir, { recursive: true });
  const entryPath = join(outputDir, "entry.txt");
  const payload = `${LINE}\n`;
  writeFileSync(entryPath, payload, "utf8");

  const readBack = readFileSync(entryPath, "utf8");
  if (readBack !== payload) {
    throw new Error("entry.txt read-back does not match what was written");
  }

  process.stdout.write(payload);
}

main();
