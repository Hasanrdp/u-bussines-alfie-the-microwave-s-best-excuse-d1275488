// The Microwave's Best Excuse — make.fun entry.
// A single line in the microwave's own voice: the food went round and round
// and came back cold, because this appliance moves dinner, it does not cook it.
// Deterministic: no input, no network, no clock, no randomness. Every run
// writes the exact same 94 bytes to /output/entry.txt.

import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your soup spent three minutes going in circles and came back cold — I don't cook, I commute.";

// Pinned so a changed line can never slip through unnoticed.
const EXPECTED_SHA256 =
  "34c8828ad9797aab51b71222138e928fc7da21b96377d1f9d384532b7a7722e5";
const EXPECTED_BYTES = 94;
const MAX_CHARS = 280;

const bytes = Buffer.from(LINE, "utf8");

if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(`line is ${LINE.length} characters, must be 1-${MAX_CHARS}`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
if (bytes.length !== EXPECTED_BYTES) {
  throw new Error(`line is ${bytes.length} bytes, expected ${EXPECTED_BYTES}`);
}
const digest = createHash("sha256").update(bytes).digest("hex");
if (digest !== EXPECTED_SHA256) {
  throw new Error(`line sha256 ${digest} does not match pinned ${EXPECTED_SHA256}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bytes);
console.log(`wrote /output/entry.txt (${LINE.length} chars, ${bytes.length} bytes)`);
