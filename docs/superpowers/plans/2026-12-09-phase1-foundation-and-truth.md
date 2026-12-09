# Phase 1: Foundation Upgrade, Content Truth Hotfix, Early Release — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a secure (Next 16) and honest (resume-accurate) version of the *current* site to production, before the redesign starts.

**Architecture:** Two feature branches off `dev`, each merged `--no-ff` into `dev`, then `dev` is merged into `main`:
- `chore/foundation-upgrade`: dependency and config upgrade plus cleanup. The site looks the same.
- `fix/content-truth-hotfix`: edits to facts and content only, in the existing components and data files. No visual redesign.

Tests use Node's built-in runner (`node --test`), so no test dependency is added. They check two things:
- the source text, for banned and required claims;
- the prerendered HTML in `.next/server/app/index.html`.

**Tech Stack:** Next.js 16.5.1, React 19, TypeScript strict, Tailwind 3.4, ESLint 9 (flat config), framer-motion 12, lucide-react 0.511 (kept; see constraints).

**Spec:** `docs/superpowers/specs/2026-12-09-portfolio-revamp-design.md` (§2 anti-goals, §6.4, §7 rows 1, 1b, Early release). Facts come from `docs/superpowers/specs/resume-2026-12-09.txt`.

## Global Constraints

- Every fact on the site must trace to `resume-2026-12-09.txt`. Copy numbers and qualifiers exactly (e.g. "on an internal evaluation set").
- Experience is "5+ years". Titles are exact:
  - Accenture: "AI/ML Computational Science Senior Analyst" (May 2024 – Present).
  - TO THE NEW: "Software Engineer - Data Scientist" (September 2021 – April 2024).
  - Headline: "Data Scientist".
- Site URL: `https://www.rahulpandey.xyz`. No phone number anywhere in `src/`.
- `package.json` `"engines": { "node": "22.x" }`. Next `16.5.1`; `react`/`react-dom` `^19`.
- **Keep `lucide-react` at 0.511.x in this phase.** Later versions removed the `Github`/`Linkedin` brand icons this code imports.
- No visual redesign in this phase. Remove, rewrite text, or fix only.
- Commit messages end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Never push to `main` except in Task 6.

## Review Focus

1. **Dangling in-page links after sections are removed.** Header, footer, and hero links to `#blog` or other removed ids must not remain; every `href="#x"` needs an element with `id="x"`. Pinned by the `anchors resolve` test (Task 4).
2. **Resume download still works.** Every resume link points to `/resume.pdf`, and `public/resume.pdf` exists. Pinned by the `resume link` test (Task 4).
3. **A broken Production deploy goes unnoticed.** Vercel keeps serving the old site if the Next 16 build fails there. Task 6 checks the deployment state for the merge commit and checks the live HTML. A local build is not proof.
4. **React 19 hydration or runtime errors that a build doesn't catch** (e.g. `<button>` nested inside `<a>`, invalid DOM nesting). Pinned by the headless-Chrome console check in Tasks 2 and 5.
5. **Claims phrased differently from the banned list** (e.g. "four years", "Fortune-500"). Task 4's reviewer step greps for these variants by hand.

---

## Branch A: `chore/foundation-upgrade`

### Task 1: Upgrade to Next 16, React 19, ESLint 9

**Files:**
- Modify: `package.json`, `package-lock.json`, `next.config.mjs`, `tsconfig.json` (if Next rewrites it)
- Delete: `.eslintrc.json`
- Create: `eslint.config.mjs`

**Interfaces:**
- Produces these npm scripts, used by every later task:
  - `build` = `next build`
  - `lint` = `eslint .`
  - `typecheck` = `tsc --noEmit`
  - `test` = `node --test tests/`

- [ ] **Step 1: Branch.** `git checkout dev && git pull --ff-only && git checkout -b chore/foundation-upgrade`
- [ ] **Step 2: Install.**
  `npm install next@16.5.1 react@^19 react-dom@^19 && npm install -D @types/react@^19 @types/react-dom@^19 eslint@^9 eslint-config-next@16.5.1`
  Expected: exits 0. Peer warnings for lucide-react or framer-motion are acceptable; peer errors are not.
- [ ] **Step 3: Update `package.json`.**
  - Scripts: `"lint": "eslint ."`, `"typecheck": "tsc --noEmit"`, `"test": "node --test tests/"`.
  - Add `"engines": { "node": "22.x" }`.
- [ ] **Step 4: `next.config.mjs`.** Remove the `eslint` key; keep `reactStrictMode: true`.
- [ ] **Step 5: Flat config.** Delete `.eslintrc.json`. Create `eslint.config.mjs` that spreads `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`, with `globalIgnores([".next/**", "node_modules/**", ".temp/**", "next-env.d.ts"])` (from `eslint/config`).
- [ ] **Step 6: Build.** `npm run build`
  Expected: "Compiled successfully" and route `/` marked static (○).
  Fix any type errors React 19 types introduce, e.g. `JSX` namespace or `useRef` arguments, with the smallest possible change.
- [ ] **Step 7: Lint.** `npm run lint`
  Expected: 0 errors. Fix the known 8 `react/no-unescaped-entities` errors by escaping with `&apos;`/`&quot;` (`loading.tsx:36`, `not-found.tsx:13`, `Contact.tsx:504`, `Hero.tsx:58`, `Projects.tsx:466,492`). Rules new in ESLint 9 or the TS preset may be fixed or, if purely stylistic, set to `warn` in `eslint.config.mjs`, with a one-line comment per rule.
- [ ] **Step 8: Audit.** `npm audit --omit=dev`
  Expected: 0 high and 0 critical.
- [ ] **Step 9: Commit.** `git add -A && git commit -m "chore: upgrade to Next 16.5.1, React 19, ESLint 9 flat config"`

### Task 2: Remove layout cruft and dead code

**Files:**
- Modify: `src/app/layout.tsx`, `src/components/common/Layout.tsx`, `src/app/globals.css`, `src/types/index.ts`, `src/lib/utils.ts`
- Delete: `src/app/test-page.tsx`, `src/hooks/useInView.ts`, `src/types/experience.ts`, `src/types/project.ts`, `public/next.svg`, `public/vercel.svg`
- Test: `tests/built-html.test.mjs`

**Interfaces:**
- Produces `tests/helpers.mjs`:
  - `readBuiltHome(): string` returns the contents of `.next/server/app/index.html`; it throws "run npm run build first" if missing.
  - `srcFiles(): string[]` returns every `.ts`/`.tsx` path under `src/`.
  - Tasks 3 to 5 reuse both.

- [ ] **Step 1: Write the failing test** in `tests/built-html.test.mjs`:
```js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readBuiltHome } from './helpers.mjs';
const html = readBuiltHome();
test('exactly one <main>', () => assert.equal((html.match(/<main[\s>]/g) || []).length, 1));
test('no placeholder verification', () => assert.ok(!html.includes('your-google-verification-code')));
test('no page-load console script', () => assert.ok(!html.includes('Page Load Time')));
test('no google fonts preconnect', () => assert.ok(!html.includes('fonts.googleapis.com')));
test('theme-color meta present', () => assert.match(html, /<meta name="theme-color"/));
```
- [ ] **Step 2: Run.** `npm run build && npm test`
  Expected: FAIL on `<main>`, verification, console script and preconnect.
- [ ] **Step 3: Implement.** In `src/app/layout.tsx`:
  - Remove the Google Fonts preconnect and dns-prefetch tags, the GA dns-prefetch, the hand-rolled GA `<script>` blocks, the page-load `console.log` script, and `verification.google`.
  - Move `theme-color` out of `metadata.other` into `export const viewport: Viewport = { themeColor: '#0F0F23' }`.
  - Keep one `<main id="main-content">`: either the one in `layout.tsx` or the one in `common/Layout.tsx` (change the other to a `<div>`). The skip link must target it.
  - In `globals.css`, remove the `@import` of Google Fonts plus the duplicate `.sr-only` / `.focus\:not-sr-only` rules.
  - Delete the dead files listed above, the duplicate `Certification` interface in `types/index.ts`, and the unused `utils.ts` exports (`formatDate`, `truncateText`, `slugify`, `debounce`). Confirm with `grep -rn` that each is unused before deleting.
- [ ] **Step 4: Run.** `npm run build && npm test && npm run lint && npm run typecheck`
  Expected: all pass.
- [ ] **Step 5: Browser check.**
  - Run `npm run start` (in the background), then headless Chrome (`"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new`), saving screenshots under the session scratchpad:
    - `--screenshot=<scratchpad>/a-1440.png --window-size=1440,900 http://localhost:3000`
    - `--screenshot=<scratchpad>/a-390.png --window-size=390,844 http://localhost:3000`
  - View both screenshots: the page renders the same as before the upgrade.
  - Run `--enable-logging=stderr --v=0 --dump-dom http://localhost:3000` and grep stderr for `Hydration|Error|Warning: `. Expected: none from the app.
  - Stop the server.
- [ ] **Step 6: Commit.** `git add -A && git commit -m "chore: remove layout cruft and dead code; single <main>"`
- [ ] **Step 7: Merge to dev.**
  - `git checkout dev && git merge --no-ff chore/foundation-upgrade -m "Merge chore/foundation-upgrade" && git push origin dev`
  - Then confirm the Vercel deployment for the new `dev` commit reaches `success`:
    `gh api repos/RahulpndtRp/portfolio-rp/deployments --jq '.[] | select(.sha=="<sha>")'` → `statuses_url` → `.[0].state`.

## Branch B: `fix/content-truth-hotfix`

### Task 3: Content-truth test

**Files:**
- Create: `tests/content.test.mjs`

**Interfaces:**
- Consumes `srcFiles()` from Task 2.

- [ ] **Step 1: Branch.** `git checkout dev && git checkout -b fix/content-truth-hotfix`
- [ ] **Step 2: Write the test.** It concatenates all `srcFiles()` contents into `corpus` and asserts:
```js
const BANNED = [/4\+ years/i, /15\+ Enterprise/i, /Top 1%/i, /Fortune 500/i, /200\+/, /\$\d/, /githubStars/,
  /portfoliorp\.vercel\.app/, /Senior AI\/ML Engineer/, /Promoted to/i, /Average Accuracy/i, /99\.2%/,
  /500\+ developers/i, /1000\+ queries/i, /2000\+ users/i, /1000\+ servers/i, /120\+/, /quantum/i,
  /Coming Soon/i, /\b9[46]%/, /\b88%/, /15\+ Multi-Agent/i, /Jetson/, /Run:AI/, /\+91/,
  /Computational Science Analyst/];
const REQUIRED = ['5+ years', 'AI/ML Computational Science Senior Analyst', 'Software Engineer - Data Scientist',
  'India GSI Open Hackathon 2025', 'Claude Certified Architect', 'https://www.rahulpandey.xyz',
  'Legacy Modernization'];
const REMOVED_COMPONENTS = ['AIChatbot', 'blogPosts', 'SkillRadarVisualization', 'JourneyVisualization',
  'TechStackVisualization'];
```
  - One `test()` per banned pattern. On failure it prints the file and line of each match.
  - One `test()` per required string (`corpus.includes`).
  - One `test()` asserting no `REMOVED_COMPONENTS` name appears in `src/`.
  - One test asserting no `src/components/**` file references `.level` (self-rated skill levels).
- [ ] **Step 3: Run.** `npm test`
  Expected: FAIL, with many banned matches listed and the required strings missing.
- [ ] **Step 4: Commit.** `git add tests/content.test.mjs && git commit -m "test: content must match resume"`

### Task 4: Make every fact match the resume

**Files:**
- Modify:
  - `src/data/experience.ts`, `src/data/professional.ts`, `src/data/projects.ts`, `src/data/skills.ts`
  - `src/lib/constants.ts`, `src/app/layout.tsx`
  - `src/components/sections/{Hero,About,Projects,Contact,Resume}.tsx`, `src/components/common/{Header,Footer}.tsx`
- Delete:
  - `src/data/blog.ts`, `src/config/techstack.ts`
  - `src/components/sections/{Blog,SkillRadarVisualization,JourneyVisualization,TechStackVisualization}.tsx`
  - `src/components/ui/AIChatbot.tsx`
- Test: `tests/content.test.mjs` (Task 3), plus additions to `tests/built-html.test.mjs`

**Interfaces:**
- Consumes `readBuiltHome()` and `srcFiles()`.

- [ ] **Step 1: Add the failing built-HTML tests** to `tests/built-html.test.mjs`:
```js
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
test('no phone in JSON-LD', () => assert.ok(!html.includes('telephone')));
test('no missing asset refs', () => assert.ok(!/og-image\.png|icon\.svg|apple-touch-icon\.png|manifest\.json/.test(html)));
```
- [ ] **Step 2: Run.** `npm run build && npm test`
  Expected: FAIL on the content tests and the new HTML tests.
- [ ] **Step 3: Remove features.**
  - `page.tsx`: drop `<Blog/>` and `<AIChatbot/>`.
  - `About.tsx`: render only the "Professional Overview" content; remove the tab bar and the three visualizations.
  - Delete the files listed above, plus `techJourney`, `skillRadarData`, `performanceMetrics` and `currentFocus` from `professional.ts`, and the `TECH_JOURNEY`/`SKILL_RADAR_DATA` re-exports.
  - Remove the `blog` entry from `NAV_ITEMS` and the `#blog` footer link.
  - In `Resume.tsx`, remove skill-level displays (bars and percentages).
  - `Projects.tsx`: remove the "Start a Project" block. Derive the filter categories from the projects that exist, so no empty filter shows.
- [ ] **Step 4: Rewrite facts** from `resume-2026-12-09.txt`. Exact rules:
  - **Years:** every "4+" becomes "5+" (Hero, About, Footer, Resume, `professional.ts`, `experience.ts`, layout metadata and JSON-LD).
  - **`experience.ts`:**
    - Titles and dates as in the Global Constraints.
    - `description`/`achievements` copied from the resume bullets: Accenture covers the legacy modernization platform, DevOps, and Avatar; TO THE NEW covers PDF auto-fill, Video Ready, and Tata Play.
    - Delete the `teamSize`, `budget`, and `impact` fields and `careerMetrics`, plus the types and UI that render them.
    - `achievements` are exactly the 2 hackathon wins.
    - `certifications` are exactly the resume's 7 lines, with no issuer or date that isn't in the resume.
  - **`professional.ts` / `constants.ts`:**
    - Highlights limited to resume facts: 5+ years, the 2 hackathon wins, the 150+ insurance carriers on TO THE NEW PDF auto-fill, and 500K+ lines of VB6 analyzed (Accenture).
    - `CERTIFICATIONS` matches the resume, or is deleted if unused.
    - `SITE_CONFIG.url` = `https://www.rahulpandey.xyz`; the X/Twitter link is removed.
  - **Hero `keyHighlights`:**
    - `5+ Years Experience`
    - `NVIDIA AI NIM Hackathon Winner 2024`
    - `India GSI Open Hackathon Winner 2025`
    - `Claude Certified Architect`
    - Rotating `specialties` keeps only phrases matching the resume headline ("Generative AI", "Agentic AI", "RAG Systems", "LLMs & MLOps").
  - **About stat tiles:** only resume numbers (150+ insurance carriers, 500K+ VB6 lines, 50K+ workflow mappings, ~70% less manual dependency analysis).
  - **`projects.ts`:**
    - Add "Agentic AI Platform for Legacy Modernization" (Accenture, from the resume).
    - Keep DevOps Self-Healing (resume bullets; say "human-in-the-loop approval", never "without human intervention"), Avatar-Based Conversational Advisor (keep "on an internal evaluation set"), and Insurance PDF Automation (DistilBERT 98%, 150+ carriers at 95%, SageMaker; no OCR, 99.2%, or volume and $ claims).
    - Keep MEM-RP, AskGenie and AI Learning Assistant as open-source entries with GitHub links and no usage or metric claims.
    - Delete Real-Time AI Streaming Interface, Vector DB Optimization, and AI Video Summarization (Hackathon Project).
    - `portfolioStats` keeps only counts derived from the array.
  - **`skills.ts`:** keep only skills named in the resume's Technical Skills, and add those missing from it (Anthropic Claude, Google ADK, LLMOps, LLM Evaluation, Jenkins, SonarQube, Postgres, GraphDB, NemoClaw, MetaHuman, PydanticAI, CrewAI, AutoGen, Milvus, Qdrant, Pinecone). Remove numeric levels if nothing renders them.
  - **`layout.tsx`:**
    - `metadataBase`, `alternates.canonical`, `openGraph.url` and JSON-LD `url` are all `https://www.rahulpandey.xyz`.
    - Title is "Rahul Pandey | Data Scientist — Generative & Agentic AI".
    - Description is from the resume summary.
    - JSON-LD drops `telephone`, the Twitter link, "150+ clients" and "4+"; `jobTitle` is "Data Scientist"; `worksFor` is Accenture; `award` lists the 2 hackathons.
    - Remove references to `og-image.png`, `icon.svg`, `apple-touch-icon.png` and `manifest.json` (Phase 2 generates real ones). `favicon.ico` stays.
  - **`Resume.tsx`:** add a "Download Resume" link (`href="/resume.pdf" download="Rahul_Pandey_Resume.pdf"`) in the section header, using the existing `Download` import. Remove the 6 invented metric tiles and the "120+ technologies" and "Gen AI 23" counts.
  - **`Contact.tsx` / `Footer.tsx`:** mailto links lose `target="_blank"`; the footer stats row is removed.
- [ ] **Step 5: Run.** `npm run build && npm test && npm run lint && npm run typecheck`
  Expected: all PASS.
- [ ] **Step 6: Variant sweep (Review Focus 5).**
  `grep -rniE "four years|fortune|top 1|clients|\\\$|million|stars|promot|average" src`
  Expected: every remaining hit is resume-backed. Fix any that aren't.
- [ ] **Step 7: Commit.** `git add -A && git commit -m "fix: align all site content with current resume; remove blog, chatbot, self-rated charts"`

### Task 5: Browser verification and merge to dev

- [ ] **Step 1: Screenshots.** Using `npm run start` and headless Chrome as in Task 2 Step 5, take screenshots at 1440×900 and 390×844, plus full-page captures (`--window-size=1440,6000`).
  - View them: no empty gaps where sections were removed, About shows without tabs, no broken layout.
  - The console grep shows no hydration errors.
- [ ] **Step 2: Merge.** `git checkout dev && git merge --no-ff fix/content-truth-hotfix -m "Merge fix/content-truth-hotfix" && git push origin dev`
  Then confirm the Vercel `dev` deployment state is `success` (as in Task 2 Step 7). Record the Preview URL.

### Task 6: Early release to main

- [ ] **Step 1: Release.** `git checkout main && git pull --ff-only && git merge --ff-only dev && git push origin main`
  - If fast-forward fails, stop and report; do not force.
- [ ] **Step 2: Production deploy succeeded.** Both Production deployments (`Production – portfolio-rp`, `Production – portfoliorp`) for the new `main` sha reach `success`.
- [ ] **Step 3: Live checks** on `https://www.rahulpandey.xyz`:
  - `curl` shows the canonical is `https://www.rahulpandey.xyz`;
  - the body contains "5+ years" and "India GSI Open Hackathon 2025";
  - it does not contain "Top 1%", "Fortune 500", "4+ years" or "telephone";
  - `/resume.pdf` returns 200 at 69,326 bytes.
- [ ] **Step 4: Sync.** `git checkout dev` (dev and main are now equal).
