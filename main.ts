import { mkdirSync, writeFileSync } from "node:fs";

// The elevator speaks for itself: one petty, first-person excuse.
const line =
  "Sorry, I stopped between floors because the guy on 6 keeps pressing both arrows, and I needed a minute to pretend I wasn't taking it personally.";

function validate(text: string): void {
  if (text.length === 0 || text.length > 160) {
    throw new Error(`excuse must be 1-160 chars, got ${text.length}`);
  }
  if (/[\r\n]/.test(text)) throw new Error("excuse must be a single line");
  if (/^["'“”]/.test(text) || /["'“”]$/.test(text)) {
    throw new Error("excuse must not be wrapped in quotes");
  }
  if (!/\bI\b/.test(text)) throw new Error("excuse must be first-person (the elevator speaking)");
}

validate(line);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
