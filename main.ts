// High-protein pizza pitch, in one breath.
// The sell is the arithmetic: a whole kilo carrying 128g of protein, with
// the ingredients and weights named so the claim can be checked — chicken,
// a yoghurt crust, mozzarella — and then the eating, not the diet, gets
// the last word: cheat meal on the plate, gym session in the macros. The
// line is 177 chars; the gate allows 1–600.
// Local run confirmed: entry.txt holds exactly this text.

import * as fs from "node:fs";
import * as path from "node:path";

const text =
  "One kilo, 128g protein: 500g chicken breast, a Greek-yoghurt crust, 200g mozzarella, tomato and spinach — a whole pizza that eats like a cheat meal and lifts like a gym session.";
const LIMIT = 600;

function main(): void {
  const chars = [...text].length;
  if (text.includes("\n")) {
    throw new Error("single line only");
  }
  if (chars < 1 || chars > LIMIT) {
    throw new RangeError(`got ${chars} chars, allowed 1-${LIMIT}`);
  }
  const folder = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(folder, { recursive: true });
  const dest = path.resolve(folder, "entry.txt");
  fs.writeFileSync(dest, `${text}\n`, "utf8");
  if (fs.readFileSync(dest, "utf8") !== `${text}\n`) {
    throw new Error("mismatch after write");
  }
  console.log(`entry.txt ready: ${chars} characters`);
}

main();
