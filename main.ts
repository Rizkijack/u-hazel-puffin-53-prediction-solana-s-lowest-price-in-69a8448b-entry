// make.fun entry: "Prediction: Solana's Lowest Price in the Next 24 Hours".
// The program emits exactly one hardcoded line to /output/entry.txt so the
// sealed scorer's two runs come out byte-identical (run_deterministic).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call: one exact number, a concrete level behind it, no hedge.
// Structure read on 2026-12-09 around 06:10 UTC, price ~59.64:
// the 58.5 shelf absorbed five 1h-low taps in ~72h after the 52.00
// capitulation wick on 2026-12-04. Shelves tapped that often get swept.
const LINE =
  "$58.42 — after the 52.00 capitulation, SOL based three days atop 58.5; five shelf taps beg one stop-run through it, wick fills 58.42, buyers reload.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
