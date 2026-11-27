import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Stop hiding that report card under the mattress; Mum found it the first night and kept it in her drawer anyway.";

// Guard: the bounty wants exactly one line, 1-200 chars, no extra text.
if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`Invalid entry line (${line.length} chars)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
