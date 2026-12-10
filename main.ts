// Letter a Friend Needs After Their First Crypto Mistake
// Deterministic: writes one fixed letter to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const letter = [
  "Hey, I heard about the trade, and I know that hollow, sick feeling in your stomach right now. I've felt it too — refreshing the price, doing the math over and over, wishing you could undo one click.",
  "",
  "Here's the one thing I wish someone had told me back then: don't try to win it back tonight. The money is gone either way. The only thing you can still protect is your next decision.",
  "",
  "You're not stupid. You're new, and new people pay tuition in every field — yours just happened to come in crypto. The sting fades faster than you think. Sleep on it, and I'll be here tomorrow either way.",
].join("\n");

// Gate: 1-700 characters, not only white space.
if (letter.length < 1 || letter.length > 700 || !letter.trim()) {
  throw new Error(`letter fails gate: ${letter.length} characters`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, letter, "utf8");
