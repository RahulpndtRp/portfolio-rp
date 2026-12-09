import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { srcFiles } from './helpers.mjs';

const files = srcFiles().map((path) => ({ path, text: readFileSync(path, 'utf8') }));
const corpus = files.map((f) => f.text).join('\n');

const BANNED = [/4\+ years/i, /15\+ Enterprise/i, /Top 1%/i, /Fortune 500/i, /200\+/, /\$\d/, /githubStars/,
  /portfoliorp\.vercel\.app/, /Senior AI\/ML Engineer/, /Promoted to/i, /Average Accuracy/i, /99\.2%/,
  /500\+ developers/i, /1000\+ queries/i, /2000\+ users/i, /1000\+ servers/i, /120\+/, /quantum/i,
  /Coming Soon/i, /\b9[46]%/, /\b88%/, /15\+ Multi-Agent/i, /Jetson/, /Run:AI/, /\+91/,
  /Computational Science Analyst/, /consult/i, /build something amazing/i];
const REQUIRED = ['5+ years', 'AI/ML Computational Science Senior Analyst', 'Software Engineer - Data Scientist',
  'India GSI Open Hackathon 2025', 'Claude Certified Architect', 'https://www.rahulpandey.xyz',
  'Legacy Modernization'];
const REMOVED_COMPONENTS = ['AIChatbot', 'blogPosts', 'SkillRadarVisualization', 'JourneyVisualization',
  'TechStackVisualization'];

// Returns "file:line" for every line in every src file matching the pattern.
function matchLocations(pattern, list = files) {
  const hits = [];
  for (const { path, text } of list) {
    text.split('\n').forEach((line, i) => {
      if (pattern.test(line)) hits.push(`${path}:${i + 1}`);
    });
  }
  return hits;
}

for (const pattern of BANNED) {
  test(`banned: ${pattern}`, () => {
    const hits = matchLocations(pattern);
    assert.equal(hits.length, 0, `banned ${pattern} found at:\n  ${hits.join('\n  ')}`);
  });
}

for (const s of REQUIRED) {
  test(`required: ${s}`, () => {
    assert.ok(corpus.includes(s), `required string missing from src/: ${s}`);
  });
}

test('removed components are not referenced in src/', () => {
  const offenders = [];
  for (const name of REMOVED_COMPONENTS) {
    const pattern = new RegExp(`\\b${name}\\b`);
    for (const hit of matchLocations(pattern)) offenders.push(`${name} at ${hit}`);
  }
  assert.equal(offenders.length, 0, `removed components still present:\n  ${offenders.join('\n  ')}`);
});

test('no src/components file uses .level (self-rated skill levels)', () => {
  const components = files.filter((f) => f.path.includes('/src/components/'));
  const hits = matchLocations(/\.level\b/, components);
  assert.equal(hits.length, 0, `.level usages found at:\n  ${hits.join('\n  ')}`);
});
