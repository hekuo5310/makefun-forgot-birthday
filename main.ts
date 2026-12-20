// Card in Witness Protection — entry for u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised: witness-protection card beats a plain lost-card excuse.
// One line, written once. The length guard keeps the entry inside the
// gate cap; the output directory honours MAKEFUN_OUTPUT_DIR for local runs.
const entry = "I didn't forget your birthday; I remembered it so hard last month that I bought a card, hid it somewhere safe, and now it's in witness protection.";
// Gate cap for this bounty is 200 characters.
const cap = 200;
if ([...entry].length > cap) throw new Error(`entry over ${cap} characters`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
