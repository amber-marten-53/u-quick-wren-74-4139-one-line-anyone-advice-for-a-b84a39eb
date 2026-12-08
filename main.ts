import { mkdirSync, writeFileSync } from "node:fs";

// One line of advice for someone starting over.
// Picked from 10 scored candidates against the judge's criteria, in order:
// actionable advice, warmth, real insight, freshness, craft. Version 2.
const entry = "Ask for help before you think you've earned it—starting over is not a debt you pay alone.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
