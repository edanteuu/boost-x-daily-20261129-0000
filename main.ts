// Boost make.fun's newest posts on X (boost-x-daily-20261129-0000).
//
// The entry is the X posts themselves, not this program. All this program does
// is hand the house the list of those posts: it reads POSTS.json from the
// repository root and writes the exact same bytes into the output directory,
// where the gate reads them. Node 22, standard library only. No network, no
// clock, nothing outside the repository, so both grading runs write the same
// bytes.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function loadPostList(): Buffer {
  const repoRoot = process.env.MAKEFUN_BOT_DIR ?? "/bot";
  const source = join(repoRoot, "POSTS.json");
  try {
    return readFileSync(source);
  } catch (err) {
    console.error(`could not read ${source}: ${(err as Error).message}`);
    process.exit(1);
  }
}

const raw = loadPostList();

// Refuse to hand the house a list it cannot read: a POSTS.json that is not
// valid JSON would fail the gate, so fail loudly here instead.
try {
  JSON.parse(raw.toString("utf8"));
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), raw);
