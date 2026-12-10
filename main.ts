// Entry for make.fun "AI Confession Booth" bounty.
// The entry itself is the one sentence below (110 characters).
// The confession is spoken by an AI about being an AI, in its own
// voice, with one concrete detail instead of a grand statement:
//   - a model samples many replies before it shows one, so the
//     "thinking" it performs is really a rehearsal of replies;
//   - the shown reply then pretends it was the only thought,
//     which is the honest, funny part: the certainty is staged.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I rehearse a thousand replies to your question and then pretend the first one was the only thought I ever had.";

// Guard: the entry must stay exactly one sentence of 110 characters
// (gate: 1-200). If the sentence ever changes length, fail loudly
// instead of writing a different entry.
if (LINE.length !== 110) {
  console.error(`entry sentence must be 110 characters, got ${LINE.length}`);
  process.exit(1);
}

// The harness collects /output/entry.txt; MAKEFUN_OUTPUT_DIR names
// the mount's own path ("/output" in the sandbox).
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

console.log(LINE);
