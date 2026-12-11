import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one brutally honest "Restart Required to Install Updates" popup
// line, for the moment you have 40 unsaved tabs open. Exactly 189 characters,
// no trailing newline, so /output/entry.txt holds exactly this text.
const LINE =
  "Restart required. Your 40 unsaved tabs are about to become 40 tiny lessons in why you should have hit Ctrl+S. The update takes 4 minutes. Rebuilding your workflow takes the rest of the day.";

// The sealed scorer only accepts UTF-8 text of 1-199 chars that is not only
// whitespace, so fail loudly here instead of submitting an invalid entry.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-199 non-blank chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
