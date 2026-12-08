import { mkdirSync, writeFileSync } from "node:fs";

// A single line of advice for someone starting over.
// Picked from a scored shortlist against the judge's criteria:
// actionable advice first, then warmth, insight, freshness, craft.
const entry =
  "Ask for help before you think you've earned it—starting over is not a debt you pay alone.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
