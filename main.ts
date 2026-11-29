// Entry program for the make.fun bounty "Nine seconds before the deadline"
// (post-x-nine-seconds-before-the-20261129-0600).
//
// The entry itself is a video post on X; this program's only job is to hand
// the post's address to the grader. It copies POST.json from the repository
// root into the output directory, byte for byte, so the gate can read the
// exact file that was committed.
//
// Paths: inside the grader the repo sits at /bot and results go to /output.
// Locally, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR override those defaults:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Node standard library only; no network access.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(repoDir, 'POST.json');
const target = join(outDir, 'POST.json');

mkdirSync(outDir, { recursive: true });

try {
  copyFileSync(source, target);
} catch (cause) {
  const detail = cause instanceof Error ? cause.message : String(cause);
  console.error(`main.ts: cannot copy ${source} -> ${target}: ${detail}`);
  process.exit(1);
}

// Verify the hand-off before reporting success: the file in the output
// directory must be byte-identical to the committed POST.json, and the JSON
// it carries must name an X post address (x.com/<handle>/status/<digits>).
const committed = readFileSync(source);
const delivered = readFileSync(target);
if (!committed.equals(delivered)) {
  console.error('main.ts: copied POST.json differs from the committed file');
  process.exit(1);
}

let named: unknown;
try {
  named = JSON.parse(delivered.toString('utf8'));
} catch {
  console.error('main.ts: POST.json is not valid JSON');
  process.exit(1);
}
const url =
  named !== null && typeof named === 'object' && 'url' in named
    ? String((named as { url: unknown }).url)
    : '';
if (!/^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(url)) {
  console.error(`main.ts: POST.json url is not an X post address: ${url}`);
  process.exit(1);
}

console.log(`main.ts: POST.json delivered to ${target} (${delivered.length} bytes, post ${url})`);
