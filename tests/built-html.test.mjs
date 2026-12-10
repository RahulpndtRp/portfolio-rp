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
  // Hash links point at home sections that exist; page links point at prerendered routes.
  const src = readFileSync('src/components/site/nav.ts', 'utf8');
  const hrefs = [...src.matchAll(/href: '([^']+)'/g)].map(m => m[1]);
  assert.deepEqual(hrefs, ['/#work', '/experience', '/#contact'], `nav hrefs: ${hrefs.join(', ')}`);
  for (const href of hrefs) {
    if (href.startsWith('/#')) assert.ok(html.includes(`id="${href.slice(2)}"`), `no id for ${href}`);
    else assert.ok(readBuiltPage(href).includes('<h1'), `${href} is not a built page with an <h1>`);
  }
});

// --- Shared helpers ---
const sliceById = (id, src = html) => {
  const open = src.search(new RegExp(`<(\\w+)[^>]*\\sid="${id}"`));
  assert.ok(open !== -1, `id="${id}" not found`);
  const tag = src.slice(open + 1).match(/^\w+/)[0];
  // Nested elements of the same tag: track depth so the slice ends at the matching close tag.
  const re = new RegExp(`<${tag}[\\s>]|</${tag}>`, 'g');
  re.lastIndex = open + 1;
  let depth = 1, m;
  while (depth > 0 && (m = re.exec(src))) depth += m[0].startsWith('</') ? -1 : 1;
  assert.ok(depth === 0, `closing </${tag}> for id="${id}" not found`);
  return src.slice(open, m.index);
};
const plainText = (s) => s.replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, '');
const escHtml = (s) => s.replace(/&/g, '&amp;');
const experience = readBuiltPage('/experience');
const CASE_STUDIES = [
  { slug: 'legacy-modernization-agentic-platform', name: 'Agentic AI Platform for Legacy Modernization &amp; Workflow Intelligence', dates: 'May 2024 – Present' },
  { slug: 'devops-self-healing-ai', name: 'DevOps Self-Healing AI System', dates: 'May 2024 – Present' },
  { slug: 'avatar-conversational-advisor', name: 'Avatar-Based Conversational Advisor', dates: 'May 2024 – Present' },
  { slug: 'insurance-pdf-autofill', name: 'Automatic Filling of Applications and SmartOffice', dates: 'September 2021 – April 2024' },
];

// --- v3 hero (Aurora bento) ---
test('hero h1', () => {
  const h1s = html.match(/<h1[\s>][\s\S]*?<\/h1>/g) || [];
  assert.equal(h1s.length, 1, `expected exactly one <h1>, found ${h1s.length}`);
  assert.ok(sliceById('top').includes('<h1'), 'the <h1> is not inside the id="top" hero');
  const h1 = h1s[0];
  assert.ok(!/<h1[^>]*aria-label/.test(h1), 'the <h1> uses aria-label');
  // Visible lines "Data Scientist." / "Full stack of AI."; the name leads for assistive tech and search.
  assert.equal(plainText(h1).replace(/\s+/g, ' ').trim(), 'Rahul Pandey, Data Scientist. Full stack of AI.');
  assert.match(h1, /<span class="sr-only">Rahul Pandey, <\/span>/, 'the name in the <h1> is not visually hidden');
  assert.match(h1, /<span class="text-rainbow[^"]*">Full stack of AI\.<\/span>/, 'the second line is not rainbow text');
});
test('hero facts', () => {
  const hero = sliceById('top');
  // The label: written in sentence case, uppercased in CSS.
  const label = hero.match(/<p[^>]*uppercase[^>]*>(?:<span[^>]*><\/span>)?([^<]*)<\/p>/);
  assert.ok(label && label[1] === 'Data Scientist @ Accenture · 5+ years', `hero label: ${label && label[1]}`);
  assert.ok(plainText(hero).includes('From classic ML and deep learning to LLMs and AI agents — built, shipped and running in production.'),
    'hero sentence missing');
  // The display title stays on the page (§6.4 renamed <title>), in the footer.
  assert.ok(html.includes('Data Scientist — Generative &amp; Agentic AI'), 'missing: the display title');
});
test('hero states years of experience', () => {
  const years = readFileSync('src/content/profile.ts', 'utf8').match(/yearsOfExperience: '([^']+)'/);
  assert.ok(years, 'profile.yearsOfExperience not found');
  assert.equal(years[1], '5+');
  assert.ok(plainText(sliceById('top')).includes(`${years[1]} years`), `the hero does not say "${years[1]} years"`);
});
test('hero ctas', () => {
  const hero = sliceById('top');
  assert.match(hero, /<a[^>]*href="\/Rahul_Pandey_Resume\.pdf"[^>]*download="Rahul_Pandey_Resume\.pdf"/, 'no résumé download in the hero');
  assert.ok(hero.includes('href="#contact"'), 'no href="#contact" in the hero');
  assert.ok(/Download résumé/.test(hero) && /Say hello/.test(hero), 'hero CTA labels');
});
test('hero visible without JS', () => assert.ok(!/opacity:\s*0(?![.\d])/.test(sliceById('top')), 'hero contains opacity:0'));
test('hero photo tile', () => {
  assert.match(sliceById('top'), /<img[^>]*\salt="Portrait of Rahul Pandey"/, 'the hero photo lost its alt text');
});
test('exactly one id="top"', () => assert.equal((html.match(/\sid="top"/g) || []).length, 1));
test('main shows content, not a loader', () => {
  const main = sliceTag('main');
  assert.ok(main.includes('<h1'), 'no <h1 inside <main>');
  assert.ok(!main.includes('Loading Portfolio'), '<main> contains "Loading Portfolio"');
});

// --- v3 numbers row and wins tile ---
test('number tiles', () => {
  const s = sliceById('impact');
  for (const v of ['5+', '6', '150+', '~70%']) assert.match(s, new RegExp(`<p class="text-rainbow[^"]*">${v.replace(/[+]/g, '\\+')}</p>`), `#impact misses the numeral ${v}`);
  for (const t of ['years building AI systems', 'projects, from recommenders to AI agents', 'insurance carriers, 95% accuracy',
    'less manual dependency analysis effort']) assert.ok(s.includes(t), `#impact misses: ${t}`);
  // Right after the hero.
  const top = html.search(/\sid="top"/);
  const impact = html.search(/\sid="impact"/);
  assert.ok(impact > top && !/<section[^>]*\sid="/.test(html.slice(top + 1, impact).replace(/^[^>]*>/, '')), '#impact does not come right after the hero');
});
test('wins tile (both hackathons on the first screen)', () => {
  const s = sliceById('impact');
  const warm = s.slice(s.indexOf('tile-warm'));
  const tile = warm.slice(0, warm.indexOf('</ul>'));
  assert.ok(plainText(tile).includes('2× Hackathon winner'), 'no "2× Hackathon winner" label');
  for (const w of ['NVIDIA AI NIM 2024', 'India GSI Open 2025']) assert.ok(plainText(tile).includes(w), `wins tile misses ${w}`);
});

// --- v3 "What I know" ---
const EXPERTISE = [
  ['Machine Learning', 'Predict &amp; decide'],
  ['Deep Learning &amp; NLP', 'Understand language &amp; speech'],
  ['Generative AI &amp; LLMs', 'Ground and tune LLMs'],
  ['Agentic AI', 'Agents that act'],
  ['MLOps &amp; Cloud', 'Ship and run it'],
  ['Data &amp; Vector DBs', 'Store and retrieve'],
];
test('expertise tiles', () => {
  const s = sliceById('expertise');
  assert.match(s, /<h2[^>]*>Six areas, one data scientist\.<\/h2>/, 'expertise heading');
  const titles = [...s.matchAll(/<h3[^>]*>([^<]*)<\/h3>/g)].map(m => m[1]);
  assert.deepEqual(titles, EXPERTISE.map(e => e[1]), 'expertise tile titles');
  for (const [label] of EXPERTISE) {
    assert.ok(s.includes(`>${label}</p>`), `no expertise label ${label}`);
    // Each tile's tools are a named list.
    assert.ok(s.includes(`aria-label="${label} tools"`), `no tools list for ${label}`);
  }
  for (const tool of ['XGBoost', 'PyTorch', 'LoRA', 'LangGraph', 'Kubernetes', 'Qdrant']) assert.ok(s.includes(`>${tool}<`), `tool ${tool} missing`);
  assert.match(s, /<a[^>]*href="\/Rahul_Pandey_Resume\.pdf"[^>]*download="Rahul_Pandey_Resume\.pdf"/, 'no "full list in the résumé" link');
  assert.ok(!s.includes('%'), '% found in expertise');
});

// --- v3 proof list and career tile ---
const PROOF = [
  ['/work/legacy-modernization-agentic-platform', 'Legacy Modernization Platform', '~70% less manual dependency analysis effort'],
  ['/work/devops-self-healing-ai', 'DevOps Self-Healing AI', 'Faster incident triage and root-cause identification'],
  ['/work/avatar-conversational-advisor', 'Avatar Conversational Advisor', '95% accuracy on an internal evaluation set'],
  ['/work/insurance-pdf-autofill', 'Insurance PDF Auto-fill', '95% PDF auto-fill accuracy across 150+ insurance carriers'],
  ['/experience#video-ready-revamp', 'Video Ready Revamp', 'Recommendation engine with LightFM, SVD and TF-IDF'],
  ['/experience#tata-play-ott-support-pod', 'Tata Play OTT Support POD', 'Few-shot BERT ticket classifier — 95% accuracy'],
];
test('proof rows: one link each, to its detail page, named "<project>: <result>"', () => {
  const s = sliceById('work');
  assert.match(s, /<h2[^>]*>Proof · selected work<\/h2>/, 'proof heading');
  const items = s.match(/<li[\s>][\s\S]*?<\/li>/g) || [];
  assert.equal(items.length, PROOF.length, 'proof row count');
  items.forEach((li, i) => {
    const [href, name, result] = PROOF[i];
    const links = [...li.matchAll(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
    assert.equal(links.length, 1, `row ${name} holds ${links.length} links`);
    assert.equal(links[0][1], href, `row ${name} links to ${links[0][1]}`);
    assert.equal(plainText(links[0][2]).replace(/\s+/g, ' ').trim(), `${name}: ${result}`.replace(/&/g, '&amp;'));
  });
  // Every target exists: case-study pages and project anchors on /experience.
  for (const [href] of PROOF) {
    if (href.startsWith('/work/')) assert.ok(readBuiltPage(href).includes('<h1'), `${href} not built`);
    else assert.ok(experience.includes(`id="${href.split('#')[1]}"`), `${href}: anchor missing on /experience`);
  }
});
test('no resume bullets on the home page', () => {
  // The first bullet of every project: detail lives on /experience and the case studies.
  for (const b of FIRST_BULLETS) assert.ok(!html.includes(b), `a resume bullet is printed on the home page: ${b}`);
});
test('career tile', () => {
  const start = html.search(/<section[^>]*aria-labelledby="career-title"/);
  assert.ok(start !== -1, 'no career tile');
  const s = html.slice(start, html.indexOf('</section>', start));
  for (const t of ['Accenture', '2024 – now', 'TO THE NEW', '2021 – 2024', 'Claude Certified Architect – Foundations',
    'Databricks Certified Machine Learning Associate']) assert.ok(s.includes(t), `career tile misses ${t}`);
  assert.match(s, /<a[^>]*href="\/experience"/, 'career tile does not link to /experience');
  assert.match(s, /<a[^>]*href="\/experience#certifications"/, 'no link to the full certifications list');
  assert.ok(experience.includes('id="certifications"'), '/experience has no #certifications');
});
test('section order', () => {
  const ids = [...html.matchAll(/<section[^>]*\sid="([\w-]+)"[^>]*>/g)].map(m => m[1]);
  assert.deepEqual(ids, ['top', 'impact', 'expertise', 'work', 'contact']);
});
test('old v2 sections removed', () => {
  for (const id of ['capabilities', 'experience', 'skills', 'achievements', 'projects', 'resume']) {
    assert.ok(!new RegExp(`\\sid="${id}"`).test(html), `id="${id}" still on the home page`);
  }
  assert.ok(!/role="tablist"/.test(html), 'tabs on the home page');
});


// --- /experience (the full career; detail moved off the home page) ---
const FIRST_BULLETS = [
  'Built autonomous AI agents to analyze and process 500K+ lines of VB6 code',
  'Built multi-agent orchestration pipelines using LangGraph and Google ADK',
  'Developed a 95% accurate (on an internal evaluation set) avatar-based chatbot',
  'Built an AI solution for auto-filling PDFs for 150+ insurance carriers with 95% accuracy.',
  'Built the recommendation engine for the VideoReady tool.',
  'Built a custom BERT model with few-shot learning to classify tickets, achieving 95% accuracy.',
];
test('experience page: roles, dates and projects', () => {
  const h1s = experience.match(/<h1[\s>][\s\S]*?<\/h1>/g) || [];
  assert.equal(h1s.length, 1, 'experience page needs exactly one <h1>');
  assert.equal((experience.match(/<main[\s>]/g) || []).length, 1, 'expected exactly one <main>');
  const roles = sliceById('roles', experience);
  for (const t of ['AI/ML Computational Science Senior Analyst', 'Software Engineer - Data Scientist',
    'Accenture', 'TO THE NEW', 'May 2024 – Present', 'September 2021 – April 2024']) {
    assert.ok(roles.includes(t), `missing from /experience roles: ${t}`);
  }
  for (const n of ['Agentic AI Platform for Legacy Modernization &amp; Workflow Intelligence', 'DevOps Self-Healing AI System',
    'Avatar-Based Conversational Advisor', 'Automatic Filling of Applications and SmartOffice', 'Video Ready Revamp', 'Tata Play OTT Support POD']) {
    assert.ok(roles.includes(n), `missing project on /experience: ${n}`);
  }
  for (const b of FIRST_BULLETS) assert.ok(roles.includes(b), `bullet missing on /experience: ${b}`);
  assert.ok(roles.includes('LLM-as-a-judge scoring and regression checks before releases'), 'last legacy bullet missing');
  for (const { slug } of CASE_STUDIES) assert.ok(roles.includes(`href="/work/${slug}"`), `/experience lacks a link to /work/${slug}`);
});
test('experience page: education is a separate block, not a role', () => {
  const roles = sliceById('roles', experience);
  assert.ok(!/B\.Tech|IMS Engineering College/.test(roles), 'education listed among the roles');
  const edu = sliceById('education', experience);
  for (const t of ['B.Tech. in Computer Science and Engineering', 'IMS Engineering College', 'August 2017 – July 2021']) {
    assert.ok(edu.includes(t), `education misses ${t}`);
  }
  assert.ok(edu.includes('data-education'), 'no data-education block');
});
test('experience page: wins, certifications, skills, open source', () => {
  const certs = sliceById('certifications', experience);
  for (const a of ['Winner of NVIDIA AI NIM Hackathon at NVIDIA AI Summit 2024', 'Winner of India GSI Open Hackathon 2025',
    'Claude Certified Architect – Foundations Certification', 'Databricks Certified Machine Learning Associate',
    'Introduction to TensorFlow for Artificial Intelligence, Machine Learning, and Deep Learning',
    'Convolutional Neural Networks in TensorFlow', 'Statistics &amp; Mathematics for Data Science &amp; Data Analytics',
    'NLP-Natural Language Processing with Python']) {
    assert.ok(certs.includes(a), `missing from /experience certifications: ${a}`);
  }
  const skills = sliceById('skills', experience);
  const groups = [...skills.matchAll(/<dt[^>]*>([^<]*)<\/dt>\s*<dd[^>]*>([^<]*)<\/dd>/g)];
  assert.deepEqual(groups.map(g => g[1]), SKILL_GROUPS.map(escHtml), 'skill group order');
  for (const [, label, items] of groups) assert.ok(items.split(' · ').length >= 2, `${label} has fewer than 2 items`);
  assert.ok(!skills.includes('%'), '% found in skills');
  for (const url of ['https://github.com/RahulpndtRp/mem-rp', 'https://github.com/RahulpndtRp/AskGenie',
    'https://github.com/RahulpndtRp/ai-learning-assistant']) {
    assert.ok(sliceById('open-source', experience).includes(`href="${url}"`), `missing open-source link ${url}`);
  }
});
test('experience page: résumé, metadata, no coming-soon', () => {
  assert.match(experience, /<a[^>]*href="\/Rahul_Pandey_Resume\.pdf"[^>]*download="Rahul_Pandey_Resume\.pdf"/, 'no résumé download');
  assert.match(experience, /<title>Experience — Rahul Pandey<\/title>/);
  assert.match(experience, /rel="canonical" href="https:\/\/www\.rahulpandey\.xyz\/experience"/);
  assert.equal(metaContent(experience, 'property', 'og:url'), 'https://www.rahulpandey.xyz/experience');
  assert.match(experience, /property="og:image"/, 'no og:image');
  assert.ok(!/coming soon/i.test(experience), '"coming soon" on /experience');
});

// --- v3 /experience: the designed career page ---
const PROJECT_IDS = ['legacy-modernization-agentic-platform', 'devops-self-healing-ai', 'avatar-conversational-advisor',
  'insurance-pdf-autofill', 'video-ready-revamp', 'tata-play-ott-support-pod'];
// Every resume bullet's first sentence for one project per role (Accenture: legacy platform; TO THE NEW: auto-fill).
const ALL_BULLETS = {
  'legacy-modernization-agentic-platform': [
    'Built autonomous AI agents to analyze and process 500K+ lines of VB6 code, logs, stored procedures, and enterprise database interactions.',
    'Engineered automated pipelines generating 50K+ workflow mappings and dependency relationships across 1000+ application components and database entities.',
    'Enabled engineering teams to accelerate modernization and forward engineering efforts by reducing manual dependency analysis effort by ~70%.',
    'Developed AWS-hosted full-stack agentic AI platform using React, Python, LangChain, Google ADK, and Amazon Bedrock (Claude/OpenAI/Self-Hosted models).',
    'Built scalable streaming-based conversational interfaces and multi-agent orchestration workflows supporting real-time reasoning and enterprise tool integrations.',
    'Implemented frontend-to-backend workflow tracing and table-level impact analysis for legacy modernization and business logic discovery.',
    'Designed Aurora PostgreSQL-based structured knowledge systems enabling intelligent querying, contextual analysis, and workflow exploration.',
    'Developed CI/CD pipelines using Jenkins for automated deployment, workflow validation, and cloud-based platform operations on AWS infrastructure, with LLM evaluation',
  ],
  'insurance-pdf-autofill': [
    'Built an AI solution for auto-filling PDFs for 150+ insurance carriers with 95% accuracy.',
    'Deployed a custom DistilBERT model for label prediction, achieving 98% accuracy.',
    'Mapped web form data to PDF fields with 95% accuracy.',
    'Integrated AWS SageMaker for real-time deployment and auto-retraining of models.',
    'Applied rule-based Section Mapping to improve data accuracy in PDFs.',
  ],
};
test('experience page: one anchor per project, inside its role', () => {
  for (const id of PROJECT_IDS) assert.equal((experience.match(new RegExp(`\\sid="${id}"`, 'g')) || []).length, 1, `id="${id}" not exactly once`);
  const accenture = sliceById('accenture', experience);
  const toTheNew = sliceById('to-the-new', experience);
  for (const id of PROJECT_IDS.slice(0, 3)) assert.ok(accenture.includes(`id="${id}"`), `${id} not under Accenture`);
  for (const id of PROJECT_IDS.slice(3)) assert.ok(toTheNew.includes(`id="${id}"`), `${id} not under TO THE NEW`);
  for (const [t, d] of [['AI/ML Computational Science Senior Analyst', 'May 2024 – Present'], ['Software Engineer - Data Scientist', 'September 2021 – April 2024']]) {
    const role = t.startsWith('AI') ? accenture : toTheNew;
    assert.ok(role.includes(t) && role.includes(d), `role header lacks ${t} / ${d}`);
  }
});
test('experience page: every bullet of one project per role is in the server HTML', () => {
  for (const [id, bullets] of Object.entries(ALL_BULLETS)) {
    const tile = sliceById(id, experience);
    for (const b of bullets) assert.ok(tile.includes(b), `${id}: bullet missing: ${b}`);
  }
  // Every project shows all its bullets: the count of numbered bullet rows equals the resume count.
  for (const [id, n] of [['legacy-modernization-agentic-platform', 8], ['devops-self-healing-ai', 6], ['avatar-conversational-advisor', 8],
    ['insurance-pdf-autofill', 5], ['video-ready-revamp', 5], ['tata-play-ott-support-pod', 2]]) {
    const tile = sliceById(id, experience);
    const rows = [...tile.matchAll(/<span aria-hidden="true"[^>]*>(\d\d)<\/span>/g)].map(m => m[1]);
    assert.equal(rows.length, n, `${id}: ${rows.length} bullets shown, expected ${n}`);
    if (n > 3) assert.match(tile, new RegExp(`<details[\\s>][\\s\\S]*All ${n} points`), `${id}: no "All ${n} points" disclosure`);
  }
});
test('experience page: key numbers are gradient numerals with qualifiers intact', () => {
  const avatar = sliceById('avatar-conversational-advisor', experience);
  for (const v of ['95%', '98%', '10x', '20%']) assert.match(avatar, new RegExp(`<p class="text-rainbow[^"]*">${v}</p>`), `avatar numeral ${v}`);
  assert.ok(avatar.includes('chatbot accuracy (on an internal evaluation set)'), 'avatar qualifier missing');
  assert.match(sliceById('legacy-modernization-agentic-platform', experience), /<p class="text-rainbow[^"]*">~70%<\/p>/, 'legacy ~70% numeral');
  assert.ok(!/text-rainbow/.test(sliceById('video-ready-revamp', experience)), 'video ready shows a numeral but has no resume number');
  assert.ok(sliceById('devops-self-healing-ai', experience).includes('Faster incident triage and root-cause identification.'), 'devops outcomes missing');
});
test('experience page: case-study links only where a case study exists', () => {
  for (const id of PROJECT_IDS) {
    const tile = sliceById(id, experience);
    const study = CASE_STUDIES.find((c) => c.slug === id);
    if (study) assert.match(tile, new RegExp(`<a[^>]*href="/work/${id}"[^>]*>Read the case study`), `${id}: no "Read the case study" link`);
    else assert.ok(!tile.includes('href="/work/'), `${id}: links to a case study that does not exist`);
  }
});
test('experience page: education block comes after the roles', () => {
  const rolesEnd = experience.indexOf(sliceById('roles', experience)) + sliceById('roles', experience).length;
  const edu = experience.indexOf('data-education');
  assert.ok(edu > rolesEnd, 'data-education is not after the roles');
  assert.ok(!sliceById('roles', experience).includes('data-education'), 'education inside the roles');
});
test('experience page: wins on the warm tile, repos open in a new tab', () => {
  const certs = sliceById('certifications', experience);
  const warm = certs.slice(certs.indexOf('tile-warm'));
  for (const a of ['Winner of NVIDIA AI NIM Hackathon at NVIDIA AI Summit 2024', 'Winner of India GSI Open Hackathon 2025']) {
    assert.ok(warm.slice(0, warm.indexOf('</ul>')).includes(a), `win not on the warm tile: ${a}`);
  }
  const repos = [...sliceById('open-source', experience).matchAll(/<a\s[^>]*href="(https:\/\/github\.com\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
  assert.equal(repos.length, 3, 'expected 3 GitHub repo links');
  for (const [tag, , inner] of repos) {
    assert.match(tag, /target="_blank"/, 'repo link does not open a new tab');
    assert.match(tag, /rel="noopener noreferrer"/, 'repo link lacks rel');
    assert.ok(inner.includes('(opens in a new tab)'), 'repo link lacks the new-tab hint');
  }
});
test('experience page: page nav anchors resolve and the closing CTA', () => {
  const nav = experience.match(/<nav[^>]*aria-label="On this page"[^>]*>([\s\S]*?)<\/nav>/);
  assert.ok(nav, 'no "On this page" nav');
  const ids = new Set([...experience.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
  const targets = [...nav[1].matchAll(/href="#([^"]+)"/g)].map(m => m[1]);
  for (const id of [...PROJECT_IDS, 'accenture', 'to-the-new', 'education', 'certifications']) assert.ok(targets.includes(id), `page nav lacks #${id}`);
  const missing = [...experience.matchAll(/href="#([^"]+)"/g)].map(m => m[1]).filter(id => !ids.has(id));
  assert.deepEqual(missing, [], 'in-page links without a target');
  const cta = experience.slice(experience.search(/<section[^>]*aria-labelledby="exp-cta-title"/));
  assert.match(cta.slice(0, cta.indexOf('</section>')), /href="\/#contact"/, 'closing CTA lacks Say hello');
  assert.match(cta.slice(0, cta.indexOf('</section>')), /href="\/Rahul_Pandey_Resume\.pdf"[^>]*download=/, 'closing CTA lacks the résumé');
  assert.ok(experience.includes('Two roles since 2021 — every project, in detail.'), 'intro line');
});
test('nav: Experience is the current page on /experience', () => {
  const header = experience.slice(experience.indexOf('<header'), experience.indexOf('</header>'));
  assert.match(header, /<a[^>]*href="\/experience"[^>]*aria-current="page"|<a[^>]*aria-current="page"[^>]*href="\/experience"/, 'Experience link lacks aria-current="page"');
  const work = readBuiltPage('/work/devops-self-healing-ai');
  const wHeader = work.slice(work.indexOf('<header'), work.indexOf('</header>'));
  assert.match(wHeader, /<a[^>]*href="\/#work"[^>]*aria-current="page"|<a[^>]*aria-current="page"[^>]*href="\/#work"/, 'Work link lacks aria-current="page" on a case study');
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
    assert.match(page, new RegExp(`<a[^>]*href="/experience#${slug}"[^>]*>Full experience`), 'no "Full experience" link to the project on /experience');
    assert.ok(experience.includes(`id="${slug}"`), `/experience#${slug} has no target`);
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


// --- v3 contact ---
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
test('contact field edges are line-strong on a glass tile', () => {
  const s = sliceById('contact');
  const form = s.slice(s.indexOf('<form'), s.indexOf('</form>'));
  const controls = [...form.matchAll(/<(input|textarea)\s[^>]*>/g)].filter(m => /id="contact-(name|email|message)"/.test(m[0]));
  assert.equal(controls.length, 3, 'expected the three contact fields');
  for (const [tag] of controls) {
    assert.match(tag, /border-line-strong(?![-\w])/, `a contact field lacks border-line-strong: ${tag.slice(0, 80)}`);
    assert.match(tag, /\bbg-bg(?![-\w])/, 'the field fill is no longer bg (update the contrast test pair)');
  }
  // The tile holding the form is glass (the contrast test checks line-strong against glass on bg and on the cyan glow).
  const cardOpen = s.lastIndexOf('<div', s.indexOf('id="contact-form-title"'));
  const card = s.slice(cardOpen, s.indexOf('>', cardOpen));
  assert.match(card, /class="tile(?![-\w])/, `the form card is not a glass tile: ${card}`);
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
test('fonts loaded: Sora and JetBrains Mono', () => {
  const css = builtCss();
  const cls = (htmlOpenTag().match(/class="([^"]*)"/) || [])[1] || '';
  // next/font emits `.<hashed>{--font-sora:'Sora', ...}`; that class must sit on <html>.
  for (const [variable, family] of [['--font-sora', 'Sora'], ['--font-mono', 'JetBrains Mono']]) {
    const classes = [...css.matchAll(new RegExp(`\\.([\\w-]+)\\{${variable}:`, 'g'))].map(m => m[1]);
    assert.ok(classes.length > 0, `no rule defines ${variable}`);
    assert.ok(css.includes(family), `${family} not in the built CSS`);
    assert.ok(classes.some(c => cls.split(/\s+/).includes(c)), `<html> lacks the ${variable} class (${cls})`);
    assert.ok(css.includes(`font-family:var(${variable})`), `no font-family: var(${variable}) utility`);
  }
  assert.ok(!/Space Grotesk|__Inter/.test(css), 'an old v2 font is still in the built CSS');
  assert.ok(html.includes('font-mono') && html.includes('font-display'), 'mono or display font unused');
});
test('header has the résumé pill', () => {
  const header = sliceTag('header').replace(/<nav[\s\S]*?<\/nav>/g, '');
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
    assert.ok(names.includes('Rahul Pandey'), `${viewport}: no name link (names: ${names.join(' | ')})`);
    assert.ok(names.includes('Download Résumé'), `${viewport}: no "Download Résumé" control (names: ${names.join(' | ')})`);
    if (viewport === 'mobile') assert.ok(names.includes('Menu'), `mobile: no Menu button (names: ${names.join(' | ')})`);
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
    const links = [...nav.matchAll(/<a\s([^>]*)>([\s\S]*?)<\/a>/g)].map(m => [m[2].replace(/<[^>]+>/g, '').trim(), (m[1].match(/href="([^"]+)"/) || [])[1]]);
    assert.deepEqual(links, [['Work', '/#work'], ['Experience', '/experience'], ['Contact', '/#contact']]);
  }
});
test('rainbow text has a solid fallback and a forced-colors reset', () => {
  const css = builtCss();
  assert.match(css, /\.text-rainbow\{color:#f9a8d4\}/i, 'no solid colour fallback for .text-rainbow');
  const forced = cssRules(css).filter(r => /\.text-rainbow/.test(r.selector) && r.parents.some(p => p.includes('forced-colors')));
  assert.ok(forced.length > 0, 'no forced-colors rule for .text-rainbow');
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
  const pulse = cssRules(css).filter(r => /\.dot-pulse/.test(r.selector));
  assert.ok(pulse.length > 0 && pulse.every(r => r.parents.some(p => p.replace(/\s/g, '').includes('prefers-reduced-motion:no-preference'))),
    '.dot-pulse animates outside prefers-reduced-motion: no-preference');
});
test('section labels', () => {
  for (const [id, label] of [['expertise', 'WHAT I KNOW'], ['contact', 'GET IN TOUCH']]) {
    const s = sliceById(id);
    // Labels are written in sentence case and uppercased in CSS (screen readers then read words, not letters).
    const p = s.match(/<p[^>]*uppercase[^>]*>([^<]*)<\/p>/);
    assert.ok(p && p[1].toUpperCase() === label, `#${id} lacks the label ${label}`);
    assert.match(s, /<h2[^>]*font-display/, `#${id} h2 not in font-display`);
  }
});
const SKILL_GROUPS = ['Generative AI', 'LLMs', 'Agentic AI', 'Machine Learning', 'Deep Learning', 'NVIDIA Tech', 'ML & DL Tools',
  'IDE/Build Tools', 'Cloud Services', 'Database', 'Programming Languages/Frameworks'];
test('footer', () => {
  const footer = sliceTag('footer');
  assert.ok(footer.includes('Data Scientist — Generative &amp; Agentic AI'), 'footer lacks the display title');
  assert.ok(footer.includes('Rahul Pandey'), 'footer lacks the name');
  assert.ok(/<a[^>]*href="\/Rahul_Pandey_Resume\.pdf"[^>]*download="Rahul_Pandey_Resume\.pdf"/.test(footer), 'no resume download in footer');
  assert.ok(footer.includes('Download résumé'), 'no "Download résumé" link text');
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
  const pages = { home: html, experience, ...Object.fromEntries(CASE_STUDIES.map(({ slug }) => [slug, readBuiltPage(`/work/${slug}`)])) };
  for (const [name, page] of Object.entries(pages)) {
    const main = page.slice(page.indexOf('<main'), page.indexOf('</main>'));
    const footer = page.slice(page.indexOf('<footer'), page.indexOf('</footer>'));
    for (const tag of [...listTags(main), ...listTags(footer)]) {
      assert.match(tag, /role="list"/, `${name}: a list without role="list": ${tag.slice(0, 100)}`);
    }
  }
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
  assert.equal(locs.length, 6, `expected 6 <loc>, found ${locs.length}`);
  assert.ok(locs.includes(`${SITE}/experience`), 'sitemap misses /experience');
  for (const loc of locs) assert.ok(loc.startsWith(SITE), `${loc} is not on ${SITE}`);
  for (const { slug } of CASE_STUDIES) assert.ok(locs.includes(`${SITE}/work/${slug}`), `sitemap misses /work/${slug}`);
  assert.equal((xml.match(/<lastmod>/g) || []).length, 6, 'every entry needs a <lastmod>');
});
test('robots', () => {
  const txt = readBuiltBody('robots.txt');
  assert.ok(txt.includes(`Sitemap: ${SITE}/sitemap.xml`), 'no Sitemap line');
  assert.match(txt, /User-Agent: \*\nAllow: \//, 'robots does not allow all');
});
test('manifest', () => {
  const m = JSON.parse(readBuiltBody('manifest.webmanifest'));
  assert.equal(m.short_name, 'Rahul Pandey');
  assert.equal(m.theme_color, '#0B0618');
  assert.equal(m.background_color, '#0B0618');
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
  assert.match(block, /\.text-rainbow\{[^}]*-webkit-text-fill-color:currentColor!important/);
  assert.match(block, /\*\{[^}]*color:#000!important/);
});
test('404 is noindex with no home canonical', () => {
  const nf = readBuiltPage('/_not-found');
  assert.match(nf, /<meta name="robots" content="noindex/);
  assert.ok(!/rel="canonical"/.test(nf), 'canonical link present on 404');
});
