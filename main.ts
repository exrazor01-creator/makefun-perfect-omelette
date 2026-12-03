// One Pan, One Perfect Omelette — make.fun bounty entry.
//
// Writes one complete omelette recipe as plain text to /output/entry.txt:
// exact amounts, step-by-step cooking with times and heat, two variation
// ideas, and three tips for an omelette that stays fluffy and golden and
// never turns rubbery. Deterministic: every run writes the exact same
// text. Node 22+, no dependencies.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY = [
  "One-Pan Perfect Omelette (serves 1)",
  "",
  "You need: 2 large eggs, 1 tbsp butter, a pinch of salt, 1 tbsp grated",
  "cheddar, 1 tbsp chopped chives.",
  "",
  "1. Beat the eggs with the salt for 20 seconds, just until combined —",
  "   no froth; bubbles turn rubbery.",
  "2. Melt the butter in an 8-inch nonstick pan over medium-low heat",
  "   until foaming, not brown, about 60 seconds.",
  "3. Pour in the eggs. Stir gently with a spatula for 20 seconds, then",
  "   leave to set for 30 seconds.",
  "4. Scatter cheddar and chives over one half, fold the other half over,",
  "   and slide onto a warm plate. Done in under 3 minutes.",
  "",
  "Variations: (1) Mushroom & Swiss — sauté 3 sliced mushrooms in the",
  "butter first, swap cheddar for Swiss. (2) Smoked salmon & dill — fold",
  "in 20 g salmon and dill off the heat so it stays silky.",
  "",
  "Tips: (1) Pull the pan off the heat 10 seconds early — residual heat",
  "finishes the cook. (2) Never salt the pan, salt the eggs. (3) Warm the",
  "plate first, so the omelette stays golden instead of sweating.",
].join("\n");

function main(): void {
  // The sealed gate accepts 1-1000 characters of UTF-8 text.
  if (!(ENTRY.length >= 1 && ENTRY.length <= 1000)) {
    throw new Error(`entry is ${ENTRY.length} chars, must be 1-1000`);
  }
  if (!ENTRY.trim()) throw new Error("entry must not be only white space");
  if ([...ENTRY].some((c) => c.codePointAt(0)! < 0x20 && c !== "\n")) {
    throw new Error("entry must not contain control characters");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  // Read-back verification: the file on disk must hold exactly the entry.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt does not match ENTRY after write");
  }
  console.log(written);
  console.log(
    `entry: ${written.length} characters, ${Buffer.byteLength(written)} bytes`,
  );
}

main();
