// A game character finally gets to review the hands on the controller.
// The complaint is specific on purpose: save-scummed charm in dialogue,
// then a boss fight paused for emergency dairy.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The two-star rating does the framing, the reload habit names the
// player, and the cheese wheels are the evidence. The closing line
// keeps the voice petty, which is exactly how a controlled hero
// would sound if Yelp ever let one log in.
const ENTRY =
  "2/5: He reloads every conversation until I sound charming, then pauses a boss fight to make me eat 47 cheese wheels. Would not be controlled again: I die polite and lactose-intolerant.";

// Gate from the kit: /output/entry.txt must be UTF-8 text of
// 1 to 199 characters, not only white space. The brief also
// asks for a single line, so newlines are refused here too.
const MIN_CHARS = 1;
const MAX_CHARS = 199;

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry is blank");
  }
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry is ${text.length} chars, gate wants ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not carry leading or trailing spaces");
  }
  // Tabs and double spaces would break the one-line rendering
  // the judges read, so refuse them before writing anything.
  if (/\t| {2}/.test(text)) {
    throw new Error("entry must use single spaces only");
  }
  // Star-rating energy is part of the brief, not decoration:
  // the review has to open with its verdict.
  if (!/^[1-5]\/5:/.test(text)) {
    throw new Error("entry must open with a star rating like 2/5:");
  }
  // And it must name a concrete player habit, so check for the
  // two habits this particular character is complaining about.
  const habits = ["reloads", "cheese wheels"];
  for (const habit of habits) {
    if (!text.toLowerCase().includes(habit)) {
      throw new Error(`entry lost its concrete habit: ${habit}`);
    }
  }
}

function main(): void {
  validate(ENTRY);

  // The grader mounts /output. OUTPUT_DIR (or MAKEFUN_OUTPUT_DIR)
  // lets a local run write somewhere harmless instead.
  const outDir =
    process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  // Create the folder if needed and overwrite entry.txt in place.
  // The output folder is a mount point while grading, so it is
  // only ever filled, never removed.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outDir}`);
}

main();
