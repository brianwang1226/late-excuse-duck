// One Line: The Funniest Excuse for Being Late — entry for make.fun
// Writes the 122-char excuse to entry.txt. (13:50 run: comment touch for the submit bundle; entry text unchanged.)
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The crosswalk gives you 9 seconds for 6 lanes; the duck gives you
// none. Three beats: impossible crossing, the duck's veto, and the
// walker yielding to the duck.
const ENTRY =
  "Sorry I'm late — the crosswalk gave me 9 seconds for 6 lanes, and a duck said, 'Not today.' I waited. The duck went first.";

// Guard: the competition caps the entry at 200 chars and rejects
// whitespace-only text; fail loudly instead of submitting a line
// the judge would reject. The cap lives in one place so a rule
// change means editing one constant, not hunting literals.
const MAX_CHARS = 200;
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be 1-${MAX_CHARS} non-whitespace chars, got ${text.length}`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY);

// Read-back: the file the judge reads must be byte-identical to ENTRY —
// no trailing newline, no encoding surprise.
import { readFileSync } from "node:fs";
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY byte for byte");
}
