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

// The competition gate: entry.txt must be 1 to 140 characters of UTF-8 text.
const MIN_CHARS = 1;
const MAX_CHARS = 140;

function writeEntry(line: string, outDir: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `entry.txt gate failed: expected ${MIN_CHARS}-${MAX_CHARS} characters, got ${line.length} characters`,
    );
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, 'entry.txt');
  writeFileSync(target, line, 'utf8');
  const written = readFileSync(target, 'utf8');
  if (written !== line) {
    throw new Error(
      `entry.txt mismatch: expected ${line.length} characters, got ${written.length} characters`,
    );
  }
  if (written.length < MIN_CHARS || written.length > MAX_CHARS) {
    throw new Error(
      `entry.txt gate failed after write: expected ${MIN_CHARS}-${MAX_CHARS} characters, got ${written.length} characters`,
    );
  }
}

writeEntry(LINE, out);
