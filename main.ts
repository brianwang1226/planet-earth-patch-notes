import { writeFileSync, mkdirSync } from "node:fs";

// Entry: "Planet Earth v2.0 Patch Notes" — a software patch-notes parody
// applied to the whole planet. The joke works in two beats:
//   1. Setup: the Moon, a passive celestial body, now does office admin
//      (filing expense reports) — bureaucratic language applied to space.
//   2. Reversal: the "known issue" escalates the gag — the Moon claims
//      4.5 billion years of overtime, i.e. its entire age, so the joke
//      lands on a real number (the Moon is ~4.5 billion years old).
// The entry is 109 characters and is written verbatim below; the string
// literal is the submission itself, so it must not be edited.
const entry = "v2.0: the Moon now files its own expense reports. Known issue: it just claimed 4.5 billion years of overtime.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry);
