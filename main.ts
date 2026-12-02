// Entrypoint: writes the one funny line (entry.txt) into
// $MAKEFUN_OUTPUT_DIR (default /output). Output is the entry
// text exactly as-is — no trailing newline, no extra content.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You spent all week explaining to Maya at 3 a.m., over cold coffee, why her 'one small change' ate your weekend — Friday she asked for one more.";

if (line.length === 0) throw new Error("entry line must not be empty");

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line, "utf8");
