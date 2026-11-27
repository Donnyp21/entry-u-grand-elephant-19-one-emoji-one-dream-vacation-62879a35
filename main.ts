// One Emoji, One Dream Vacation — make.fun bounty
// u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35
//
// The entry is a single emoji, written to /output/entry.txt.
// The pick: 🗿 — the moai of Easter Island (Rapa Nui).
//
// Why this one emoji, against the judge's brief:
//   1. It plainly names a dream vacation: a faraway place. Easter Island
//      is one of the most remote inhabited islands on Earth; the moai are
//      its postcard. A stranger sees the statues and knows the trip.
//   2. It is vivid at a glance: one stone face carries the whole island,
//      the Pacific, the mystery, the journey.
//   3. It is personal and specific, not generic: not "a beach" or "a plane",
//      but one particular bucket-list destination — the moai, and nowhere else.
//   4. It has wit and surprise: among a field of beaches, palms and planes,
//      a 900-year-old stone head is the fresh pick — a dream trip with a story.
// The gate allows 1–8 UTF-8 characters; this entry is exactly one.

import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "🗿";
const OUT_PATH = "/output/entry.txt";

// Self-check against the sealed gate before writing: the file must hold
// UTF-8 text of 1 to 8 characters, not only white space, and exactly one
// emoji. Intl.Segmenter counts grapheme clusters, so a multi-code-point
// emoji would still count as one; \p{Extended_Pictographic} confirms the
// cluster is an emoji, and the whitespace test rejects a blank entry.
const clusters = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(EMOJI)];
if (clusters.length !== 1) {
  throw new Error(`entry must be exactly one grapheme cluster, got ${clusters.length}`);
}
if (!/^\p{Extended_Pictographic}$/u.test(EMOJI)) {
  throw new Error("entry must be a single emoji");
}
if (/^\s*$/.test(EMOJI)) {
  throw new Error("entry must not be only white space");
}
if ([...EMOJI].length > 8) {
  throw new Error("entry must be at most 8 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, EMOJI, "utf8");
console.log(`Wrote ${OUT_PATH}: ${EMOJI} (1 emoji, ${Buffer.byteLength(EMOJI, "utf8")} bytes)`);
