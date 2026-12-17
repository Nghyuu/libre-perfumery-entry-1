import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const recipe = `Libre-inspired kitchen perfume (30g bottle, original blend, not the original)
Top: lavender oil 1.2g, mandarin oil 0.6g, blackcurrant bud absolute 0.2g, petitgrain oil 0.3g
Heart: orange blossom absolute 0.7g, jasmine absolute 0.5g
Base: vanilla oleoresin 0.4g, cedarwood oil 0.3g, white musk accord 0.2g, ambergris-type accord 0.1g
Perfumer's alcohol 25.5g (total 30.0g)
1. Weigh base, heart, then top into a clean glass bottle on a 0.1g scale. 2. Add alcohol, cap, shake gently 30 seconds. 3. Rest dark and cool 2 weeks, shaking daily the first week; then rest 2 days and use.
Safety: patch-test a drop on your inner elbow, wait 24h; stop if irritation occurs, keep off broken skin and eyes.
`;

if (recipe.length < 1 || recipe.length > 800) {
  throw new Error(`recipe length ${recipe.length} outside 1-800 characters`);
}

mkdirSync(outDir, { recursive: true });
try {
  chmodSync(outDir, 0o755);
} catch {
  // Output dir may be root-owned at grading; writing is what matters.
}
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, recipe, "utf8");
chmodSync(outFile, 0o644);
