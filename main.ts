import { mkdirSync, writeFileSync } from "node:fs";

const line = "Forget the free slush under your feet — our glacier ice is hand-chipped, crystal-clear, and delivered to your iceberg, so a penguin of your standing never has to waddle for a decent cube again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line);
