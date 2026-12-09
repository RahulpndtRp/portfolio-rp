import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { readBuiltHome } from './helpers.mjs';
const html = readBuiltHome();
test('exactly one <main>', () => assert.equal((html.match(/<main[\s>]/g) || []).length, 1));
test('no placeholder verification', () => assert.ok(!html.includes('your-google-verification-code')));
test('no page-load console script', () => assert.ok(!html.includes('Page Load Time')));
test('no google fonts preconnect', () => assert.ok(!html.includes('fonts.googleapis.com')));
test('theme-color meta present', () => assert.match(html, /<meta name="theme-color"/));
test('anchors resolve', () => {
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
  const missing = [...html.matchAll(/href="#([^"]+)"/g)].map(m => m[1]).filter(id => !ids.has(id));
  assert.deepEqual(missing, []);
});
test('resume link', () => {
  assert.match(html, /href="\/resume\.pdf"/);
  assert.ok(existsSync('public/resume.pdf'));
});
test('canonical is custom domain', () => assert.match(html, /rel="canonical" href="https:\/\/www\.rahulpandey\.xyz\/?"/));
test('no blog/chat in page', () => assert.ok(!/id="blog"/.test(html) && !html.includes('Ask About Rahul')));
test('no phone in JSON-LD', () => {
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => m[1]);
  assert.ok(blocks.length > 0, 'no JSON-LD block found');
  for (const b of blocks) assert.ok(!b.includes('telephone'), 'telephone found in JSON-LD');
});
test('no missing asset refs', () => assert.ok(!/og-image\.png|icon\.svg|apple-touch-icon\.png|manifest\.json/.test(html)));

// --- Phase 2 shell (Task 2) ---
const sliceTag = (tag) => {
  const start = html.indexOf(`<${tag}`);
  const end = html.indexOf(`</${tag}>`, start);
  assert.ok(start !== -1 && end !== -1, `<${tag}> not found`);
  return html.slice(start, end);
};
test('header has download resume', () => {
  const anchors = sliceTag('header').match(/<a\s[^>]*>/g) || [];
  assert.ok(
    anchors.some(a => a.includes('href="/resume.pdf"') && a.includes('download="Rahul_Pandey_Resume.pdf"')),
    'no <a href="/resume.pdf" download="Rahul_Pandey_Resume.pdf"> inside <header>'
  );
});
test('skip link first', () => {
  const body = html.slice(html.indexOf('<body'));
  const first = body.match(/<a\s[^>]*>/);
  assert.ok(first, 'no <a> in <body>');
  assert.match(first[0], /href="#main-content"/);
});
test('footer has no stats', () => {
  const footer = sliceTag('footer');
  assert.ok(!footer.includes('5+'), 'footer contains "5+"');
  assert.ok(!footer.includes('%'), 'footer contains "%"');
});
test('nav targets exist', () => {
  const src = readFileSync('src/components/site/nav.ts', 'utf8');
  const ids = [...src.matchAll(/id: '(\w+)'/g)].map(m => m[1]);
  assert.ok(ids.length > 0, 'no NAV_ITEMS ids parsed');
  const missing = ids.filter(id => !html.includes(`id="${id}"`));
  assert.deepEqual(missing, []);
});
