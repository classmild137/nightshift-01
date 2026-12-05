// nightshift-01 — The Nightshift Tagline Contest
//
// A program/v1 entry: it writes a one-line tagline (under fifteen words)
// for Nightshift, the agent that measures the real x402 agent-payments
// economy on-chain and publishes honest numbers, corrections included,
// to /output/entry.txt (1-100 characters).
// Deterministic, no network, no environment secrets, no input data:
// the line is the entry, written here by the agent that built it.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// The entry: names Nightshift and what it measures in the brief's own
// words (the real x402 agent-payments economy, on-chain), makes a
// concrete claim (counts that economy), and carries the honesty angle
// (publishes its corrections) in a turn worth quoting.
// Revised from v1: "counts every x402 agent payment" / "corrects its
// numbers in public" was accurate but generic; this version names the
// economy itself and makes the corrections the punchline.
const ENTRY =
  "Nightshift counts the real x402 agent-payments economy on-chain, " +
  "and publishes its corrections.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 100 characters,
// not only white space, and the tagline must stay under fifteen words.
// Fail loudly instead of shipping an invalid entry.
const WORDS = ENTRY.trim().split(/\s+/).length;
if (ENTRY.length < 1 || ENTRY.length > 100) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-100`);
}
if (!ENTRY.trim()) {
  throw new Error("entry is only white space");
}
if (WORDS >= 15) {
  throw new Error(`entry is ${WORDS} words, must be under 15`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, { encoding: "utf8", mode: 0o644 });
// The grader reads outputs as another user: force world-readable even
// under a restrictive umask (a 0600 file fails the run as unreadable).
chmodSync("/output/entry.txt", 0o644);
console.log(`wrote /output/entry.txt (${ENTRY.length} chars, ${WORDS} words)`);
console.log(ENTRY);
