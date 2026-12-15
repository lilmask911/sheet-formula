// One spreadsheet formula that saves an hour, entered in one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA_LINE =
  "=LET(x,FILTER(A:A,A:A<>\"\"),SORT(UNIQUE(x))) — dedupe, sort, done; the hour is yours again.";

function ensureFormula(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`formula line must be 1-160 chars, got ${text.length}`);
  }
}

ensureFormula(FORMULA_LINE);

const sheetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(sheetDir, { recursive: true });
writeFileSync(join(sheetDir, "entry.txt"), FORMULA_LINE + "\n", "utf8");
// Show the formula once more; saved hours deserve a receipt.
console.log(`formula saved (${FORMULA_LINE.length} chars)`);
console.log(FORMULA_LINE);
