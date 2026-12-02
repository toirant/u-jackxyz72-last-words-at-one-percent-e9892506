// Last Words at One Percent — make.fun entry
// Writes the dying battery's last line to /output/entry.txt.
//
// The line: a phone battery at 1% has one last thing to say to the owner
// who ignored the charger all day. Petty, painfully true, and short enough
// that a battery could plausibly have said it before the screen goes black.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I stretched 1% for an hour and you spent it scrolling. Goodbye.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only whitespace. Count characters, not bytes: the gate measures the
// text the judge reads, and this line is plain ASCII either way (63 chars).
// Check before writing so a bad line fails loudly instead of silently
// submitting an invalid entry.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${chars} characters`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

// Never delete the output directory: the grader mounts it and runs this
// as an unprivileged user, so removing it throws EBUSY/EACCES. mkdir -p only.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
