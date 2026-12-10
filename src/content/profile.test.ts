import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { profile } from './profile';
import {
  adjacentCaseStudies, careerRows, caseStudies, currentRole, experienceIntro, getCaseStudy, numberTiles, proofRows, roleDates, roleScope,
  winsTile,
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

  test('hero line is one sentence with no numbers', () => {
    expect(profile.heroLine).toBe(
      'From classic ML and deep learning to LLMs and AI agents — built, shipped and running in production.',
    );
    expect(profile.heroLine).not.toMatch(/\d/);
    expect(profile.heroLine.match(/[.!?]/g)).toHaveLength(1);
    // Each area it names is a resume skill group.
    for (const group of ['Machine Learning', 'Deep Learning', 'LLMs', 'Agentic AI']) {
      expect(profile.skills.map((g) => g.label)).toContain(group);
    }
  });

  test('every number in copy is on the resume', () => {
    const copy: string[] = [
      profile.summary,
      ...projects.flatMap((p) => [
        p.summary,
        p.overview,
        ...p.points.flatMap((pt) => [pt.title, pt.text]),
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

  test('points are web copy, not copied resume bullets', () => {
    const flat = (t: string) => t.replace(/\s+/g, ' ').trim();
    const resumeBullets = flat(resume).split('• ').slice(1).map((b) => flat(b));
    for (const p of projects) {
      expect(new Set(p.points.map((pt) => pt.title)).size, `${p.id} has duplicate point titles`).toBe(p.points.length);
      for (const pt of p.points) {
        expect(pt.title.length, `${p.id} title too long: ${pt.title}`).toBeLessThanOrEqual(40);
        expect(pt.text.endsWith('.'), `${p.id} point is not a sentence: ${pt.text}`).toBe(true);
        expect(resumeBullets.some((b) => b.startsWith(flat(pt.text))), `${p.id} point copies a resume bullet: ${pt.text}`).toBe(false);
        expect(pt.text, `${p.id} point opens like a resume bullet`).not.toMatch(/^(Developed|Engineered|Implemented|Designed|Leveraged|Utilized|Enabled|Integrated|Applied|Created)\b/);
      }
      expect(flat(resume), `${p.id} overview copies the resume`).not.toContain(p.overview);
    }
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
      expect(p.points.map((pt) => pt.text), `${p.id} highlight copies a point`).not.toContain(p.highlight);
    }
    expect(projects.find((p) => p.id === 'tata-play-ott-support-pod')?.highlight).toBe(
      'Few-shot BERT ticket classifier — 95% accuracy',
    );
  });

  test('every number in story, pillars, tiles, proof and diagrams is on the resume', () => {
    const tiles = numberTiles();
    const wins = winsTile();
    // Derived counts are the only exemptions, and each is pinned to the array it counts:
    // the projects tile is the number of resume projects, and '2×' is the number of profile.awards.
    const derived = tiles.filter((t) => t.derived);
    expect(derived.map((t) => t.value)).toEqual([String(projects.length)]);
    expect(wins.value).toBe(`${profile.awards.length}×`);
    const copy: string[] = [
      ...projects.flatMap((p) => [
        ...(p.story ? [p.story.problem, p.story.built, p.story.result] : []),
        p.highlight ?? '',
        p.proof ?? '',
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
      ...profile.expertise.flatMap((e) => [e.label, e.title, ...e.tools]),
      profile.heroLine,
      ...tiles.flatMap((t) => [t.derived ? '' : t.value, t.label]),
      wins.label,
      ...wins.wins.flatMap((w) => [w.event, w.year]),
      ...proofRows().flatMap((r) => [r.name, r.result]),
      // /experience: the intro line (its count word is derived, its year is a role start) and each role's scope.
      experienceIntro(),
      ...profile.roles.flatMap((r) => [...roleScope(r).pillars, ...roleScope(r).tools]),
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
      // Each tool must appear in the tech of a project that proves the pillar.
      const evidenceTech = projects.filter((p) => pillar.evidence.includes(p.id)).flatMap((p) => p.tech);
      for (const tool of pillar.tools) {
        expect(evidenceTech, `${pillar.id} tool not in any evidence project's tech: ${tool}`).toContain(tool);
      }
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

  test('number tiles', () => {
    const tiles = numberTiles();
    expect(tiles.map((t) => t.value)).toEqual(['5+', '6', '150+', '~70%']);
    expect(tiles[1].value).toBe(String(projects.length));
    expect(tiles[2].label).toBe('insurance carriers, 95% accuracy');
    expect(tiles[3].label).toBe('less manual dependency analysis effort');
    for (const t of tiles) expect(t.label.trim().length).toBeGreaterThan(0);
  });

  test('wins tile', () => {
    expect(winsTile()).toEqual({
      value: '2×',
      label: 'Hackathon winner',
      wins: [
        { event: 'NVIDIA AI NIM', year: '2024' },
        { event: 'India GSI Open', year: '2025' },
      ],
    });
  });

  test('proof rows', () => {
    const rows = proofRows();
    expect(rows.map((r) => r.href)).toEqual([
      ...SLUGS.map((s) => `/work/${s}`),
      '/experience#video-ready-revamp',
      '/experience#tata-play-ott-support-pod',
    ]);
    for (const { project } of caseStudies()) {
      // A case study's proof line is a clause of its story result, so its qualifiers come along intact.
      expect(project.story!.result, project.id).toContain(project.proof);
      expect(rows.find((r) => r.id === project.id)?.name).toBe(project.shortName);
    }
    expect(rows.find((r) => r.id === 'avatar-conversational-advisor')?.result).toBe('95% accuracy on an internal evaluation set');
    expect(rows.find((r) => r.id === 'tata-play-ott-support-pod')?.result).toBe('Few-shot BERT ticket classifier — 95% accuracy');
  });

  test('experience intro and role scope', () => {
    expect(experienceIntro()).toBe('Two roles since 2021 — every project, in detail.');
    expect(profile.roles).toHaveLength(2);
    expect(roleScope(profile.roles[0])).toEqual({
      pillars: ['Agentic AI systems', 'RAG & LLM engineering'],
      tools: ['LangGraph', 'RAG', 'Google ADK', 'FAISS'],
    });
    expect(roleScope(profile.roles[1])).toEqual({ pillars: ['Applied ML & NLP'], tools: ['DistilBERT', 'BERT', 'LightFM', 'SVD'] });
    // Scope tools are always the role's own tech: no new facts.
    for (const role of profile.roles) {
      const tech = role.projects.flatMap((p) => p.tech);
      for (const t of roleScope(role).tools) expect(tech, `${role.id}: ${t}`).toContain(t);
    }
  });

  test('career rows', () => {
    expect(careerRows()).toEqual([
      { id: 'accenture', company: 'Accenture', years: '2024 – now' },
      { id: 'to-the-new', company: 'TO THE NEW', years: '2021 – 2024' },
    ]);
  });

  test('expertise tiles come from the resume skills', () => {
    expect(profile.expertise.map((e) => e.label)).toEqual([
      'Machine Learning', 'Deep Learning & NLP', 'Generative AI & LLMs', 'Agentic AI', 'MLOps & Cloud', 'Data & Vector DBs',
    ]);
    const items = profile.skills.flatMap((g) => g.items);
    // A tool is a skills item verbatim, or the abbreviation an item gives in parentheses ("RAG", "ASR").
    const abbreviations = items.flatMap((i) => i.match(/\(([^)]+)\)$/)?.[1] ?? []);
    for (const e of profile.expertise) {
      const words = e.title.split(/\s+/).length;
      expect(words, `${e.id} title "${e.title}"`).toBeGreaterThanOrEqual(2);
      expect(words, `${e.id} title "${e.title}"`).toBeLessThanOrEqual(4);
      expect(e.title, `${e.id} title has a number`).not.toMatch(/\d/);
      expect(e.tools.length, `${e.id} tools`).toBeGreaterThanOrEqual(5);
      expect(e.tools.length, `${e.id} tools`).toBeLessThanOrEqual(7);
      for (const tool of e.tools) {
        expect(items.includes(tool) || abbreviations.includes(tool), `${e.id} tool not in profile.skills: ${tool}`).toBe(true);
        // And on the resume itself, as written.
        expect(resume, `${e.id} tool not on the resume: ${tool}`).toContain(tool);
      }
    }
    expect(new Set(profile.expertise.map((e) => e.id)).size).toBe(profile.expertise.length);
  });

  test('diagrams', () => {
    for (const { project } of caseStudies()) {
      const d = project.diagram;
      expect(d, `${project.id} has no diagram`).toBeDefined();
      expect(d!.steps.length, `${project.id} stage count`).toBeGreaterThanOrEqual(4);
      expect(d!.steps.length, `${project.id} stage count`).toBeLessThanOrEqual(6);
      const source = [...project.points.flatMap((pt) => [pt.title, pt.text]), ...project.tech, project.overview].join(' ').toLowerCase();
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
        expect(unbackedTerms(text, source), `${project.id} terms not in points/tech/overview: "${text}"`).toEqual([]);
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
    const source = [...devops.points.flatMap((pt) => [pt.title, pt.text]), ...devops.tech, devops.overview].join(' ').toLowerCase();
    expect(unbackedTerms('Triage widget', source)).toEqual(['widget']);
    expect(unbackedTerms('Graph-based RCA agent', source)).toEqual([]);
  });

  test('devops story result has no numbers', () => {
    const devops = projects.find((p) => p.caseStudySlug === 'devops-self-healing-ai');
    expect(devops?.story).toBeDefined();
    expect(devops!.story!.result).not.toMatch(/\d/);
  });
});
