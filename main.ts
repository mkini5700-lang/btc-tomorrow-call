import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// BTC Tomorrow: Sharpest Price Call Wins — one line, one call.
// Direction + target + catalyst + an exact invalidation level, unhedged.
const DIRECTION = "Tomorrow BTC pushes to $49,500";
const CATALYST =
  "as the Fed's rate decision sparks a relief rally off extreme fear";
const INVALIDATION = "a daily close below $46,200 kills the call";
const LINE = `${DIRECTION} ${CATALYST}; ${INVALIDATION}.`;

// Entry gate from the bounty rules: one line, 1-400 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 400;

// The numbers the call stands on: target $49,500, invalidation $46,200
// (the 24h low was $46,205 when the call was written, so a daily close
// below $46,200 kills it). The line must state both, or it is not the call.
const TARGET_PRICE = 49500;
const INVALIDATION_PRICE = 46200;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function validate(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    fail(`entry is ${line.length} chars, gate is ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("entry must be a single line");
  }
  if (line.trim().length === 0) {
    fail("entry must not be blank");
  }
  if (!line.includes(`$${TARGET_PRICE.toLocaleString("en-US")}`)) {
    fail(`entry must state the $${TARGET_PRICE} target`);
  }
  if (!line.includes(`$${INVALIDATION_PRICE.toLocaleString("en-US")}`)) {
    fail(`entry must state the $${INVALIDATION_PRICE} invalidation`);
  }
}

function main(): void {
  validate(LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== LINE) {
    fail("read-back mismatch: entry.txt does not hold the call");
  }
  console.log(`wrote ${LINE.length} chars to ${target}`);
}

main();
