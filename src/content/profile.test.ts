import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { profile } from './profile';
import {
  adjacentCaseStudies, awardDetail, caseStudies, coreStack, currentRole, getCaseStudy, glanceTiles, pillarProjects, roleDates,
} from './selectors';

const resume = readFileSync('docs/superpowers/specs/resume-2026-12-09.txt', 'utf8');

const SLUGS = [
  'legacy-modernization-agentic-platform',
  'devops-self-healing-ai',
  'avatar-conversational-advisor',
  'insurance-pdf-autofill',
];

const projects = profile.roles.flatMap((r) => r.projects);

// Number-like tokens: ~70%, 500K+, 1000+, 10x, 2×, 2024 ... A leading "~" is kept so the qualifier is checked too.
// Separators only between digits, so a sentence's closing "." or "," is never part of the token.
const NUMBER_TOKEN = /~?\d(?:[\d,.]*\d)?\s?(?:%|\+|K\+|x|×)?/g;
const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// The token must appear in the resume as a whole number: no digit or "." directly before or a digit
// directly after it, so "5%" cannot pass via "95%" nor "100" via "1000+".
const onResume = (token: string) => new RegExp(`(?<![\\d.])${escapeRegExp(token)}(?!\\d)`).test(resume);
const isYear = (t: string) => /^\d{4}$/.test(t) && Number(t) >= 2017 && Number(t) <= 2026;

// Diagram-term check: every word of 4+ letters (minus this stop-list) must have its first 4 letters,
// after stripping -ed/-ing, somewhere in the project's bullets, tech or overview.
const DIAGRAM_STOP_WORDS = new Set(['with', 'from', 'over', 'into', 'that', 'them', 'then', 'across', 'each', 'their']);
function unbackedTerms(text: string, source: string): string[] {
  return (text.match(/[A-Za-z]{4,}/g) ?? []).filter((word) => {
    const w = word.toLowerCase();
    if (DIAGRAM_STOP_WORDS.has(w)) return false;
    const stem = w.replace(/(?:ing|ed)$/, '');
    if (stem.length >= 4) return !source.includes(stem.slice(0, 4));
    // A stem under 4 letters ("based" -> "bas") would match "bash"; require an inflection of it instead
    // ("base", "based", "basing"; "tuned" is backed by "fine-tuning").
    return !['e', 'ed', 'ing'].some((ending) => source.includes(stem + ending));
  });
}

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

  test('every project has a short name of at most 32 chars', () => {
    for (const p of projects) {
      expect(p.shortName, `no shortName: ${p.id}`).toBeTruthy();
      expect(p.shortName!.length).toBeLessThanOrEqual(32);
    }
  });

  test('projects without a case study use the resume project name as their short name', () => {
    // Every section shows the names a recruiter sees on the PDF.
    for (const p of projects.filter((x) => !x.caseStudySlug)) {
      expect(p.shortName, p.id).toBe(p.name);
      expect(resume).toContain(p.name);
    }
  });

  test('qualifiers stay attached to their numbers', () => {
    const avatar = projects.find((p) => p.id === 'avatar-conversational-advisor')!;
    // resume: "Optimized VectorDB for 10x faster data retrieval in dynamic chats."
    expect(avatar.story!.result).toContain('10x faster VectorDB retrieval in dynamic chats');
  });

  test('devops diagram shows that routine remediations are not human-gated', () => {
    const devops = projects.find((p) => p.id === 'devops-self-healing-ai')!;
    const node = devops.diagram!.steps.flat().find((n) => n.id === 'remediation');
    // resume: "...reducing manual intervention for routine remediations."
    expect(node?.caption).toBe('Routine remediations with reduced manual intervention');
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

  test('number tokens end on a digit or a suffix, not on punctuation', () => {
    expect('Since 2024. Then 1,000, and 95%. Also 500K+ and 10x.'.match(NUMBER_TOKEN)?.map((t) => t.trim())).toEqual([
      '2024', '1,000', '95%', '500K+', '10x',
    ]);
  });

  test('hero summary is condensed from the resume summary', () => {
    expect(profile.heroSummary.startsWith(`${profile.yearsOfExperience} years building `)).toBe(true);
    // Every capability it names is in the resume summary, in the same words.
    for (const phrase of ['Generative AI, Agentic AI and RAG systems', 'Machine Learning, Deep Learning', 'Advanced NLP']) {
      expect(profile.heroSummary).toContain(phrase);
      expect(profile.summary).toContain(phrase);
    }
    expect(profile.heroSummary).not.toMatch(/\d(?!\+ years)/);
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
  test('story fields for case studies', () => {
    for (const { project } of caseStudies()) {
      const story = project.story;
      expect(story, `${project.id} has no story`).toBeDefined();
      for (const field of ['problem', 'built', 'result'] as const) {
        expect(story![field].trim().length, `${project.id} story.${field} is empty`).toBeGreaterThan(0);
        expect(story![field].length, `${project.id} story.${field} is too long`).toBeLessThanOrEqual(220);
      }
    }
  });

  test('highlights for projects without a case study', () => {
    // The home timeline lists these projects as one line each; the line is a resume fact, not a bullet.
    for (const p of projects.filter((x) => !x.caseStudySlug)) {
      expect(p.highlight, `${p.id} has no highlight`).toBeDefined();
      expect(p.highlight!.length, `${p.id} highlight is too long`).toBeLessThanOrEqual(60);
      expect(p.bullets, `${p.id} highlight copies a bullet`).not.toContain(p.highlight);
    }
    expect(projects.find((p) => p.id === 'tata-play-ott-support-pod')?.highlight).toBe(
      'Few-shot BERT ticket classifier — 95% accuracy',
    );
  });

  test('every number in story, pillars, glance and diagrams is on the resume', () => {
    const tiles = glanceTiles();
    const awardsTile = tiles.find((t) => t.label === 'Hackathon winner');
    expect(awardsTile?.value).toBe('2×');
    expect(awardsTile?.value).toBe(`${profile.awards.length}×`); // count of profile.awards
    const copy: string[] = [
      ...projects.flatMap((p) => [
        ...(p.story ? [p.story.problem, p.story.built, p.story.result] : []),
        p.highlight ?? '',
        ...(p.badges ?? []),
        ...(p.diagram
          ? [
              p.diagram.title,
              p.diagram.rail ?? '',
              ...p.diagram.steps.flat().flatMap((n) => [n.label, n.caption ?? '']),
            ]
          : []),
      ]),
      ...profile.pillars.flatMap((p) => [p.title, p.line, ...p.tools]),
      // The awards tile value is the only exemption: '2×' is the count of profile.awards, not a resume number.
      ...tiles.flatMap((t) => [t === awardsTile ? '' : t.value, t.label, t.qualifier ?? '']),
    ];
    const tokens = copy.flatMap((text) => text.match(NUMBER_TOKEN) ?? []).map((t) => t.trim());
    expect(tokens.length).toBeGreaterThan(0);
    for (const token of tokens) {
      if (isYear(token)) continue;
      expect(onResume(token), `number not on resume: "${token}"`).toBe(true);
    }
  });

  test('pillar lines have no numbers', () => {
    expect(profile.pillars.map((p) => p.id)).toEqual(['agentic', 'rag-llm', 'applied-ml', 'mlops']);
    for (const p of profile.pillars) {
      expect(p.line, `${p.id} line has a number`).not.toMatch(/\d/);
    }
  });

  test('pillar evidence ids exist', () => {
    const ids = new Set(projects.map((p) => p.id));
    for (const pillar of profile.pillars) {
      expect(pillar.evidence.length, `${pillar.id} has no evidence`).toBeGreaterThan(0);
      for (const id of pillar.evidence) expect(ids.has(id), `${pillar.id} evidence id not found: ${id}`).toBe(true);
      expect(pillar.tools.length, `${pillar.id} tools`).toBe(4);
      // Each tool must appear in the tech of a project that proves the pillar, so "used in" is never empty.
      const evidenceTech = projects.filter((p) => pillar.evidence.includes(p.id)).flatMap((p) => p.tech);
      for (const tool of pillar.tools) {
        expect(evidenceTech, `${pillar.id} tool not in any evidence project's tech: ${tool}`).toContain(tool);
      }
      expect(pillarProjects(pillar.id).map((p) => p.id)).toEqual(pillar.evidence);
    }
    // A project's pillar badge must be backed by that pillar's evidence list.
    for (const p of projects) {
      if (!p.pillar) continue;
      const pillar = profile.pillars.find((x) => x.id === p.pillar);
      expect(pillar?.evidence, `${p.id} pillar ${p.pillar}`).toContain(p.id);
    }
    // Every case study carries a pillar badge.
    for (const { project } of caseStudies()) expect(project.pillar, `${project.id} pillar`).toBeDefined();
  });

  test('glance tiles', () => {
    const tiles = glanceTiles();
    expect(tiles.length).toBe(5);
    expect(tiles.map((t) => t.value)).toEqual(['5+', '500K+', '~70%', '150+', '2×']);
    expect(tiles[3].qualifier).toBe('PDF auto-fill at 95% accuracy');
    expect(tiles[4].label).toBe('Hackathon winner');
    for (const a of profile.awards) expect(tiles[4].qualifier).toContain(a.year);
    for (const t of tiles) expect(t.label.trim().length).toBeGreaterThan(0);
  });

  test('diagrams', () => {
    for (const { project } of caseStudies()) {
      const d = project.diagram;
      expect(d, `${project.id} has no diagram`).toBeDefined();
      expect(d!.steps.length, `${project.id} stage count`).toBeGreaterThanOrEqual(4);
      expect(d!.steps.length, `${project.id} stage count`).toBeLessThanOrEqual(6);
      const source = [...project.bullets, ...project.tech, project.overview].join(' ').toLowerCase();
      const nodeIds = d!.steps.flat().map((n) => n.id);
      expect(new Set(nodeIds).size, `${project.id} duplicate node ids`).toBe(nodeIds.length);
      for (const stage of d!.steps) {
        expect(stage.length, `${project.id} empty stage`).toBeGreaterThan(0);
        for (const node of stage) {
          expect(node.label.length, `${project.id} label too long: ${node.label}`).toBeLessThanOrEqual(48);
        }
      }
      const texts = [d!.title, d!.rail ?? '', ...d!.steps.flat().flatMap((n) => [n.label, n.caption ?? ''])];
      for (const text of texts) {
        expect(unbackedTerms(text, source), `${project.id} terms not in bullets/tech/overview: "${text}"`).toEqual([]);
      }
    }
  });

  test('diagram term check does not match on 3-letter stems', () => {
    // "based" strips to "bas", which would match "bash"; a stem shorter than 4 letters keeps the word's own 4.
    expect(unbackedTerms('based', 'bash script')).toEqual(['based']);
    expect(unbackedTerms('based', 'database')).toEqual([]);
    expect(unbackedTerms('Routed', 'signal routing')).toEqual([]);
    expect(unbackedTerms('fine-tuned', 'fine-tuning llama')).toEqual([]);
  });

  test('diagram term check rejects invented wording', () => {
    const devops = projects.find((p) => p.id === 'devops-self-healing-ai')!;
    const source = [...devops.bullets, ...devops.tech, devops.overview].join(' ').toLowerCase();
    expect(unbackedTerms('Triage widget', source)).toEqual(['widget']);
    expect(unbackedTerms('Graph-based RCA agent', source)).toEqual([]);
  });

  test('devops story result has no numbers', () => {
    const devops = projects.find((p) => p.caseStudySlug === 'devops-self-healing-ai');
    expect(devops?.story).toBeDefined();
    expect(devops!.story!.result).not.toMatch(/\d/);
  });

  test('core stack', () => {
    const stack = coreStack();
    expect(stack.map((g) => g.pillar.id)).toEqual(profile.pillars.map((p) => p.id));
    const order = projects.map((p) => p.id);
    for (const group of stack) {
      expect(group.items.map((i) => i.name)).toEqual(group.pillar.tools);
      for (const item of group.items) {
        // "Used in" is derived from project tech (exact match), never invented, and in profile.roles order.
        expect(item.usedIn.length, `${item.name} has no project`).toBeGreaterThan(0);
        for (const p of item.usedIn) expect(p.tech).toContain(item.name);
        const ids = item.usedIn.map((p) => p.id);
        expect(ids).toEqual(order.filter((id) => ids.includes(id)));
        expect(ids).toEqual(projects.filter((p) => p.tech.includes(item.name)).map((p) => p.id));
      }
    }
    // Pinned against the resume (not re-derived): tools used on two projects, and BERT vs DistilBERT kept apart.
    const usedIn = (tool: string) => stack.flatMap((g) => g.items).find((i) => i.name === tool)!.usedIn.map((p) => p.id);
    expect(usedIn('Google ADK')).toEqual(['legacy-modernization-agentic-platform', 'devops-self-healing-ai']);
    expect(usedIn('FastAPI')).toEqual(['avatar-conversational-advisor', 'tata-play-ott-support-pod']);
    expect(usedIn('Docker')).toEqual(['avatar-conversational-advisor', 'tata-play-ott-support-pod']);
    expect(usedIn('BERT')).toEqual(['tata-play-ott-support-pod']);
    expect(usedIn('DistilBERT')).toEqual(['insurance-pdf-autofill']);
  });

  test('award detail adds only what event and year leave out', () => {
    expect(profile.awards.map(awardDetail)).toEqual(['at NVIDIA AI Summit', '']);
    expect(awardDetail({ title: 'Winner of X Hackathon 2023', event: 'X Hackathon', year: '2023' })).toBe('');
  });
});
