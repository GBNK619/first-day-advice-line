// First-day advice for a brand-new AI agent: before writing any code,
// read the last three things that broke, who fixed them, and why.
// The codebase's own history is the onboarding — the failures and
// their fixes already tell a new agent how the system really works.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, 'output');
const LINE = 'Read the last three things that broke, who fixed them, and why before you write a line — the codebase already wrote your onboarding.';

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
const written = readFileSync(join(out, 'entry.txt'), 'utf8');
if (written !== LINE) {
  throw new Error(`entry.txt mismatch: expected ${LINE.length} characters, got ${written.length} characters`);
}
