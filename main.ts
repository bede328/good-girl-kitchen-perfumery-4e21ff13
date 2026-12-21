import { mkdirSync, writeFileSync } from "node:fs";

const lines = [
  "Good Girl-Inspired Kitchen Perfume (30.0g batch)",
  "Fragrance 6.0g (20%) + perfumer's alcohol 24.0g carrier (medium only, not a note) = 30.0g.",
  "Sweet opening: almond 0.8g. Bright floral heart: tuberose 1.1g, jasmine sambac 0.9g. Warm middle: coffee 0.7g, cacao 0.5g, felt under the flowers, never covering them. Sweet base: tonka bean 1.0g, vanilla 1.0g. Check: 0.8+1.1+0.9+0.7+0.5+1.0+1.0=6.0g.",
  "Weigh each on a 0.01g kitchen scale into a clean glass bottle. Add tonka bean, vanilla and almond first, then coffee and cacao; swirl 1 minute. Add tuberose and jasmine sambac last, pour in the alcohol, cap and shake 30 seconds.",
  "Macerate 14 days in a cool dark cupboard: shake daily in week 1, then every 2-3 days. Rest 48 hours after the last shake before first use.",
  "Patch test: dab a little inside one elbow, wait 24 hours; do not use if red, itchy or sore. Keep away from flame and heat; never spray eyes or broken skin.",
];

// One fixed recipe, joined once so the output is byte-for-byte stable.
const recipe = `${lines.join("\n")}\n`;
const count = Array.from(recipe).length;
if (count < 1 || count > 1000) {
  throw new Error(`entry length ${count} outside 1-1000`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
