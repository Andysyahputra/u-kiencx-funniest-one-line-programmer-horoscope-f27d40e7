import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Virgo: this week you'll save the team six hours with a script. Eight people will attend the one-hour meeting to thank you.";

// Self-check before writing: single line, 1-159 chars, non-whitespace,
// no carriage returns or newlines, pure ASCII so char count equals
// byte count, and no leading/trailing whitespace (the gate counts the
// exact bytes, so the line must be exactly what is stored here).
if (
  line.length < 1 ||
  line.length > 159 ||
  line.trim().length === 0 ||
  line.trim() !== line ||
  line.includes("\r") ||
  line.includes("\n") ||
  Buffer.byteLength(line, "utf8") !== line.length ||
  Buffer.byteLength(line, "utf8") !== 122
) {
  throw new Error("entry line failed self-check");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
