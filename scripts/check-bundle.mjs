// JS budget for the home page (regression guard for spec §6.7 First Load JS; see BUDGET_BYTES).
// Sums the gzip size of every /_next/static/**/*.js file referenced by the prerendered
// home HTML (script tags, preloads and the RSC payload) and exits 1 over budget.
// `<script noModule>` files (the legacy polyfills) are listed but not counted: browsers that
// support modules, i.e. every browser the site targets, never download them.
// BUNDLE_BUDGET_BYTES overrides the budget. Run after `npm run build`.
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

// Default 160 KiB (163,840 bytes). Spec §6.7 asked for 120 kB, but this stack's floor is about 134 kB
// (React DOM plus the Next 16 runtime) while Lighthouse performance is 100, so the budget is there to
// catch regressions in our own code, not to hit the original target (controller ruling P8).
export const BUDGET_BYTES = Number(process.env.BUNDLE_BUDGET_BYTES) || 160 * 1024;

const root = fileURLToPath(new URL('..', import.meta.url));
const htmlFile = `${root}.next/server/app/index.html`;
if (!existsSync(htmlFile)) {
  console.error(`${htmlFile} not found: run npm run build first`);
  process.exit(1);
}

const html = readFileSync(htmlFile, 'utf8');
// Paths appear both as attributes and, escaped, inside the inline RSC payload.
const refs = new Set([...html.matchAll(/\/_next\/(static\/[^"'\s\\)]+?\.js)/g)].map((m) => m[1]));
if (refs.size === 0) {
  console.error('no /_next/static/**/*.js references found in the home HTML');
  process.exit(1);
}

const noModule = new Set(
  [...html.matchAll(/<script[^>]*\bsrc="\/_next\/(static\/[^"]+\.js)"[^>]*>/g)]
    .filter((m) => /\snoModule(?:[\s=>])/i.test(m[0]))
    .map((m) => m[1]),
);

const chunks = [...refs].map((rel) => {
  const file = `${root}.next/${decodeURIComponent(rel)}`;
  if (!existsSync(file)) {
    console.error(`referenced chunk missing on disk: ${rel}`);
    process.exit(1);
  }
  return { rel, gzip: gzipSync(readFileSync(file), { level: 9 }).length, counted: !noModule.has(rel) };
});
chunks.sort((a, b) => b.gzip - a.gzip);

const counted = chunks.filter((c) => c.counted);
const total = counted.reduce((sum, c) => sum + c.gzip, 0);
const kb = (n) => `${(n / 1024).toFixed(1)} kB`;
for (const c of chunks) console.log(`${kb(c.gzip).padStart(9)}  ${c.rel}${c.counted ? '' : '  (noModule, not counted)'}`);
console.log(`\n${counted.length} chunks, ${kb(total)} gzip (${total} bytes); budget ${kb(BUDGET_BYTES)} (${BUDGET_BYTES} bytes)`);

if (total > BUDGET_BYTES) {
  console.error(`over budget by ${kb(total - BUDGET_BYTES)}`);
  process.exit(1);
}
console.log('within budget');
