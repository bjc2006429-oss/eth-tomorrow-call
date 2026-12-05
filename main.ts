// Entry for "ETH Tomorrow: Sharpest Price Call Wins $3" (make.fun).
// A short ETH forecast for the next day: a price call, the thesis
// behind it, and the level at which the idea is wrong. The call: $1,410.
// The thesis is a mechanism, not a mood: ETH follows BTC's bounce off
// the $41,689 crash low with about 1.2x beta, so a 6% BTC bounce puts
// ETH near $1,420, and the $1,400 round number pulls price in. The
// invalidation is checkable: a daily close back below $1,300 breaks the
// bounce and reopens the crash low. Price, mechanism and invalidation —
// the three things the brief rewards — and nothing else. The entry is 268
// characters, inside the 1-600 gate, and the program enforces that gate
// before writing.
//
// Prices referenced: ETH ~$1,346 at writing time (CoinGecko,
// 2026-12-06 ~01:35 CST); BTC $51,720 -> $41,689 crash low, bouncing to
// ~$44,294.
//
// Deterministic, Node 22 standard library only, no network. It writes the
// entry to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt) and
// prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Call: $1,410. Thesis: ETH follows BTC's bounce off the $41,689 crash low with about 1.2x beta — a 6% BTC bounce puts ETH near $1,420, and the $1,400 round number pulls price in. Invalidation: a daily close back below $1,300 breaks the bounce and reopens the crash low.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 600 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-600 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
