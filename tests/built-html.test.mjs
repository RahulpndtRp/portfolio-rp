import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { readBuiltHome, readBuiltPage } from './helpers.mjs';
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
    anchors.some(a => a.includes('href="/Rahul_Pandey_Resume.pdf"') && a.includes('download="Rahul_Pandey_Resume.pdf"')),
    'no <a href="/Rahul_Pandey_Resume.pdf" download="Rahul_Pandey_Resume.pdf"> inside <header>'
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

// --- Phase 2 hero (Task 3) ---
const sliceById = (id, src = html) => {
  const open = src.search(new RegExp(`<(\\w+)[^>]*\\sid="${id}"`));
  assert.ok(open !== -1, `id="${id}" not found`);
  const tag = src.slice(open + 1).match(/^\w+/)[0];
  const end = src.indexOf(`</${tag}>`, open);
  assert.ok(end !== -1, `closing </${tag}> for id="${id}" not found`);
  return src.slice(open, end);
};
test('hero h1', () => {
  const h1s = html.match(/<h1[\s>][\s\S]*?<\/h1>/g) || [];
  assert.equal(h1s.length, 1, `expected exactly one <h1>, found ${h1s.length}`);
  // Text content, not raw HTML: the surname sits in its own gradient <span>.
  assert.ok(h1s[0].replace(/<[^>]+>/g, '').includes('Rahul Pandey'), 'the <h1> does not contain "Rahul Pandey"');
  assert.ok(sliceById('top').includes('<h1'), 'the <h1> is not inside the id="top" hero');
});
test('hero facts', () => {
  // The display title stays on the page (§6.4 renamed <title>); the hero states it as its eyebrow, "·"-separated (v2 §5).
  assert.ok(html.includes('Data Scientist — Generative &amp; Agentic AI'), 'missing: the display title');
  const hero = sliceById('top');
  const eyebrow = hero.match(/<p[^>]*uppercase[^>]*>([^<]*)<\/p>/);
  assert.ok(eyebrow && eyebrow[1].toUpperCase() === 'DATA SCIENTIST · GENERATIVE &AMP; AGENTIC AI',
    `hero eyebrow is not DATA SCIENTIST · GENERATIVE & AGENTIC AI (${eyebrow && eyebrow[1]})`);
  for (const s of ['AI/ML Computational Science Senior Analyst', 'Accenture', 'NVIDIA AI NIM Hackathon', 'India GSI Open Hackathon']) {
    assert.ok(hero.includes(s), `missing from the hero: ${s}`);
  }
  // "5+ years" is on the first screen again (spec §2), in the summary line rather than a bare bullet.
});
test('hero states years of experience', () => {
  const years = readFileSync('src/content/profile.ts', 'utf8').match(/yearsOfExperience: '([^']+)'/);
  assert.ok(years, 'profile.yearsOfExperience not found');
  assert.equal(years[1], '5+');
  // plainText is declared further down; strip tags locally.
  const text = sliceById('top').replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, '');
  assert.ok(text.includes(`${years[1]} years building Generative AI`),
    `the hero does not say "${years[1]} years building Generative AI"`);
});
test('hero ctas', () => {
  const hero = sliceById('top');
  assert.ok(hero.includes('href="/Rahul_Pandey_Resume.pdf"'), 'no href="/Rahul_Pandey_Resume.pdf" in the hero');
  assert.ok(hero.includes('href="#contact"'), 'no href="#contact" in the hero');
});
test('hero visible without JS', () => assert.ok(!/opacity:\s*0(?![.\d])/.test(sliceById('top')), 'hero contains opacity:0'));
// --- Phase 2b hero v2 and At-a-glance (Task 3) ---
test('hero gradient surname', () => {
  const hero = sliceById('top');
  assert.match(hero, /<span[^>]*\sclass="text-gradient[^"]*"[^>]*>Pandey<\/span>/, 'no <span class="text-gradient…">Pandey</span> in the hero');
  // The h1's accessible name is still "Rahul Pandey" (text content, no aria-label override).
  const h1 = hero.match(/<h1([^>]*)>([\s\S]*?)<\/h1>/);
  assert.ok(h1 && !/aria-label/.test(h1[1]), 'the <h1> uses aria-label');
  assert.equal(h1[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(), 'Rahul Pandey');
});
test('hero proof chips', () => {
  const hero = sliceById('top');
  for (const s of ['NVIDIA AI NIM Hackathon Winner 2024', 'India GSI Open Hackathon Winner 2025', 'Claude Certified Architect']) {
    assert.ok(hero.includes(s), `hero proof chips miss: ${s}`);
  }
  assert.ok(!/<li[^>]*>\s*(<[^>]+>\s*)*5\+ years/.test(hero), 'the bare "5+ years" bullet is still in the hero');
});
test('hero photo ring', () => {
  const hero = sliceById('top');
  assert.ok(hero.includes('ring-gradient'), 'no ring-gradient in the hero');
  assert.match(hero, /<img[^>]*\salt="Portrait of Rahul Pandey"/, 'the hero photo lost its alt text');
  const glow = hero.match(/<[^>]*glow-accent[^>]*>/);
  assert.ok(glow && /aria-hidden="true"/.test(glow[0]), 'the hero glow is missing or not aria-hidden');
});
test('glance tiles', () => {
  const s = sliceById('impact');
  for (const v of ['5+', '500K+', '~70%', '150+', '2×']) assert.ok(s.includes(`>${v}<`), `#impact misses the tile value ${v}`);
  for (const t of ['years building GenAI, Agentic AI &amp; RAG', 'lines of VB6 code analyzed', 'PDF auto-fill at 95% accuracy',
    'NVIDIA AI NIM 2024 · India GSI Open 2025']) assert.ok(s.includes(t), `#impact misses: ${t}`);
  assert.ok(s.includes('hairline-gradient'), 'the At-a-glance strip has no gradient hairline');
  assert.match(html.match(/<section[^>]*\sid="impact"[^>]*>/)[0], /bg-surface/, '#impact is not raised');
  const top = html.search(/\sid="top"/);
  const impact = html.search(/\sid="impact"/);
  assert.ok(impact > top && !/<section[^>]*\sid="/.test(html.slice(top + 1, impact).replace(/^[^>]*>/, '')),
    '#impact does not come right after the hero');
});
test('exactly one id="top"', () => assert.equal((html.match(/\sid="top"/g) || []).length, 1));
test('main shows content, not a loader', () => {
  const main = sliceTag('main');
  assert.ok(main.includes('<h1'), 'no <h1 inside <main>');
  assert.ok(!main.includes('Loading Portfolio'), '<main> contains "Loading Portfolio"');
});

// --- Phase 2 experience (Task 4) ---
test('experience roles', () => {
  const s = sliceById('experience');
  for (const t of ['AI/ML Computational Science Senior Analyst', 'Software Engineer - Data Scientist',
    'Accenture', 'TO THE NEW', 'May 2024 – Present', 'September 2021 – April 2024']) {
    assert.ok(s.includes(t), `missing from #experience: ${t}`);
  }
});
test('experience projects', () => {
  const s = sliceById('experience');
  // v2: case studies by their short name (linked), the other two by name with a one-line result.
  for (const n of ['Legacy Modernization Platform', 'DevOps Self-Healing AI', 'Avatar Conversational Advisor',
    'Insurance PDF Auto-fill', 'Video Ready Revamp', 'Tata Play OTT Support POD']) {
    assert.ok(s.includes(n), `missing project in #experience: ${n}`);
  }
});
test('education', () => {
  const s = sliceById('experience');
  assert.ok(s.includes('B.Tech'), 'missing B.Tech');
  assert.ok(s.includes('IMS Engineering College'), 'missing IMS Engineering College');
});
test('case study links', () => {
  const s = sliceById('experience');
  for (const slug of ['legacy-modernization-agentic-platform', 'devops-self-healing-ai',
    'avatar-conversational-advisor', 'insurance-pdf-autofill']) {
    assert.ok(s.includes(`href="/work/${slug}"`), `missing href="/work/${slug}"`);
  }
});
// --- Phase 2b v2: condensed experience (Task 5) ---
// The first bullet of every project: none of them may be printed on the home page any more.
const FIRST_BULLETS = [
  'Built autonomous AI agents to analyze and process 500K+ lines of VB6 code',
  'Built multi-agent orchestration pipelines using LangGraph and Google ADK',
  'Developed a 95% accurate (on an internal evaluation set) avatar-based chatbot',
  'Built an AI solution for auto-filling PDFs for 150+ insurance carriers with 95% accuracy.',
  'Built the recommendation engine for the VideoReady tool.',
  'Built a custom BERT model with few-shot learning to classify tickets, achieving 95% accuracy.',
];
test('no bullets on home experience', () => {
  const s = sliceById('experience');
  const items = (s.match(/<li[\s>][\s\S]*?<\/li>/g) || []).join('\n');
  for (const b of FIRST_BULLETS) {
    assert.ok(!items.includes(b), `a resume bullet is listed in #experience: ${b}`);
    assert.ok(!s.includes(b), `a resume bullet is printed in #experience: ${b}`);
  }
  assert.ok(!/<button[\s>]/.test(s), '#experience still has expander buttons');
  assert.ok(!/Show all/.test(s), '#experience still has a "Show all" expander');
});
test('timeline', () => {
  const s = sliceById('experience');
  for (const t of ['AI/ML Computational Science Senior Analyst', 'Software Engineer - Data Scientist',
    'May 2024 – Present', 'September 2021 – April 2024',
    'B.Tech. in Computer Science and Engineering', 'IMS Engineering College', 'August 2017 – July 2021']) {
    assert.ok(s.includes(t), `#experience misses: ${t}`);
  }
  for (const slug of ['legacy-modernization-agentic-platform', 'devops-self-healing-ai',
    'avatar-conversational-advisor', 'insurance-pdf-autofill']) {
    assert.ok(s.includes(`href="/work/${slug}"`), `#experience lacks a link to /work/${slug}`);
  }
  // Projects without a case study get a one-line result instead (numbers verbatim from their bullets).
  assert.ok(s.includes('Few-shot BERT ticket classifier — 95% accuracy'), 'no Tata Play one-line result');
  // The proportional bar is decorative: its facts are repeated as text in the role cards and education row.
  const bar = s.match(/<div[^>]*data-timeline-bar[^>]*>/);
  assert.ok(bar, 'no horizontal timeline bar');
  assert.match(bar[0], /aria-hidden="true"/, 'the timeline bar is not aria-hidden');
  // Work roles only on the bar: education is not experience.
  const barEnd = s.indexOf('<ol', bar.index);
  const barHtml = s.slice(bar.index, barEnd);
  assert.ok(!/B\.Tech|2017|2018|2019|2020/.test(barHtml), 'the work timeline bar shows education years');
  assert.ok(barHtml.includes('TO THE NEW') && barHtml.includes('Accenture'), 'the bar lacks the two employers');
  const edu = s.indexOf('data-education');
  assert.ok(edu > s.indexOf('</ol>', barEnd), 'education is not a separate block after the roles list');
  // Closes with the resume download.
  assert.ok(s.includes('Full detail in the resume'), 'no "Full detail in the resume" line');
  assert.ok(/<a[^>]*href="\/Rahul_Pandey_Resume\.pdf"[^>]*download="Rahul_Pandey_Resume\.pdf"/.test(s), 'no resume download in #experience');
});
test('old resume section removed', () => {
  assert.ok(!/\sid="resume"/.test(html), 'id="resume" still present');
  assert.ok(!/role="tablist"/.test(sliceById('experience')), 'tabs inside #experience');
});

// --- Phase 2 selected work and case studies (Task 5) ---
const CASE_STUDIES = [
  { slug: 'legacy-modernization-agentic-platform', name: 'Agentic AI Platform for Legacy Modernization &amp; Workflow Intelligence', dates: 'May 2024 – Present' },
  { slug: 'devops-self-healing-ai', name: 'DevOps Self-Healing AI System', dates: 'May 2024 – Present' },
  { slug: 'avatar-conversational-advisor', name: 'Avatar-Based Conversational Advisor', dates: 'May 2024 – Present' },
  { slug: 'insurance-pdf-autofill', name: 'Automatic Filling of Applications and SmartOffice', dates: 'September 2021 – April 2024' },
];
test('work grid', () => {
  const s = sliceById('work');
  assert.equal((s.match(/href="\/work\//g) || []).length, 4, 'expected 4 href="/work/ links in #work');
  for (const { slug } of CASE_STUDIES) assert.ok(s.includes(`href="/work/${slug}"`), `missing card link to ${slug}`);
});
test('work before experience', () => {
  const work = html.search(/\sid="work"/);
  const exp = html.search(/\sid="experience"/);
  assert.ok(work !== -1 && exp > work, '#work is not before #experience');
  const between = html.slice(work, exp);
  assert.ok(!/<section[^>]*\sid="/.test(between.slice(between.indexOf('>') + 1)), 'another section sits between #work and #experience');
  const cap = html.search(/\sid="capabilities"/);
  assert.ok(cap !== -1 && cap < work && !/<section[^>]*\sid="/.test(html.slice(cap, work).replace(/^[^>]*>/, '')),
    '#work does not come right after #capabilities');
});
const STORY = [
  { slug: 'legacy-modernization-agentic-platform', pillar: 'Agentic AI systems', numbers: ['~70%'], tile: 'lines of VB6 code analyzed',
    result: '~70% less manual dependency analysis effort, helping engineering teams accelerate modernization and forward engineering.' },
  { slug: 'devops-self-healing-ai', pillar: 'Agentic AI systems', numbers: [], tile: 'Faster incident triage and root-cause identification.',
    result: 'Faster incident triage and root-cause identification, and less manual intervention for routine remediations.' },
  { slug: 'avatar-conversational-advisor', pillar: 'RAG &amp; LLM engineering', badge: 'NVIDIA stack',
    numbers: ['95%', '98%', '10x', '20%'], tile: 'chatbot accuracy (on an internal evaluation set)',
    result: '95% accuracy on an internal evaluation set, 98% language generation accuracy on an internal evaluation set for targeted cases, 10x faster VectorDB retrieval in dynamic chats and 20% lower latency.' },
  { slug: 'insurance-pdf-autofill', pillar: 'Applied ML &amp; NLP', numbers: ['95%', '150+', '98%'],
    result: '95% PDF auto-fill accuracy across 150+ insurance carriers, and 98% DistilBERT label prediction accuracy.' },
];
/** The markup of the Selected Work card (an <article>) whose link goes to /work/<slug>. */
const workCard = (slug) => {
  const s = sliceById('work');
  const link = s.search(new RegExp(`<a[^>]*href="/work/${slug}"`));
  assert.ok(link !== -1, `no card for ${slug}`);
  const open = s.lastIndexOf('<article', link);
  assert.ok(open !== -1, `the /work/${slug} link is not inside an <article> card`);
  return s.slice(open, s.indexOf('</article>', link));
};
const plainText = (s) => s.replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, '');
test('story cards', () => {
  for (const { slug, result, numbers, tile } of STORY) {
    const card = workCard(slug);
    for (const label of ['Problem', 'What I built', 'Result']) {
      assert.ok(new RegExp(`>${label}<`).test(card), `${slug} card lacks the ${label} label`);
    }
    assert.ok(plainText(card).includes(result), `${slug} card lacks its story.result`);
    assert.ok(card.includes('hairline-gradient'), `${slug} card has no gradient hairline`);
    const name = card.match(/aria-labelledby="([^"]+)"/);
    assert.ok(name && card.includes(`id="${name[1]}"`), `${slug} card is not named by its title`);
    // Ruling Q6: no metric tiles or outcome box on home cards; the Result row highlights its own numbers instead.
    if (tile) assert.ok(!card.includes(tile), `${slug} card still shows a metric tile / outcome line: ${tile}`);
    const lists = card.match(/<ul[\s>][^>]*>?/g) || [];
    assert.equal(lists.length, 1, `${slug} card has lists besides the tech stack (metric tiles or outcomes?)`);
    assert.match(lists[0], /aria-label="Tech stack"/, `${slug} card's only list is not the tech stack`);
    const strong = [...card.matchAll(/<strong[^>]*>([^<]*)<\/strong>/g)];
    assert.deepEqual(strong.map(m => m[1]), numbers, `${slug} highlighted numbers`);
    for (const m of strong) assert.match(m[0], /text-accent(?![-\w])/, `${slug} number highlight is not accent`);
  }
});
test('pillar badge', () => {
  for (const { slug, pillar, badge } of STORY) {
    const card = workCard(slug);
    assert.ok(card.includes(`>${pillar}<`), `${slug} card lacks the pillar badge ${pillar}`);
    if (badge) assert.ok(card.includes(`>${badge}<`), `${slug} card lacks the ${badge} badge`);
  }
  assert.ok(!workCard('legacy-modernization-agentic-platform').includes('NVIDIA stack'), 'NVIDIA badge on a non-NVIDIA card');
});
test('band tones alternate', () => {
  // No two adjacent sections share a tone, so the page reads as visible bands.
  const order = [...html.matchAll(/<section[^>]*\sid="([\w-]+)"[^>]*>/g)].map(m => ({ id: m[1], raised: /bg-surface(?![-\w])/.test(m[0]) }));
  assert.deepEqual(order.map(o => o.id), ['top', 'impact', 'capabilities', 'work', 'experience', 'skills', 'achievements', 'contact']);
  // Pin the starting tone too: the hero sits on the page bg, so the strip right under it is raised.
  assert.deepEqual(order.map(o => o.raised), [false, true, false, true, false, true, false, true], 'band tones');
  for (let i = 1; i < order.length; i++) {
    assert.notEqual(order[i].raised, order[i - 1].raised, `#${order[i - 1].id} and #${order[i].id} share a tone`);
  }
});
test('old projects section removed', () => assert.ok(!/\sid="projects"/.test(html), 'id="projects" still present'));
test('open source row', () => {
  const s = sliceById('work');
  for (const url of ['https://github.com/RahulpndtRp/mem-rp', 'https://github.com/RahulpndtRp/AskGenie',
    'https://github.com/RahulpndtRp/ai-learning-assistant']) {
    assert.ok(s.includes(`href="${url}"`), `missing open-source link ${url}`);
  }
  assert.ok(s.includes('Open source (GitHub)'), 'the open-source row is not labelled "Open source (GitHub)"');
});
test('nav lists work first (v2 order)', () => {
  const src = readFileSync('src/components/site/nav.ts', 'utf8');
  const ids = [...src.matchAll(/id: '(\w+)'/g)].map(m => m[1]);
  assert.deepEqual(ids, ['work', 'experience', 'skills', 'achievements', 'contact'], `nav order: ${ids.join(', ')}`);
});
for (const { slug, name, dates } of CASE_STUDIES) {
  test(`case study page: ${slug}`, () => {
    const page = readBuiltPage(`/work/${slug}`);
    const h1s = page.match(/<h1[\s>][\s\S]*?<\/h1>/g) || [];
    assert.equal(h1s.length, 1, `expected exactly one <h1>, found ${h1s.length}`);
    assert.ok(h1s[0].includes(name), `<h1> does not contain ${name}`);
    assert.equal((page.match(/<main[\s>]/g) || []).length, 1, 'expected exactly one <main>');
    assert.ok(page.includes(dates), `missing role dates ${dates}`);
    assert.ok(page.includes('href="/Rahul_Pandey_Resume.pdf"'), 'no href="/Rahul_Pandey_Resume.pdf"');
    assert.ok(page.includes('href="/#contact"'), 'no href="/#contact"');
    assert.ok(page.includes('href="/#work"'), 'no "All work" breadcrumb to /#work');
    assert.match(page, new RegExp(`<title>[^<]*${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} — Rahul Pandey</title>`), 'title');
  });
}
test('devops shows outcomes', () => {
  const page = readBuiltPage('/work/devops-self-healing-ai');
  const h2s = (page.match(/<h2[\s>][\s\S]*?<\/h2>/g) || []).map(h => h.replace(/<[^>]+>/g, ''));
  assert.ok(h2s.includes('Outcomes'), `no Outcomes h2 (h2s: ${h2s.join(' | ')})`);
  assert.ok(!h2s.includes('Results'), 'devops page has a Results heading');
  assert.ok(page.includes('Faster incident triage and root-cause identification.'), 'missing outcome text');
});
test('metric pages show results', () => {
  const page = readBuiltPage('/work/avatar-conversational-advisor');
  const h2s = (page.match(/<h2[\s>][\s\S]*?<\/h2>/g) || []).map(h => h.replace(/<[^>]+>/g, ''));
  assert.ok(h2s.includes('Results'), 'no Results h2');
  assert.ok(page.includes('chatbot accuracy (on an internal evaluation set)'), 'metric qualifier not intact');
});
test('case study shows all bullets', () => {
  const page = readBuiltPage('/work/legacy-modernization-agentic-platform');
  assert.ok(page.includes('LLM-as-a-judge scoring and regression checks before releases'), 'last bullet missing');
});

// --- Phase 2b case-study v2 (Task 6) ---
const CASE_V2 = [
  { slug: 'legacy-modernization-agentic-platform', metrics: ['500K+', '50K+', '1000+', '~70%'], stages: 6,
    problem: 'Modernizing legacy insurance applications first means reverse engineering enterprise systems to understand their workflows, dependencies and business logic.',
    title: 'From legacy code to workflow intelligence', rail: 'CI/CD with Jenkins + LLM evaluation' },
  { slug: 'devops-self-healing-ai', metrics: [], stages: 6,
    problem: 'Incidents need detection, root cause analysis (RCA) and remediation, while sensitive infrastructure changes still need human approval.',
    title: 'From alert to remediation', rail: 'Orchestrated with LangGraph + Google ADK' },
  { slug: 'avatar-conversational-advisor', metrics: ['95%', '98%', '10x', '20%'], stages: 6,
    problem: 'Answer user queries in real time through an avatar with lifelike voice outputs.',
    title: 'From user voice to avatar response', rail: 'FastAPI · Docker · Azure App Services' },
  { slug: 'insurance-pdf-autofill', metrics: ['150+', '95%', '98%'], stages: 4,
    problem: 'Fill application PDFs for 150+ insurance carriers automatically, with maximum accuracy in the form fields.',
    title: 'From web form to filled PDF', rail: 'Deployed on AWS SageMaker with auto-retraining' },
];
/** Index of the <h2> whose text is `text`, and the markup up to the next <h2> (that heading's section). */
const h2Section = (page, text) => {
  const re = /<h2[\s>][\s\S]*?<\/h2>/g;
  let m;
  while ((m = re.exec(page))) {
    if (plainText(m[0]).trim() === text) {
      const next = page.indexOf('<h2', m.index + m[0].length);
      return { index: m.index, markup: page.slice(m.index, next === -1 ? undefined : next) };
    }
  }
  return { index: -1, markup: '' };
};
/** The header region of a case study: from the <h1> to the Problem heading. */
const caseHeader = (page) => {
  const h1 = page.indexOf('<h1');
  const problem = h2Section(page, 'Problem').index;
  assert.ok(h1 !== -1 && problem > h1, 'no <h1> before the Problem heading');
  return page.slice(h1, problem);
};
test('metric strip first', () => {
  for (const { slug, metrics } of CASE_V2.filter((c) => c.metrics.length)) {
    const head = caseHeader(readBuiltPage(`/work/${slug}`));
    for (const value of metrics) {
      assert.match(head, new RegExp(`>${value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}<`), `${slug}: metric ${value} is not in the header strip`);
    }
  }
});
test('problem section', () => {
  for (const { slug, problem } of CASE_V2) {
    const { index, markup } = h2Section(readBuiltPage(`/work/${slug}`), 'Problem');
    assert.ok(index !== -1, `${slug}: no <h2>Problem</h2>`);
    assert.ok(markup.includes(problem), `${slug}: the Problem section lacks story.problem`);
  }
});
test('diagram is an ordered list', () => {
  for (const { slug, stages, title, rail } of CASE_V2) {
    const page = readBuiltPage(`/work/${slug}`);
    const how = sliceById('how-it-works', page);
    assert.ok(h2Section(page, 'How it works').index !== -1, `${slug}: no <h2>How it works</h2>`);
    const fig = how.slice(how.indexOf('<figure'), how.indexOf('</figure>'));
    assert.ok(how.includes('<figure') && fig.includes('<ol'), `${slug}: no <figure> holding an <ol>`);
    const caption = fig.match(/<figcaption[\s>][\s\S]*?<\/figcaption>/);
    assert.ok(caption && plainText(caption[0]).includes(title), `${slug}: <figcaption> lacks "${title}"`);
    // Count <li> directly in the <ol> (one per stage); parallel nodes sit in a nested <ul>.
    const ol = fig.slice(fig.indexOf('<ol'), fig.indexOf('</ol>'));
    let depth = 0;
    let top = 0;
    for (const [tag] of ol.matchAll(/<\/?(?:ol|ul)[\s>]|<li[\s>]/g)) {
      if (tag.startsWith('</')) depth--;
      else if (tag.startsWith('<li')) { if (depth === 1) top++; }
      else depth++;
    }
    assert.equal(top, stages, `${slug}: expected ${stages} stage <li>s, found ${top}`);
    for (const svg of fig.match(/<svg[^>]*>/g) || []) assert.match(svg, /aria-hidden="true"/, `${slug}: an arrow/icon is not aria-hidden`);
    assert.ok([...fig.matchAll(/<p[\s>][\s\S]*?<\/p>/g)].some((p) => plainText(p[0]).includes(rail.replace(/&/g, '&amp;'))),
      `${slug}: the rail is not a <p>`);
  }
});
test('devops has outcomes strip', () => {
  const head = caseHeader(readBuiltPage('/work/devops-self-healing-ai'));
  for (const o of ['Faster incident triage and root-cause identification.', 'Reduced manual intervention for routine remediations.',
    'Sensitive infrastructure changes validated and approved through human-in-the-loop workflows.']) {
    assert.ok(head.includes(o), `devops header lacks the outcome: ${o}`);
  }
  assert.ok(!head.includes('tabular-nums'), 'devops header has metric tiles (tabular-nums numerals)');
});

// --- Phase 2 skills and achievements (Task 6) ---
const escHtml = (s) => s.replace(/&/g, '&amp;');
test('skills groups', () => {
  const s = sliceById('skills');
  for (const g of ['Generative AI', 'LLMs', 'Agentic AI', 'Machine Learning', 'Deep Learning', 'NVIDIA Tech', 'ML & DL Tools',
    'IDE/Build Tools', 'Cloud Services', 'Database', 'Programming Languages/Frameworks']) {
    assert.ok(s.includes(escHtml(g)), `missing skill group: ${g}`);
  }
});
test('achievements', () => {
  const s = sliceById('achievements');
  // Award wins are checked by 'awards amber' (event + year + venue, without the duplicated title line).
  for (const a of ['NVIDIA AI NIM Hackathon', 'India GSI Open Hackathon',
    'Claude Certified Architect – Foundations Certification', 'Databricks Certified Machine Learning Associate',
    'Introduction to TensorFlow for Artificial Intelligence, Machine Learning, and Deep Learning',
    'Convolutional Neural Networks in TensorFlow', 'Statistics &amp; Mathematics for Data Science &amp; Data Analytics',
    'NLP-Natural Language Processing with Python']) {
    assert.ok(s.includes(a), `missing from achievements: ${a}`);
  }
});
test('no percentages in skills', () => assert.ok(!sliceById('skills').includes('%'), '% found in skills'));

// --- Phase 2 contact (Task 7) ---
test('contact section', () => {
  const s = sliceById('contact');
  assert.ok(s.includes('name="_gotcha"'), 'honeypot name="_gotcha" missing');
  assert.ok(s.includes('mailto:pyrahulpndt@gmail.com'), 'mailto:pyrahulpndt@gmail.com missing');
  assert.ok(s.includes('Open to Data Scientist / AI/ML Engineer roles'), 'direct line missing');
  for (const f of ['name', 'email', 'message']) {
    assert.ok(s.includes(`for="contact-${f}"`) && s.includes(`id="contact-${f}"`), `label/input pair missing for ${f}`);
  }
  const status = s.match(/<form[\s\S]*?<div[^>]*role="status"[^>]*>/);
  assert.ok(status, 'no role="status" region inside the contact form');
  assert.match(status[0].slice(status[0].lastIndexOf('<div')), /aria-live="polite"/, 'form status region lacks aria-live="polite"');
  const mailtos = (html.match(/<a\s[^>]*href="mailto:[^"]*"[^>]*>/g) || []);
  assert.ok(mailtos.length > 0, 'no mailto links found');
  for (const a of mailtos) assert.ok(!a.includes('target="_blank"'), `mailto opens in a new tab: ${a}`);
});
test('contact field edges are line-strong on a surface card', () => {
  const s = sliceById('contact');
  const form = s.slice(s.indexOf('<form'), s.indexOf('</form>'));
  const controls = [...form.matchAll(/<(input|textarea)\s[^>]*>/g)].filter(m => /id="contact-(name|email|message)"/.test(m[0]));
  assert.equal(controls.length, 3, 'expected the three contact fields');
  for (const [tag] of controls) {
    assert.match(tag, /border-line-strong(?![-\w])/, `a contact field lacks border-line-strong: ${tag.slice(0, 80)}`);
    assert.match(tag, /\bbg-bg(?![-\w])/, 'the field fill is no longer bg (update the contrast test pair)');
  }
  // The card holding the form: its fill must be one the contrast test checks line-strong against (surface).
  const cardOpen = s.lastIndexOf('<div', s.indexOf('id="contact-form-title"'));
  const card = s.slice(cardOpen, s.indexOf('>', cardOpen));
  assert.match(card, /\bbg-surface(?![-\w])/, `the form card is not bg-surface: ${card}`);
  assert.ok(!/bg-surface-2/.test(card), 'the form card is bg-surface-2 (line-strong is below 3:1 there)');
  const copy = s.match(/<button[^>]*aria-label="Copy email address"[^>]*>/);
  assert.ok(copy && /border-line-strong(?![-\w])/.test(copy[0]), 'the copy button lacks border-line-strong');
});
test('old contact section removed', () => {
  assert.equal((html.match(/\sid="contact"/g) || []).length, 1, 'expected exactly one id="contact"');
  assert.ok(!/Available now|24h response|Quick topics/i.test(html), 'old contact copy still present');
});

// --- Phase 2b v2 theme and header (Task 1) ---
const builtCss = () => {
  const hrefs = [...html.matchAll(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+\.css)"/g)].map(m => m[1]);
  assert.ok(hrefs.length > 0, 'no stylesheet linked from index.html');
  return hrefs.map((h) => readFileSync(`.next/${h.replace(/^\/_next\//, '')}`, 'utf8')).join('\n');
};
/** Every style rule as { selector, parents: [at-rule preludes, outermost first] }. Minified CSS only, no comments. */
const cssRules = (css) => {
  const rules = [];
  const stack = [];
  let buf = '';
  for (const ch of css) {
    if (ch === '{') {
      const prelude = buf.trim();
      if (!prelude.startsWith('@')) rules.push({ selector: prelude, parents: stack.filter(p => p.startsWith('@')) });
      stack.push(prelude);
      buf = '';
    } else if (ch === '}') {
      stack.pop();
      buf = '';
    } else if (ch === ';' && stack.length === 0) {
      buf = '';
    } else buf += ch;
  }
  return rules;
};
const htmlOpenTag = () => html.match(/<html[^>]*>/)[0];
test('display font loaded', () => {
  const css = builtCss();
  // next/font emits `.<hashed>{--font-display:'Space Grotesk', ...}`; that class must sit on <html>.
  const classes = [...css.matchAll(/\.([\w-]+)\{--font-display:/g)].map(m => m[1]);
  assert.ok(classes.length > 0, 'no rule defines --font-display');
  assert.ok(/Space Grotesk/.test(css), 'Space Grotesk not in the built CSS');
  const cls = (htmlOpenTag().match(/class="([^"]*)"/) || [])[1] || '';
  assert.ok(classes.some(c => cls.split(/\s+/).includes(c)), `<html> lacks the --font-display variable class (${cls})`);
  assert.ok(/font-family:var\(--font-display\)/.test(css), 'no font-family: var(--font-display) utility');
  assert.ok(html.includes('font-display'), 'nothing in the page uses font-display');
});
test('header has contact and resume', () => {
  // Outside the nav lists: Contact and Resume are direct header controls, one tap on every viewport.
  const header = sliceTag('header').replace(/<nav[\s\S]*?<\/nav>/g, '');
  assert.ok(header.includes('href="/#contact"'), 'no href="/#contact" control in <header> outside the nav');
  assert.ok(header.includes('href="/Rahul_Pandey_Resume.pdf"'), 'no /Rahul_Pandey_Resume.pdf link in <header>');
});
const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
/** Removes every element (with its subtree) whose opening tag matches `isTarget`. Assumes well-formed HTML. */
const dropElements = (src, isTarget) => {
  let out = src;
  for (;;) {
    const open = [...out.matchAll(/<(\w+)(\s[^>]*)?>/g)].find(m => isTarget(m[0]));
    if (!open) return out;
    const tag = open[1];
    // Void and self-closed elements have no subtree or closing tag: drop just the tag.
    if (VOID_TAGS.has(tag.toLowerCase()) || open[0].endsWith('/>')) {
      out = out.slice(0, open.index) + out.slice(open.index + open[0].length);
      continue;
    }
    const re = new RegExp(`<${tag}[\\s>]|</${tag}>`, 'g');
    re.lastIndex = open.index + open[0].length;
    let depth = 1, m;
    while (depth > 0 && (m = re.exec(out))) depth += m[0].startsWith('</') ? -1 : 1;
    assert.ok(depth === 0, `unbalanced <${tag}> in <header>`);
    out = out.slice(0, open.index) + out.slice(re.lastIndex);
  }
};
const classOf = (tag) => ` ${(tag.match(/\sclass="([^"]*)"/) || [])[1] || ''} `;
/** Accessible name of each <a>/<button>: aria-label if present, else its text content. */
const controlNames = (src) => [...src.matchAll(/<(a|button)(\s[^>]*)?>([\s\S]*?)<\/\1>/g)].map(([, , attrs = '', inner]) => {
  const label = attrs.match(/\saria-label="([^"]*)"/);
  return label ? label[1] : inner.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
});
test('header controls have unique names', () => {
  // Desktop and mobile controls are both in the HTML; each viewport shows one set.
  // Below lg, `hidden lg:*` elements are gone; from lg, `lg:hidden` elements are gone.
  const header = sliceTag('header');
  const sets = {
    mobile: dropElements(header, t => / hidden /.test(classOf(t)) && / lg:(block|flex|inline-flex|grid) /.test(classOf(t))),
    desktop: dropElements(header, t => / lg:hidden /.test(classOf(t))),
  };
  for (const [viewport, html] of Object.entries(sets)) {
    const names = controlNames(html);
    assert.ok(names.includes('Contact me'), `${viewport}: no "Contact me" control (names: ${names.join(' | ')})`);
    assert.ok(names.includes('Download Resume'), `${viewport}: no "Download Resume" control (names: ${names.join(' | ')})`);
    const dupes = names.filter((n, i) => names.indexOf(n) !== i);
    assert.deepEqual(dupes, [], `${viewport}: duplicate accessible names in <header>: ${dupes.join(', ')} (names: ${names.join(' | ')})`);
  }
  const labels = [...header.matchAll(/\saria-label="([^"]*)"/g)].map(m => m[1]);
  assert.deepEqual(labels.filter((l, i) => labels.indexOf(l) !== i), [], 'duplicate aria-label values in <header>');
});
test('nav order', () => {
  const header = sliceTag('header');
  const navs = header.match(/<nav[\s\S]*?<\/nav>/g) || [];
  assert.ok(navs.length > 0, 'no <nav> in <header>');
  for (const nav of navs) {
    const labels = [...nav.matchAll(/<a\s[^>]*>([\s\S]*?)<\/a>/g)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
    assert.deepEqual(labels, ['Work', 'Experience', 'Skills', 'Achievements', 'Contact']);
  }
});
test('text-gradient has solid fallback', () => {
  assert.match(builtCss(), /\.text-gradient\{[^}]*color:#22d3ee/i);
});
test('reveal is progressive', () => {
  const css = builtCss();
  const reveal = cssRules(css).filter(r => /\.reveal(?![\w-])/.test(r.selector));
  assert.ok(reveal.length > 0, 'no .reveal rule in the built CSS');
  for (const r of reveal) {
    assert.ok(r.parents.some(p => p.startsWith('@supports') && p.includes('animation-timeline')),
      `.reveal rule outside @supports (animation-timeline): ${r.selector} in [${r.parents.join(' > ')}]`);
    assert.ok(r.parents.some(p => p.startsWith('@media') && p.replace(/\s/g, '').includes('prefers-reduced-motion:no-preference')),
      `.reveal rule outside prefers-reduced-motion: no-preference: ${r.selector}`);
  }
  assert.ok(!sliceById('top').includes('reveal'), 'the hero uses .reveal');
});
test('section eyebrows', () => {
  for (const [id, eyebrow] of [['impact', 'AT A GLANCE'], ['capabilities', 'WHAT I DO'], ['experience', 'CAREER'],
    ['work', 'CASE STUDIES'], ['skills', 'TOOLKIT'], ['achievements', 'RECOGNITION'], ['contact', 'GET IN TOUCH']]) {
    const s = sliceById(id);
    // Eyebrows are written in sentence case and uppercased in CSS (screen readers then read words, not letters).
    const p = s.match(/<p[^>]*uppercase[^>]*>([^<]*)<\/p>/);
    assert.ok(p && p[1].toUpperCase() === eyebrow, `#${id} lacks the eyebrow ${eyebrow}`);
    // An eyebrow must add information, not repeat the title (screen readers hear both).
    const h2 = s.match(/<h2[^>]*>([^<]*)<\/h2>/);
    assert.ok(h2 && h2[1].toUpperCase() !== eyebrow, `#${id} eyebrow repeats its title`);
    assert.match(s, /<h2[^>]*font-display/, `#${id} h2 not in font-display`);
  }
});

test('capabilities', () => {
  const s = sliceById('capabilities');
  for (const t of ['Agentic AI systems', 'RAG &amp; LLM engineering', 'Applied ML &amp; NLP', 'Production &amp; MLOps']) {
    assert.ok(s.includes(t), `#capabilities lacks the pillar title: ${t}`);
  }
  for (const slug of ['legacy-modernization-agentic-platform', 'devops-self-healing-ai', 'avatar-conversational-advisor', 'insurance-pdf-autofill']) {
    assert.ok(s.includes(`href="/work/${slug}"`), `#capabilities lacks a link to /work/${slug}`);
  }
  const lines = [...s.matchAll(/<p[^>]*text-muted[^>]*>([^<]*)<\/p>/g)].map(m => m[1]);
  assert.ok(lines.length >= 4, 'pillar lines not found');
  assert.ok(lines.every(l => !l.includes('%')), 'a pillar line contains a % character');
});

// --- Phase 2b skills, achievements, footer (v2 Task 7) ---
const PILLAR_TOOLS = {
  'Agentic AI systems': ['LangGraph', 'Google ADK', 'LangChain', 'Amazon Bedrock'],
  'RAG &amp; LLM engineering': ['RAG', 'FAISS', 'Llama', 'NeMo'],
  'Applied ML &amp; NLP': ['DistilBERT', 'BERT', 'LightFM', 'SVD'],
  'Production &amp; MLOps': ['AWS SageMaker', 'Jenkins', 'Docker', 'FastAPI'],
};
const SKILL_GROUPS = ['Generative AI', 'LLMs', 'Agentic AI', 'Machine Learning', 'Deep Learning', 'NVIDIA Tech', 'ML & DL Tools',
  'IDE/Build Tools', 'Cloud Services', 'Database', 'Programming Languages/Frameworks'];
test('core stack', () => {
  const s = sliceById('skills');
  const core = s.slice(0, s.indexOf('<details'));
  for (const [title, tools] of Object.entries(PILLAR_TOOLS)) {
    assert.ok(core.includes(`>${title}<`), `core stack lacks the pillar ${title}`);
    for (const tool of tools) assert.ok(core.includes(`>${tool}<`), `core stack lacks the tool ${tool} (${title})`);
  }
  assert.ok(core.includes('Used in'), 'no "Used in" line');
  assert.ok(core.includes('href="/work/legacy-modernization-agentic-platform"'), 'used-in names do not link to case studies');
  // Short names are the resume's project names for projects without a case study (review: one name per project).
  assert.ok(core.includes('>Tata Play OTT Support POD<'), 'a used-in project without a case study is missing');
  assert.ok(!/Ticket Classifier<|Video Ready Recommendations/.test(s), 'an old non-resume short name is still shown');
});
test('full skills behind details', () => {
  const s = sliceById('skills');
  const start = s.indexOf('<details');
  assert.ok(start !== -1, 'no <details> in #skills');
  const details = s.slice(start, s.indexOf('</details>', start));
  assert.match(details, /<summary[^>]*>[\s\S]*Full skills list \(11 groups\)/, 'summary text');
  for (const g of SKILL_GROUPS) assert.ok(details.includes(`<dt`) && details.includes(escHtml(g)), `details lacks the group ${g}`);
  assert.equal((details.match(/<dt[\s>]/g) || []).length, 11, 'details does not hold 11 groups');
});
test('awards amber', () => {
  const s = sliceById('achievements');
  assert.match(s, /text-award(?![-\w])/, 'no text-award in #achievements');
  for (const event of ['NVIDIA AI NIM Hackathon', 'India GSI Open Hackathon']) {
    assert.equal(s.split(`>${event}<`).length - 1, 1, `${event} should appear exactly once as text`);
  }
  // The resume title line is not repeated under the event name (review §2.5).
  assert.ok(!s.includes('Winner of NVIDIA AI NIM Hackathon'), 'duplicated award title line');
  assert.ok(!s.includes('Winner of India GSI Open Hackathon'), 'duplicated award title line');
  assert.ok(s.includes('at NVIDIA AI Summit'), 'the venue from the resume title is lost');
  for (const year of ['2024', '2025']) assert.match(s, new RegExp(`Winner(?:<!-- -->)? · (?:<!-- -->)?${year}`), `no "Winner · ${year}"`);
});
test('footer', () => {
  const footer = sliceTag('footer');
  assert.ok(footer.includes('Data Scientist — Generative &amp; Agentic AI'), 'footer lacks the display title');
  assert.ok(footer.includes('Rahul Pandey'), 'footer lacks the name');
  assert.ok(/<a[^>]*href="\/Rahul_Pandey_Resume\.pdf"[^>]*download="Rahul_Pandey_Resume\.pdf"/.test(footer), 'no resume download in footer');
  assert.ok(footer.includes('Download resume'), 'no "Download resume" link text');
  // External links say they open a new tab, as in the hero and contact section.
  for (const label of ['LinkedIn', 'GitHub']) {
    assert.ok(footer.includes(`aria-label="${label} (opens in a new tab)"`), `no ${label} icon link named "(opens in a new tab)"`);
  }
  assert.match(footer, /href="mailto:[^"]+"[^>]*aria-label="Email/, 'no email icon link');
  assert.ok(footer.includes('©'), 'no ©');
});

// --- Final review fix wave ---
/** Every <ul>/<ol> opening tag in `src`. */
const listTags = (src) => src.match(/<(?:ul|ol)[\s>][^>]*>?/g) || [];
test('styled lists keep list semantics (role="list")', () => {
  // Safari/VoiceOver drops list semantics from list-style:none lists unless role="list" is set.
  const pages = { home: html, ...Object.fromEntries(CASE_STUDIES.map(({ slug }) => [slug, readBuiltPage(`/work/${slug}`)])) };
  for (const [name, page] of Object.entries(pages)) {
    const main = page.slice(page.indexOf('<main'), page.indexOf('</main>'));
    const footer = page.slice(page.indexOf('<footer'), page.indexOf('</footer>'));
    for (const tag of [...listTags(main), ...listTags(footer)]) {
      assert.match(tag, /role="list"/, `${name}: a list without role="list": ${tag.slice(0, 100)}`);
    }
  }
});
test('experience case-study links have spaced names', () => {
  const s = sliceById('experience');
  const link = s.match(/<a[^>]*href="\/work\/legacy-modernization-agentic-platform"[^>]*>([\s\S]*?)<\/a>/);
  assert.ok(link, 'no Legacy Modernization link in #experience');
  assert.equal(plainText(link[1]).replace(/\s+/g, ' ').trim(), 'Legacy Modernization Platform, Agentic AI systems (case study)');
});
test('prev/next case-study links have spaced names', () => {
  const page = readBuiltPage('/work/devops-self-healing-ai');
  const nav = page.match(/<nav[^>]*aria-label="More case studies"[^>]*>([\s\S]*?)<\/nav>/);
  assert.ok(nav, 'no "More case studies" nav');
  const names = [...nav[1].matchAll(/<a[^>]*>([\s\S]*?)<\/a>/g)].map(m => plainText(m[1]).replace(/\s+/g, ' ').trim());
  assert.deepEqual(names, [
    'Previous case study: Agentic AI Platform for Legacy Modernization &amp; Workflow Intelligence',
    'Next case study: Avatar-Based Conversational Advisor',
  ]);
});
test('capabilities "Proven in" lists are named', () => {
  const s = sliceById('capabilities');
  const lists = [...s.matchAll(/<ul[^>]*aria-labelledby="(pillar-[\w-]+) (pillar-[\w-]+-proven)"[^>]*>/g)];
  assert.equal(lists.length, 4, 'expected four "Proven in" lists labelled by pillar title + "Proven in"');
  for (const [, title, proven] of lists) {
    assert.ok(s.includes(`id="${title}"`) && s.includes(`id="${proven}"`), `dangling aria-labelledby ${title} ${proven}`);
  }
});
test('devops diagram: routine remediations are not human-gated', () => {
  const how = sliceById('how-it-works', readBuiltPage('/work/devops-self-healing-ai'));
  assert.ok(plainText(how).includes('Routine remediations with reduced manual intervention'), 'no routine-remediation caption');
});
test('framer-motion is not a dependency', () => {
  const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
  assert.ok(!('framer-motion' in { ...pkg.dependencies, ...pkg.devDependencies }), 'framer-motion is still in package.json');
});

// --- Phase 2 SEO and sharing (Task 8, spec §6.4) ---
const SITE = 'https://www.rahulpandey.xyz';
const readBuiltBody = (name) => {
  const file = `.next/server/app/${name}.body`;
  assert.ok(existsSync(file), `${file} not found: run npm run build first`);
  return readFileSync(file, 'utf8');
};
const metaContent = (page, attr, key) => {
  const tag = (page.match(/<meta\s[^>]*>/g) || []).find(t => t.includes(`${attr}="${key}"`));
  return tag && (tag.match(/content="([^"]*)"/) || [])[1];
};
test('og image meta', () => {
  assert.match(html, /property="og:image"/, 'no og:image');
  assert.equal(metaContent(html, 'name', 'twitter:card'), 'summary_large_image', 'twitter:card is not summary_large_image');
  assert.match(metaContent(html, 'property', 'og:image') || '', /\/opengraph-image(\?|$)/, 'og:image is not the generated /opengraph-image');
  assert.equal(metaContent(html, 'property', 'og:image:width'), '1200');
  assert.equal(metaContent(html, 'property', 'og:image:height'), '630');
  assert.ok(metaContent(html, 'name', 'twitter:image'), 'no twitter:image');
  assert.equal(metaContent(html, 'property', 'og:url'), SITE, 'og:url is not the custom domain');
});
test('home title and description (spec §6.4)', () => {
  assert.match(html, /<title>Rahul Pandey — Data Scientist, Generative &amp; Agentic AI<\/title>/);
  assert.match(metaContent(html, 'name', 'description') || '', /^Data Scientist with 5\+ years of experience/);
});
test('sitemap', () => {
  const xml = readBuiltBody('sitemap.xml');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.equal(locs.length, 5, `expected 5 <loc>, found ${locs.length}`);
  for (const loc of locs) assert.ok(loc.startsWith(SITE), `${loc} is not on ${SITE}`);
  for (const { slug } of CASE_STUDIES) assert.ok(locs.includes(`${SITE}/work/${slug}`), `sitemap misses /work/${slug}`);
  assert.equal((xml.match(/<lastmod>/g) || []).length, 5, 'every entry needs a <lastmod>');
});
test('robots', () => {
  const txt = readBuiltBody('robots.txt');
  assert.ok(txt.includes(`Sitemap: ${SITE}/sitemap.xml`), 'no Sitemap line');
  assert.match(txt, /User-Agent: \*\nAllow: \//, 'robots does not allow all');
});
test('manifest', () => {
  const m = JSON.parse(readBuiltBody('manifest.webmanifest'));
  assert.equal(m.short_name, 'Rahul Pandey');
  assert.equal(m.theme_color, '#0B1020');
  assert.equal(m.background_color, '#0B1020');
  assert.ok(m.icons?.length >= 2, 'manifest lists no generated icons');
});
test('jsonld', () => {
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => m[1]);
  assert.equal(blocks.length, 1, 'expected one JSON-LD block');
  const ld = JSON.parse(blocks[0]);
  assert.equal(ld['@type'], 'Person');
  assert.equal(ld.jobTitle, 'Data Scientist');
  assert.equal(ld.url, SITE);
  assert.ok(!('telephone' in ld) && !blocks[0].includes('telephone'), 'telephone in JSON-LD');
});
test('single generated favicon', () => {
  assert.ok(!existsSync('src/app/favicon.ico'), 'src/app/favicon.ico still present beside icon.tsx');
  assert.ok(existsSync('src/app/icon.tsx') && existsSync('src/app/apple-icon.tsx'), 'icon.tsx / apple-icon.tsx missing');
  const icons = html.match(/<link rel="icon"[^>]*>/g) || [];
  assert.equal(icons.length, 1, `expected one <link rel="icon">, found ${icons.length}`);
  assert.match(icons[0], /href="\/icon(\?|")/, 'the icon link is not the generated /icon');
  assert.match(html, /<link rel="apple-touch-icon" href="\/apple-icon(\?|")/, 'no generated apple-touch-icon');
});
test('vercel analytics wired', () => {
  const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
  assert.ok('@vercel/analytics' in pkg.dependencies, '@vercel/analytics is not a dependency');
  assert.match(readFileSync('src/app/layout.tsx', 'utf8'), /from '@vercel\/analytics\/next'/);
});
for (const { slug, name } of CASE_STUDIES) {
  test(`case study metadata: ${slug}`, () => {
    const page = readBuiltPage(`/work/${slug}`);
    assert.match(page, /<title>[^<]*<\/title>/);
    assert.ok(page.match(/<title>([^<]*)<\/title>/)[1].includes(name), `<title> does not contain ${name}`);
    assert.match(page, new RegExp(`rel="canonical" href="${SITE.replace(/\./g, '\\.')}/work/${slug}"`), 'canonical is not the custom domain');
    assert.equal(metaContent(page, 'property', 'og:url'), `${SITE}/work/${slug}`, 'og:url is not the custom domain');
    assert.match(page, /property="og:image"/, 'no og:image');
    assert.equal(metaContent(page, 'name', 'twitter:card'), 'summary_large_image');
  });
}
test('share images resolve on the custom domain', () => {
  for (const [label, page] of [['home', html], ['case study', readBuiltPage('/work/devops-self-healing-ai')]]) {
    const urls = [metaContent(page, 'property', 'og:image'), metaContent(page, 'name', 'twitter:image')];
    for (const url of urls) assert.ok(url && url.startsWith(`${SITE}/`), `${label}: share image ${url} is not on ${SITE}/`);
  }
});

// --- Task 9 quality pass ---
test('no hidden content in server HTML', () => {
  // Content is never shipped invisible and revealed by JS: no inline opacity:0 anywhere on the home page.
  assert.ok(!/opacity:\s*0(?![.\d])/.test(html), 'home HTML contains an opacity:0 inline style');
});
test('print shows revealed content', () => {
  // Inside the reveal's @supports/@media block, print resets .reveal to fully visible.
  const print = cssRules(builtCss()).filter(r => /\.reveal(?![\w-])/.test(r.selector) && r.parents.some(p => p.replace(/\s/g, '') === '@mediaprint'));
  assert.ok(print.length > 0, 'no .reveal rule under @media print');
  const css = builtCss();
  const body = css.slice(css.indexOf('@media print{.reveal{'));
  const rule = body.slice(0, body.indexOf('}'));
  for (const decl of ['animation:none!important', 'opacity:1!important', 'transform:none!important']) {
    assert.ok(rule.replace(/\s/g, '').includes(decl), `print .reveal lacks ${decl}`);
  }
});
test('capabilities: each pillar links its own evidence', () => {
  // Per pillar, the "Proven in" links are exactly that pillar's evidence (in order), not just present somewhere.
  const s = sliceById('capabilities');
  const [legacy, devops, avatar, insurance] = STORY.map(c => c.slug);
  // profile.pillars evidence, case studies only (other evidence projects have no page and are plain text).
  const PILLAR_EVIDENCE = {
    agentic: [legacy, devops],
    'rag-llm': [avatar, devops, legacy],
    'applied-ml': [insurance],
    mlops: [insurance, legacy, avatar],
  };
  for (const [id, slugs] of Object.entries(PILLAR_EVIDENCE)) {
    const list = s.match(new RegExp(`<ul[^>]*aria-labelledby="pillar-${id} pillar-${id}-proven"[^>]*>([\\s\\S]*?)</ul>`));
    assert.ok(list, `no "Proven in" list for pillar ${id}`);
    const hrefs = [...list[1].matchAll(/href="\/work\/([\w-]+)"/g)].map(m => m[1]);
    assert.deepEqual(hrefs, slugs, `pillar ${id} "Proven in" links`);
  }
  const applied = s.match(/<ul[^>]*aria-labelledby="pillar-applied-ml pillar-applied-ml-proven"[^>]*>([\s\S]*?)<\/ul>/);
  assert.ok(plainText(applied[1]).includes('Tata Play OTT Support POD'), 'applied-ml evidence lacks Tata Play');
});
test('work cards hold exactly one link', () => {
  // Interactive content cannot nest inside a link; each card has one link (its title) stretched over the card.
  for (const { slug } of STORY) {
    const card = workCard(slug);
    assert.equal((card.match(/<a[\s>]/g) || []).length, 1, `${slug} card has nested or extra links`);
    const title = card.match(/<h3[^>]*>([\s\S]*?)<\/h3>/);
    assert.ok(title && /<a[^>]*href="\/work\//.test(title[1]), `${slug} card link is not its title`);
  }
});
test('full skills list: each group holds its items', () => {
  const s = sliceById('skills');
  const details = s.slice(s.indexOf('<details'), s.indexOf('</details>'));
  const groups = [...details.matchAll(/<dt[^>]*>([^<]*)<\/dt>\s*<dd[^>]*>([\s\S]*?)<\/dd>/g)];
  assert.deepEqual(groups.map(g => g[1]), SKILL_GROUPS.map(escHtml), 'group order');
  for (const [, label, dd] of groups) {
    assert.ok((dd.match(/<li[\s>]/g) || []).length >= 2, `${label} has fewer than 2 items`);
  }
});
test('devops diagram has a parallel stage', () => {
  const how = sliceById('how-it-works', readBuiltPage('/work/devops-self-healing-ai'));
  assert.ok(plainText(how).includes('In parallel'), 'no "In parallel" frame on the devops diagram');
});
test('not-found page', () => {
  const page = readBuiltPage('/_not-found');
  assert.match(page, /<h1[^>]*>Page not found<\/h1>/, 'no <h1>Page not found</h1>');
  const main = page.slice(page.indexOf('<main'), page.indexOf('</main>'));
  assert.match(main, /<a[^>]*href="\/"[^>]*>[\s\S]*?Home[\s\S]*?<\/a>/, 'no Home link in <main>');
  assert.match(main, /<a[^>]*href="\/Rahul_Pandey_Resume\.pdf"[^>]*download="Rahul_Pandey_Resume\.pdf"/, 'no resume download in <main>');
  assert.equal((page.match(/<h1[\s>]/g) || []).length, 1, 'not exactly one <h1>');
});
test('experience intro is derived from the profile', () => {
  const s = sliceById('experience');
  const intro = s.match(/<h2[^>]*>[^<]*<\/h2>\s*<p[^>]*>([^<]*)<\/p>/);
  assert.ok(intro, 'no intro under the Experience h2');
  assert.ok(!/B\.Tech/.test(intro[1]), `a degree is not work experience; keep it out of the intro: ${intro[1]}`);
  assert.ok(intro[1].includes('since 2021'), `intro lacks the first role year: ${intro[1]}`);
});
test('reveal never changes opacity', () => {
  // A scroll-linked animation holds its in-between state while the page is still: a fade would leave
  // text near the viewport's bottom edge semi-transparent and below AA contrast.
  const css = builtCss();
  // The shorthand's tokens come in any order once minified: the name is the token with a @keyframes rule.
  const names = [...css.matchAll(/\.reveal\{[^}]*?animation:([^;}!]+)/g)]
    .flatMap(m => m[1].split(/[\s,]+/))
    .filter(t => css.includes(`@keyframes ${t}{`));
  assert.ok(names.length > 0, 'no .reveal animation with a @keyframes rule found');
  for (const name of names) {
    const start = css.indexOf(`@keyframes ${name}{`);
    let depth = 0, end = start;
    for (; end < css.length; end++) {
      if (css[end] === '{') depth++;
      else if (css[end] === '}' && --depth === 0) break;
    }
    assert.ok(!/opacity/.test(css.slice(start, end)), `@keyframes ${name} animates opacity`);
  }
});

// --- Release-gate minors ---
test('print styles reset colour and gradient text', () => {
  const css = builtCss();
  const i = css.indexOf('@media print');
  assert.ok(i !== -1, 'no @media print block in built CSS');
  const block = css.slice(i);
  assert.match(block, /\.text-gradient\{[^}]*-webkit-text-fill-color:currentColor!important/);
  assert.match(block, /\*\{[^}]*color:#000!important/);
});
test('404 is noindex with no home canonical', () => {
  const nf = readBuiltPage('/_not-found');
  assert.match(nf, /<meta name="robots" content="noindex/);
  assert.ok(!/rel="canonical"/.test(nf), 'canonical link present on 404');
});
