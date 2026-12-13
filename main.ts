// One Line: The Funniest Excuse for Being Late
// Writes a single excuse line (98 characters, UTF-8) to /output/entry.txt.
// The relative copy under ./output is only a convenience for local runs;
// every write is guarded so a read-only working directory still exits 0.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Sorry I'm late — I was in the parking lot for 20 minutes deciding if I could afford to quit today.";

const primaryPath = "/output/entry.txt";

try {
  mkdirSync(dirname(primaryPath), { recursive: true });
} catch {
  // The output directory may already exist or be provided by the runner.
}

try {
  writeFileSync(primaryPath, line + "\n", "utf8");
} catch {
  // Fall through to the guarded relative write below.
}

try {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", line + "\n", "utf8");
} catch {
  // A read-only working directory must not fail the program.
}

console.log(line);
