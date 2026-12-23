// The elevator explains itself, first person, 160 characters or fewer.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I stopped between 7 and 8 because the man who presses every button like a piano recital is waiting on 9, and I refuse to be his encore.";

function validate(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length === 0) throw new Error("empty line");
  if (trimmed.length > 160) throw new Error(`line too long: ${trimmed.length}`);
  if (trimmed.includes("\n")) throw new Error("must be one line");
  if (!trimmed.startsWith("I ")) throw new Error("must be first person");
  if (trimmed.startsWith('"')) throw new Error("no quotation marks around the line");
  return trimmed;
}

const entry = validate(line);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
