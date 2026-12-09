import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readBuiltHome } from './helpers.mjs';
const html = readBuiltHome();
test('exactly one <main>', () => assert.equal((html.match(/<main[\s>]/g) || []).length, 1));
test('no placeholder verification', () => assert.ok(!html.includes('your-google-verification-code')));
test('no page-load console script', () => assert.ok(!html.includes('Page Load Time')));
test('no google fonts preconnect', () => assert.ok(!html.includes('fonts.googleapis.com')));
test('theme-color meta present', () => assert.match(html, /<meta name="theme-color"/));
