// BTC Tomorrow: Sharpest Price Call Wins — make.fun entry.
//
// The program writes one line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). One or two sentences: tomorrow's BTC call with direction, key catalyst, and an exact invalidation level.
//
// Run it:  MAKEFUN_OUTPUT_DIR=out node main.ts   (writes out/entry.txt)
// In the grader's sandbox the output directory is /output by default.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Tomorrow BTC pushes to $49,500 as the Fed's rate decision sparks a relief rally off extreme fear; a daily close below $46,200 kills the call.";

// The gate only accepts 1 to 400 characters on a single line, so refuse
// to write anything else.
if ([...LINE].length < 1 || [...LINE].length > 400) {
  throw new Error(`line is ${[...LINE].length} characters, not 1-400`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line, no line breaks");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
