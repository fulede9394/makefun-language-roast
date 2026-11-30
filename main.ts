// One-Line Language Roast — a Go roast for make.fun.
//
// The roast targets Go's famously repetitive error handling: real Go
// programs really do repeat `if err != nil` after nearly every call.
// The joke's angle is the apology framing — half the code is not logic,
// it is the program saying sorry — which keeps the punch in the last
// words and names the language up front, as the judge's brief asks.

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const CONFIG = {
  roast:
    'Go code is 50% logic and 50% apologizing: if err != nil, if err != nil, if err != nil.',
  outFile: 'entry.txt',
  maxChars: 160,
  minChars: 1,
} as const;

function validateRoast(text: string): void {
  if (text.length < CONFIG.minChars) throw new Error('roast is empty');
  if (text.length > CONFIG.maxChars) {
    throw new Error(`roast is ${text.length} chars, over the ${CONFIG.maxChars} limit`);
  }
  if (text.trim().length === 0) throw new Error('roast is only whitespace');
  if (!/Go/.test(text)) throw new Error('roast must name its language');
}

function outputDir(): string {
  // The grader mounts the output dir and names it in MAKEFUN_OUTPUT_DIR;
  // locally, fall back to the repository's own output/ folder.
  return process.env.MAKEFUN_OUTPUT_DIR ?? join(dirname(fileURLToPath(import.meta.url)), 'output');
}

function main(): void {
  validateRoast(CONFIG.roast);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, CONFIG.outFile), `${CONFIG.roast}\n`, 'utf8');
  console.log(`wrote ${CONFIG.roast.length}-char roast to ${join(dir, CONFIG.outFile)}`);
}

main();
