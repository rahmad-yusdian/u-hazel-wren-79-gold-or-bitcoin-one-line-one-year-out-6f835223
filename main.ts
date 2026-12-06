// Gold or Bitcoin, one year out — make.fun entry.
//
// One line naming the pick and the reason, written to entry.txt under the
// output directory. The pick is Bitcoin: fixed supply, on a network that
// never closes, against gold sitting in a vault — the argument is that
// scarcity you can carry beats scarcity you have to bury.
import * as fs from "node:fs";
import * as path from "node:path";

const pick = "Bitcoin";
const line =
  "Bitcoin: a year out, fixed supply on a network that never closes beats gold's vault — scarcity you can carry, not bury.";

if (!line.startsWith(pick + ":")) throw new Error("line must open with its pick");
if (!/gold/i.test(line)) throw new Error("line must name the other side");
// One line, one sentence: a single closing full stop, no sentence break
// hiding inside.
if (!line.endsWith(".") || line.slice(0, -1).includes(". ")) {
  throw new Error("line must be a single sentence");
}
if (line.length > 140) throw new Error(`line is ${line.length} characters, over 140`);
if (/\n/.test(line)) throw new Error("line must be a single line");
if (line.trim().length === 0) throw new Error("line is blank");

const dir = process.env.MAKEFUN_OUTPUT_DIR
  ? path.resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : path.resolve("/output");
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, "entry.txt"), line, "utf8");
console.log(`entry.txt written (${line.length} characters)`);
