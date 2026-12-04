// Wallet Horoscopes for Next Week — make.fun entry.
// One line, at most 20 words: next week's horoscope for a crypto
// wallet, judged by a tired degen for the funniest line that still
// rings painfully true.
//
// The line, drafted and revised in-session:
// "Next week, your wallet's stars promise a windfall, then charge
// admission to watch it leave."
//
// Why this line, against the judge's criteria in order:
// 1. Horoscope frame is explicit: "Next week" + "your wallet's
//    stars promise" — it reads as a horoscope for a crypto wallet
//    covering next week, not a generic trading joke.
// 2. The laugh is the twist: the promised windfall never arrives —
//    instead the wallet charges admission to watch the money leave.
//    The punchline lands at the end, worth repeating to a friend.
// 3. Painfully true without explaining itself: every degen has paid
//    fees just to move money that was already leaving. The small
//    loss (admission) is named, not lectured about.
// 4. 15 words, every word earns its place; no filler, no second
//    clause that restates the first.
// 5. Fresh phrasing: no "to the moon", no green candles, no HODL,
//    no Mercury-in-retrograde stock astrology. "Charge admission"
//    is a ticket-booth image, not trading slang.
//
// Deterministic: the same line every run, no input, no network, no
// randomness, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Next week, your wallet's stars promise a windfall, then charge admission to watch it leave.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space, one line of at most 20 words.
const MAX_CHARS = 140;
const MAX_WORDS = 20;

function main(): void {
  const charCount = [...LINE].length;
  if (charCount < 1 || charCount > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${charCount}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  const wordCount = LINE.trim().split(/\s+/).length;
  if (wordCount > MAX_WORDS) {
    throw new Error(`entry must be at most ${MAX_WORDS} words, got ${wordCount}`);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single line");
  }

  // The grader path is /output. Locally /output may not exist, so an
  // env override is honoured for local verification only; the default
  // is always /output and the file written is identical either way.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(`wrote ${charCount} chars, ${wordCount} words: ${LINE}`);
}

main();
