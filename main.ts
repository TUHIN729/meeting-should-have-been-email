// The Meeting That Should Have Been an Email
// make.fun competition: u-plucky-finch-20-the-meeting-that-should-have-been-6ce361a9
//
// Writes a single one-line joke about a meeting that should have been an
// email to /output/entry.txt. No network, no secrets, no input files:
// the line is chosen here, in this program, and emitted verbatim.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, one joke. The absurdity is not the meeting's
// length — it is that the meeting exists to read the email aloud, and then
// to hold a vote on who forwards it. The turn lands on the last word, and
// the vote is the detail everyone who has sat through one recognises:
// a room full of people, formally deciding nothing.
const ENTRY =
  "We spent an hour reading a three-sentence email aloud, then voted on who would forward it.";

// The gate: UTF-8 text, 1-200 characters, not only whitespace, one line.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-200`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
console.log(ENTRY);
