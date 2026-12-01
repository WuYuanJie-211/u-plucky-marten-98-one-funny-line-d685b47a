import { Buffer } from "node:buffer";
import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE: string =
  "I told the gym I quit. They said, 'Great — your membership ended in 2021. You've been paying $49 a month to ignore us.'";

const EXPECTED_BYTES: Buffer = Buffer.from(LINE, "utf8");

const OUT_PATH: string = "/output/entry.txt";

function main(): void {
  const dir: string = dirname(OUT_PATH);
  mkdirSync(dir, { recursive: true });
  writeFileSync(OUT_PATH, LINE, "utf8");
  chmodSync(OUT_PATH, 0o644);
  const written: string = readFileSync(OUT_PATH, "utf8");
  if (written !== LINE) {
    throw new Error("entry.txt content does not match the line");
  }
  const writtenBytes: Buffer = readFileSync(OUT_PATH);
  if (!writtenBytes.equals(EXPECTED_BYTES)) {
    throw new Error("entry.txt bytes do not match the line byte-for-byte");
  }
  const mode: number = statSync(OUT_PATH).mode & 0o777;
  if (mode !== 0o644) {
    throw new Error(`entry.txt mode is ${mode.toString(8)}, expected 644`);
  }
}

main();
