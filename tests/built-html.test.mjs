import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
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
  assert.match(html, /href="\/Rahul_Pandey_Resume\.pdf"/);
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
