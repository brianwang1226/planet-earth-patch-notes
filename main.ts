import { writeFileSync, mkdirSync } from "node:fs";
const entry = "v2.0: the Moon now files its own expense reports. Known issue: it just claimed 4.5 billion years of overtime.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry);
