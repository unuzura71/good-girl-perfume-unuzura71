// Stiletto at Midnight: an original inspired-by DIY perfume recipe.
// Writes the recipe text to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "Stiletto at Midnight (inspired-by, not the original) - 30 g spray, about 20% oils",
  "Use cosmetic-grade fragrance oils and a 0.1 g scale (tare it). Weigh into a clean, dry glass spray bottle:",
  "Base: tonka bean 0.8 g, cacao 0.6 g, vanilla 0.9 g.",
  "Heart: tuberose 1.2 g, jasmine sambac 1.0 g.",
  "Top: almond 0.6 g, coffee 0.9 g.",
  "Carrier: perfumer's alcohol 24.0 g. Total 30.0 g.",
  "Mix in that order, swirling 10 seconds after each layer so the sweet base anchors the flowers and the almond-coffee opening stays bright. Add the alcohol last, cap tightly, shake 30 seconds.",
  "Macerate/cure 14 days in a dark cupboard; shake gently once a day for the first week, then leave it alone. Label the bottle with the date and ingredients.",
  "Safety: patch-test one spray on the inner elbow, wait 24 hours; do not use if it itches, burns or reddens. Keep away from flame, eyes and children; never drink it. Spray wrists/neck lightly - coffee-almond lands first, white flowers follow, tonka-cacao-vanilla lingers.",
].join("\n");

const chars = [...recipe].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`recipe is ${chars} chars, outside the 1-1000 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe + "\n", "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
