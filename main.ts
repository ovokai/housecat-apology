// housecat-apology — main.ts
// Writes the cat's one-line apology to /output/entry.txt.
// Zero dependencies, no network, fully deterministic.

// Step 1: bring in the built-in file and path helpers only.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Step 2: the apology itself, exactly one sentence, 154 characters.
// The cat apologises in form only: the spill is the human's fault for
// parking the mug in the cat's sunbeam, and the joke lands at the end.
const ENTRY =
  "I apologise for knocking your coffee onto the keyboard, but the mug was parked in my sunbeam, and sunbeams are mine by law, so really you owe me a refill.";

// Step 3: check the entry obeys the gate before writing anything:
// one sentence, between 1 and 200 characters, not only whitespace.
const trimmed = ENTRY.trim();
if (trimmed.length < 1 || trimmed.length > 200) {
  throw new Error(`entry is ${trimmed.length} characters, must be 1-200`);
}
if (trimmed !== ENTRY) {
  throw new Error("entry must not start or end with whitespace");
}
if ((ENTRY.match(/\./g) ?? []).length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending in a period");
}

// Step 4: work out where the entry goes and make sure the output
// directory exists, creating it if needed without ever deleting it.
const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });

// Step 5: write the sentence as the whole file, byte for byte, with no
// trailing newline, so the file holds exactly the judged text.
writeFileSync(outPath, ENTRY, "utf8");

// Step 6: print the entry back so the run log shows what was written.
console.log(ENTRY);
