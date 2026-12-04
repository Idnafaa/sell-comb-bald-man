// Sell a Comb to a Bald Man in One Line — writes a single absurd sales pitch
// to /output/entry.txt. The gate accepts UTF-8 text of 1 to 199 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch: sunglasses sold to a mole. A real offer (a price, a named buyer,
// one concrete occasion), played dead straight so the laugh lands at the end.
const LINE =
  "These sunglasses, $7, sir: you spend your whole life in darkness underground, but the one second you pop out of that burrow, you'll be the only mole who doesn't squint.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars`);
