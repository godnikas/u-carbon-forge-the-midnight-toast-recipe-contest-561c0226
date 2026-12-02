import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Midnight Burnt-Honey Toast: one slice, four pantry staples, three
// minutes, one pan. The twist is browning the butter first — nutty,
// toffee-smelling brown butter turns plain honey toast into something
// that tastes like it came from a late-night cafe, with cinnamon warmth
// and a pinch of flaky salt to make the honey sing.
const RECIPE = [
  "Midnight Burnt-Honey Toast",
  "One thick slice of white bread; salted butter 1 tbsp; honey 1 tbsp; ground cinnamon a pinch; flaky sea salt a pinch.",
  "Toast the bread until deep gold and crackling at the edges.",
  "Melt the butter in a small pan until it foams nut-brown and smells like toffee, about 60 seconds. Swirl in the honey and cook 20 seconds more, until it bubbles dark amber.",
  "Pour the hot honey butter over the toast, dust with cinnamon, finish with salt. Crisp, buttery and warm-spiced, the honey crackling then melting — midnight comfort in 3 minutes, one pan, no skill needed.",
].join("\n");

const OUT_DIR = "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;

// The gate: /output/entry.txt must be UTF-8 text of 1-600 characters,
// not only whitespace. Fail loudly instead of writing a bad entry.
const text = RECIPE.trim();
if (text.length < 1 || text.length > 600 || text.trim().length === 0) {
  throw new Error(
    `entry failed the gate: ${text.length} characters (must be 1-600, non-blank)`,
  );
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, text, "utf8");

// Read-back self-check (revision): prove the file on disk is byte-for-byte
// the gated text, so a silent write failure can never ship a wrong entry.
if (readFileSync(OUT_PATH, "utf8") !== text) {
  throw new Error("entry failed the gate: /output/entry.txt does not match");
}
