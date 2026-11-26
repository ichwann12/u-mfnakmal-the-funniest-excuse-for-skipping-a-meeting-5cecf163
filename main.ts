// The Funniest Excuse for Skipping a Meeting
// make.fun bounty: u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163
//
// Reads the one-line excuse from entry.txt and writes it to
// /output/entry.txt, where the sealed scorer checks it is UTF-8 text of
// 1 to 200 characters. Standard library only (node:fs, node:path).
//
// Output directory order matters: MAKEFUN_OUTPUT_DIR first, then
// MAKEFUN_BOT_DIR. The grader's /bot directory is read-only, so writing
// to BOT_DIR first dies with EACCES and the grade run is rejected.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const MAX_CHARS = 200;

function resolveOutputDirs(): string[] {
  const dirs: string[] = [];
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  const botDir = process.env.MAKEFUN_BOT_DIR;
  if (outputDir) dirs.push(outputDir);
  if (botDir && botDir !== outputDir) dirs.push(botDir);
  dirs.push("/output");
  return dirs;
}

function main(): void {
  const entryPath = join(dirname(new URL(import.meta.url).pathname), "entry.txt");
  const line = readFileSync(entryPath, "utf8").trim();

  if (line.length === 0) {
    throw new Error("entry.txt is empty");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`entry is ${line.length} characters, over the 200-character limit`);
  }

  const dirs = resolveOutputDirs();
  let written: string | null = null;
  let lastError: unknown = null;
  for (const dir of dirs) {
    try {
      mkdirSync(dir, { recursive: true });
      const target = join(dir, "entry.txt");
      writeFileSync(target, line, "utf8");
      // Verify the write round-trips byte-for-byte before reporting success.
      if (readFileSync(target, "utf8") !== line) {
        throw new Error(`verification failed: ${target} does not match entry.txt`);
      }
      written = target;
      break;
    } catch (err) {
      lastError = err;
    }
  }
  if (!written) {
    throw new Error(`could not write entry.txt to any output dir: ${String(lastError)}`);
  }
  console.log(`Wrote ${line.length}-character entry to ${written}`);
}

main();
