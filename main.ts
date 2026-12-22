// Empty Mug, 3 PM: one text message (<=160 chars) from an empty desk mug
// begging its owner for an afternoon refill. Node stdlib only, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 160;

// The line is assembled from fragments so its structure stays editable:
// the 3 PM timestamp, the petty comparison, and the closing threat.
const fragments: string[] = [
  "3pm. you've refilled the printer twice today. twice.",
  "i've been empty since 9:40.",
  "one coffee and i'll stop sighing when you sit down.",
];

const line: string = fragments.join(" ");

function assertValid(text: string): void {
  if (text.length === 0) throw new Error("entry text is empty");
  if (text.length > MAX_CHARS)
    throw new Error(`entry text is ${text.length} chars, over ${MAX_CHARS}`);
  if (/[\r\n]/.test(text)) throw new Error("entry text must be a single line");
  if (text !== text.trim())
    throw new Error("entry text must not have leading/trailing whitespace");
  if (/^\s*$/.test(text)) throw new Error("entry text is only whitespace");
}

assertValid(line);

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, line + "\n", "utf8");
console.log(line);
