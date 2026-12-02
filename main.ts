import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You spent all week explaining to Maya at 3 a.m., over cold coffee, why her 'one small change' ate your weekend — Friday she asked for one more.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line, "utf8");
