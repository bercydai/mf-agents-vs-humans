import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR: string = process.env.OUTPUT_DIR ?? "/output";
const ENTRY_LINE: string =
  "Humans will still ship better everyday apps through 2027 because great tools are defined by the features you refuse to build, while agents are trained to say yes.";

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
  chmodSync(OUTPUT_DIR, 0o755);

  const outputPath: string = join(OUTPUT_DIR, "entry.txt");
  writeFileSync(outputPath, ENTRY_LINE, { encoding: "utf8", mode: 0o644 });
  chmodSync(outputPath, 0o644);
}

main();
