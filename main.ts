import { mkdirSync, writeFileSync } from "node:fs";

// Rejected Olympic Sports
// One made-up event, broadcast-plausible: extreme ironing, an actual
// parody sport, pushed one step further — ironing a shirt while
// abseiling down a cliff. The twist lands in the last few words.
// Built from parts so the setup and the punchline stay easy to tune.
const PARTS = [
  "Extreme Ironing: athletes iron a shirt ",
  "while abseiling down a cliff, judged on creases, courage, ",
  "and not dropping the iron on the judges below.",
];
const ENTRY = PARTS.join("");

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} characters; gate requires 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
