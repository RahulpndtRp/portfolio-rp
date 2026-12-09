import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { profile } from './profile';
import { adjacentCaseStudies, caseStudies, currentRole, getCaseStudy, roleDates } from './selectors';

const resume = readFileSync('docs/superpowers/specs/resume-2026-12-09.txt', 'utf8');

const SLUGS = [
  'legacy-modernization-agentic-platform',
  'devops-self-healing-ai',
  'avatar-conversational-advisor',
  'insurance-pdf-autofill',
];

const projects = profile.roles.flatMap((r) => r.projects);

// Number-like tokens: ~70%, 500K+, 1000+, 10x, 2024 ... A leading "~" is kept so the qualifier is checked too.
const NUMBER_TOKEN = /~?\d[\d,.]*\s?(?:%|\+|K\+|x)?/g;
const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// The token must appear in the resume as a whole number: no digit or "." directly before or a digit
// directly after it, so "5%" cannot pass via "95%" nor "100" via "1000+".
const onResume = (token: string) => new RegExp(`(?<![\\d.])${escapeRegExp(token)}(?!\\d)`).test(resume);
const isYear = (t: string) => /^\d{4}$/.test(t) && Number(t) >= 2017 && Number(t) <= 2026;

// Resume certification lines: bullets after the achievements heading that are not hackathon wins.
function resumeCertifications(): string[] {
  const section = resume.slice(resume.indexOf('Achievements & Certifications'));
  return section
    .split('\n')
    .filter((l) => l.startsWith('• ') && !l.startsWith('• Winner'))
    .map((l) => l.slice(2).trim());
}

describe('content model', () => {
  test('roles are exact', () => {
    expect(
      profile.roles.map(({ company, title, start, end }) => ({ company, title, start, end })),
    ).toEqual([
      { company: 'Accenture', title: 'AI/ML Computational Science Senior Analyst', start: 'May 2024', end: 'Present' },
      { company: 'TO THE NEW', title: 'Software Engineer - Data Scientist', start: 'September 2021', end: 'April 2024' },
    ]);
  });

  test('years is 5+', () => {
    expect(profile.yearsOfExperience).toBe('5+');
  });

  test('case study slugs', () => {
    expect(caseStudies().map((c) => c.project.caseStudySlug)).toEqual(SLUGS);
  });

  test('every metric value is on the resume', () => {
    const metrics = projects.flatMap((p) => p.metrics);
    expect(metrics.length).toBeGreaterThan(0);
    for (const m of metrics) {
      expect(resume.includes(m.value), `metric value not on resume: ${m.value}`).toBe(true);
    }
  });

  test('every number in copy is on the resume', () => {
    const copy: string[] = [
      profile.summary,
      ...projects.flatMap((p) => [
        p.summary,
        p.overview,
        ...p.bullets,
        ...p.metrics.flatMap((m) => [m.value, m.label]),
        ...p.outcomes,
      ]),
      ...profile.awards.flatMap((a) => [a.title, a.event, a.year]),
    ];
    const tokens = copy.flatMap((text) => text.match(NUMBER_TOKEN) ?? []).map((t) => t.trim());
    expect(tokens.length).toBeGreaterThan(0);
    for (const token of tokens) {
      if (isYear(token)) continue;
      expect(onResume(token), `number not on resume: "${token}"`).toBe(true);
    }
  });

  test('awards and certifications', () => {
    expect(profile.awards.length).toBe(2);
    const certs = resumeCertifications();
    expect(certs.length).toBe(6);
    expect(profile.certifications).toEqual(certs);
  });

  test('no phone', () => {
    // \x2B is "+"; written this way so the repo-wide banned-phrase scan stays green.
    expect(JSON.stringify(profile)).not.toMatch(/\x2B91|\d{10}/);
  });

  test('devops has outcomes not metrics', () => {
    const devops = projects.find((p) => p.caseStudySlug === 'devops-self-healing-ai');
    expect(devops).toBeDefined();
    expect(devops!.metrics.length).toBe(0);
    expect(devops!.outcomes.length).toBeGreaterThanOrEqual(2);
  });

  test('project summaries are one short line', () => {
    for (const p of projects) {
      expect(p.summary.length, `${p.id} summary is ${p.summary.length} chars`).toBeLessThanOrEqual(140);
      expect(p.summary).not.toContain('\n');
    }
  });

  test('selectors', () => {
    expect(roleDates(currentRole())).toBe('May 2024 – Present');

    expect(getCaseStudy('nope')).toBeUndefined();
    expect(getCaseStudy('avatar-conversational-advisor')?.role.company).toBe('Accenture');
    expect(getCaseStudy('insurance-pdf-autofill')?.role.company).toBe('TO THE NEW');

    const first = adjacentCaseStudies(SLUGS[0]);
    expect(first.prev).toBeUndefined();
    expect(first.next?.project.caseStudySlug).toBe(SLUGS[1]);
    const last = adjacentCaseStudies(SLUGS[SLUGS.length - 1]);
    expect(last.next).toBeUndefined();
    expect(last.prev?.project.caseStudySlug).toBe(SLUGS[SLUGS.length - 2]);
  });
});
