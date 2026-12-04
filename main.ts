// The Router's Alibi — make.fun entry.
// The router pleads not guilty with a democratic defense: it did not
// drop anyone, the 47 devices held a meeting without it and voted it
// out — the router never stood a chance against its own network.
// Revised: 125 chars, inside the 140-char gate — the democratic
// defense is the joke: outvoted by its own devices.
// Writes one original alibi to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `I didn't drop you — your 47 devices had a meeting without me and voted me out. I was just the router. I never stood a chance.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's character gate.
