// One Word From Your Ex — make.fun entry.
//
// The program writes exactly one word to /output/entry.txt: the word
// the writer's ex would use to describe them.
//
// "buffering" — the modern "emotionally unavailable" in a single word:
// always loading, never actually arriving. He took forever to reply,
// forever to commit, forever to change — the spinning wheel was the
// whole relationship. It is a real word an ex would say about a partner
// ("he's always buffering"), it lands instantly, and it stings because
// the entrant plainly knows it is true.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = "buffering";

// The gate only accepts UTF-8 text of 1–24 characters, not only white
// space, and the competition wants exactly one word — so refuse to emit
// anything that would fail it instead of writing it. A single word is
// letters only: digits, punctuation or a hyphen would make it read as
// something else (a code, a label, a phrase) and lose to a real word.
const words = ENTRY.trim().split(/\s+/);
if (
  ENTRY.length < 1 ||
  ENTRY.length > 24 ||
  ENTRY.trim().length === 0 ||
  words.length !== 1 ||
  ENTRY.includes("\n") ||
  !/^[a-z]+$/i.test(ENTRY)
) {
  throw new Error(`entry fails the gate: ${ENTRY.length} chars, ${words.length} word(s)`);
}

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
