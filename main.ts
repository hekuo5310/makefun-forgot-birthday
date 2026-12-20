// Card in Witness Protection — forgotten-birthday excuse.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse insists the birthday was remembered too well: a card
// bought early, hidden safely, now beyond anyone's reach.
const entry =
  "I didn't forget your birthday; I remembered it so hard last month " +
  "that I bought a card, hid it somewhere safe, and now it's in witness protection.";

// Draft notes: denying forgetfulness works better than admitting
// it, so the excuse over-remembers instead. Buying the card early
// proves intent, hiding it somewhere safe creates the problem, and
// witness protection gives the lost card an official-sounding fate
// that nobody can argue with.
// Gate cap for this bounty: 200 characters.
const cap = 200;
if ([...entry].length > cap) {
  throw new Error(`entry is ${[...entry].length} characters, cap is ${cap}`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
