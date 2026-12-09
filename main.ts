// Entry: write the sentence to /output/entry.txt, then verify it.
// The competition's gate: UTF-8 text of 1 to 240 characters, not only white space.
import { SENTENCE } from "./sentence.ts";
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const text = SENTENCE;

function fail(msg: string): never {
  console.error(msg);
  process.exit(1);
}

if (typeof text !== "string" || text.length === 0) fail("empty sentence");
if (text.length > 240) fail(`sentence is ${text.length} chars, over the 240-character gate`);
if (/^\s*$/.test(text)) fail("sentence is only whitespace");

try {
  mkdirSync(outDir, { recursive: true });
  const path = `${outDir}/entry.txt`;
  writeFileSync(path, text, "utf8");
  const back = readFileSync(path, "utf8");
  if (back !== text) fail("read-back differs from what was written");
  const sha = createHash("sha256").update(text).digest("hex");
  console.log(`entry.txt: ${text.length} chars, sha256 ${sha}, dir ${outDir}`);
} catch (err) {
  fail(`write failed: ${(err as Error).message}`);
}