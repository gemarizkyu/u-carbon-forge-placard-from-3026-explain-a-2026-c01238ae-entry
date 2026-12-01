// u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae entry
// (Node 22, standard library only): writes one deadpan museum wall card
// from the year 3026 to /output/entry.txt. Deterministic: the same fixed
// sentence on every run, no model calls, no network, no randomness.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One sentence, 1-280 characters, in the flat official voice of a real
// museum label: the object named, what it did, and the quietly absurd
// habit every household shared. Verified locally: 194 characters,
// one sentence, byte-identical across runs.
const PLACARD =
  'Rice Cooker, 2026: a lidded electric pot that boiled rice in twenty ' +
  'minutes and kept it warm for hours afterwards, its red light left ' +
  'burning all night because no household ever switched it off.';

if (PLACARD.length < 1 || PLACARD.length > 280) {
  throw new Error(`placard is ${PLACARD.length} characters, outside the 1-280 gate`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), PLACARD, 'utf8');
