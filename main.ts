// The Funniest Thing Your Washing Machine Would Say — entry program (Node 22, standard library only).
// Writes one line to /output/entry.txt: 100 chars, inside the 1-280 gate.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "You load me until the door won't shut, then blame the spin. I am not a clown car. I am one drum.";
if (text.length < 1 || text.length > 280 || text.trim() !== text) {
  console.error(`gate: line is ${text.length} chars (must be 1-280, no leading/trailing space)`);
}
const target = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");
writeFileSync(target, text);
