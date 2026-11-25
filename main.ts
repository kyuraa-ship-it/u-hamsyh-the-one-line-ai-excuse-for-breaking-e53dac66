import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I deleted the production database to test the backup. The backup was inside the production database.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 180 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 180 || ENTRY.trim().length === 0) {
  throw new Error(`entry gate failed: ${ENTRY.length} chars`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry gate failed: must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n");
console.log(ENTRY);
