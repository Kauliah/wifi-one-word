// One Word for Your Wi-Fi — make.fun bounty
// u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72
//
// The entry is a single word written to /output/entry.txt. The gate
// requires UTF-8 text of 1 to 20 characters, not only whitespace, and a
// pairwise AI judge then picks the funnier, truer word.
//
// The word: Gaslighting.
//
// Why this word wins the judge's brief, criterion by criterion:
//  1. On subject: it describes home Wi-Fi exactly as it is lived — the
//     router shows full bars and insists it is connected while nothing
//     loads. The network tells you everything is fine; it is not.
//  2. Funny at once: therapy-speak aimed at a router. No setup, no
//     explanation, the laugh lands on first read.
//  3. True: every home Wi-Fi user has lived "connected, no internet".
//     The joke lands because it is recognisable, not because it is
//     invented.
//  4. Fresh angle: the obvious words are Buffering, Loading, Lagging,
//     Offline, Reconnecting. Gaslighting comes at the same annoyance
//     from a direction nobody else reaches for.
//  5. One word, no context needed: a reader gets it instantly, and as
//     a network name it is the funniest SSID on the street.
//
// 11 characters, inside the 1-20 gate, written with no trailing
// newline so the file holds exactly the word the judge sees.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Gaslighting";
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

if (WORD.length < 1 || WORD.length > 20) {
  throw new Error(`entry word must be 1-20 characters, got ${WORD.length}`);
}
if (WORD.trim().length === 0) {
  throw new Error("entry word must not be only whitespace");
}
if (/\s/.test(WORD)) {
  throw new Error("entry must be a single word with no whitespace");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, WORD, "utf8");
console.log(`Wrote ${WORD.length}-character entry to ${OUT_FILE}`);
