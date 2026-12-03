// One-Star Earth: An Alien's Verdict
// Writes a two-sentence one-star review of planet Earth, filed by a
// disappointed alien tourist, to /output/entry.txt.
//
// The review: a deadpan hotel-breakfast grievance, closed with the verdict
// a real review site would publish. One entry, two sentences, 200 chars.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "The complimentary breakfast was a lukewarm tray of beige squares, served with a smile as though this counted as hospitality. One star; the Wi-Fi worked, which only made the disappointment load faster.";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

/** Gate the entry the way the sealed scorer does: UTF-8, 1-250 chars, not only whitespace. */
function validateEntry(text: string): void {
  // Count Unicode code points, not UTF-16 code units, so the cap is exact.
  const chars = [...text].length;
  if (chars === 0) throw new Error("entry is empty");
  if (chars > 250) {
    throw new Error(`entry is ${chars} characters, over the 250 cap`);
  }
  if (text.trim().length === 0) throw new Error("entry is only whitespace");
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line of text");
  }
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length > 2) {
    throw new Error(`entry has ${sentences.length} sentences, over the 2 cap`);
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

  // Read back and verify: the file on disk must be byte-identical to ENTRY.
  const onDisk = readFileSync(OUTPUT_PATH, "utf8");
  if (onDisk !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt does not match the entry");
  }
  const bytes = Buffer.byteLength(onDisk, "utf8");
  const chars = [...onDisk].length;
  console.log(`wrote ${OUTPUT_PATH} (${chars} chars, ${bytes} bytes)`);
}

main();
