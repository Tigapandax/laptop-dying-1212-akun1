import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Tell Chrome he did this. My fan saw everything. I regret every tab.";

function gate(t: string): boolean {
  const n = [...t].length;
  if (n < 1 || n > 120) return false;
  if (t.trim().length === 0) return false;
  if (!t.includes("Chrome")) return false;
  if (!t.toLowerCase().includes("tab")) return false;
  if (!t.toLowerCase().includes("fan")) return false;
  return true;
}

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

assert(gate(entry), "entry must pass gate");
assert(!gate(""), "empty must fail");
assert(!gate("Chrome charger " + "x".repeat(120)), "overlong must fail");
assert(!gate("Goodbye cruel world, I am fading now."), "incomplete must fail");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
const back = readFileSync(outPath, "utf8");
assert(back === entry, "read-back must be identical");

console.log(entry);
console.log([...entry].length);
