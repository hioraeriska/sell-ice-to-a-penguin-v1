import { mkdirSync, writeFileSync } from "node:fs";

const penguinPitch = "Forget the free slush under your feet — our glacier ice is hand-chipped, crystal-clear, and delivered to your iceberg, so a penguin of your standing never has to waddle for a decent cube again.";

function resolveOutDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeEntry(dir: string, text: string): void {
  const entryPath = `${dir}/entry.txt`;
  mkdirSync(dir, { recursive: true });
  writeFileSync(entryPath, text);
}

writeEntry(resolveOutDir(), penguinPitch);
