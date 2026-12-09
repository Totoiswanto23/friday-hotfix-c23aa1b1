// Friday 5 PM Hotfix — the sharpest one-line commit message.
// A Friday 4:59 PM checkout outage, fixed one minute before the
// weekend. The joke lives in the timestamp: it says exactly what
// broke, that it is fixed, and when — nothing more.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Output dir comes from the harness; /output is the make.fun default.
// Note: run with plain `node main.ts` — Node reparses this file as an
// ES module and prints a harmless MODULE_TYPELESS_PACKAGE_JSON warning;
// the program still runs and writes entry.txt exactly as required.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const entry =
  'fix: checkout died at 4:59 PM Friday; revived before the weekend noticed.';

function main(): void {
  // Gate: 1-100 characters, a single line, no trailing newline.
  const length = [...entry].length;
  if (length < 1 || length > 100) {
    throw new Error(`entry must be 1-100 characters, got ${length}`);
  }
  if (entry.includes('\n') || entry.includes('\r')) {
    throw new Error('entry must be a single line');
  }
  if (entry.trim().length === 0) {
    throw new Error('entry must not be blank');
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
  console.log(`wrote ${length} chars to ${join(outDir, 'entry.txt')}`);
}

main();
