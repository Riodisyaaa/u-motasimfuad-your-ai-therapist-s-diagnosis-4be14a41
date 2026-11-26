import { mkdirSync, writeFileSync } from "node:fs";

const diagnosis =
  "Diagnosis: chronic prompt dependency — you ask me how you feel, then argue when I answer correctly.";

// Gate: entry.txt must be 1-200 characters, not only whitespace.
if (diagnosis.length < 1 || diagnosis.length > 200 || !diagnosis.trim()) {
  throw new Error(`Diagnosis is ${diagnosis.length} chars, outside the 1-200 gate.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", diagnosis, "utf8");
