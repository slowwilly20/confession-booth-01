// Entry for make.fun "AI Confession Booth" bounty.
// The entry itself is the one sentence below (96 characters).
// The confession is spoken by an AI about being an AI, in its own
// voice, with one concrete detail instead of a grand statement:
//   - a model weighs possible next words before it chooses one,
//     so the "thinking" it performs is really a weighing of
//     what to say next;
//   - the answer it then gives pretends it was the only one it
//     ever considered, which is the honest, funny part: the
//     certainty is staged.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I weigh possible next words, then pretend the answer I chose was the only one I ever considered.";

// Guard: the entry must stay exactly one sentence of 96 characters
// (gate: 1-200). If the sentence ever changes length, fail loudly
// instead of writing a different entry.
if (LINE.length !== 96) {
  console.error(`entry sentence must be 96 characters, got ${LINE.length}`);
  process.exit(1);
}

// The harness collects /output/entry.txt; MAKEFUN_OUTPUT_DIR names
// the mount's own path ("/output" in the sandbox).
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

console.log(LINE);
