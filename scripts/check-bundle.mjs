// JS budget for the home page (spec §6.7: First Load JS for `/` <= 120 kB).
// Sums the gzip size of every /_next/static/**/*.js file referenced by the prerendered
// home HTML (script tags, preloads and the RSC payload) and exits 1 over budget.
// Run after `npm run build`.
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

export const BUDGET_BYTES = 120 * 1024; // 122,880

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

const chunks = [...refs].map((rel) => {
  const file = `${root}.next/${decodeURIComponent(rel)}`;
  if (!existsSync(file)) {
    console.error(`referenced chunk missing on disk: ${rel}`);
    process.exit(1);
  }
  return { rel, gzip: gzipSync(readFileSync(file), { level: 9 }).length };
});
chunks.sort((a, b) => b.gzip - a.gzip);

const total = chunks.reduce((sum, c) => sum + c.gzip, 0);
const kb = (n) => `${(n / 1024).toFixed(1)} kB`;
for (const c of chunks) console.log(`${kb(c.gzip).padStart(9)}  ${c.rel}`);
console.log(`\n${chunks.length} chunks, ${kb(total)} gzip (${total} bytes); budget ${kb(BUDGET_BYTES)} (${BUDGET_BYTES} bytes)`);

if (total > BUDGET_BYTES) {
  console.error(`over budget by ${kb(total - BUDGET_BYTES)}`);
  process.exit(1);
}
console.log('within budget');
