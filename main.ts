// Three-word production outage alert with a parenthetical reason.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Form first: exactly three words of alert, then the reason in brackets.
// The cache is the liar; the database kept the receipts.
// Avoids the brief's own examples (deploy/Tuesday, pager) entirely.
const entry = 'Cache Lied Again (the database has receipts)';

const cap = 140;
if ([...entry].length > cap) {
  throw new Error(`entry is ${[...entry].length} characters, cap is ${cap}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
