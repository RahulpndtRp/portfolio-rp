# Phase 2: Recruiter-First Redesign — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current single-page site with the recruiter-first design of the spec: sticky header with Download Resume, hero, experience timeline, selected work with case-study pages, skills, achievements, contact, footer. Everything reads from one typed content module.

**Architecture:**
- **Content.** `src/content/profile.ts` is the single typed source of facts. `src/content/selectors.ts` derives views from it.
- **Components.** Server Components by default. Client components only for leaves: mobile nav, active-section highlight, bullet expander, copy-email button, contact form.
- **Incremental replacement.** Each task builds one new section and swaps it into `src/app/page.tsx` in place of the old section it replaces, so the page always builds.
- **Branches.** Each task is its own branch off `dev`, merged `--no-ff` into `dev` by the controller after review.
- **Release.** `dev` goes to `main` only after the owner approves the finished `dev` preview.

**Tech Stack:**
- Next.js 16.5.1 (App Router), React 19, TypeScript strict, Tailwind 3.4, `next/font` Inter.
- lucide-react 0.511 for generic icons; inline SVG for brand icons.
- `next/og` for generated images, `@vercel/analytics`.
- Tests: vitest (unit), `node:test` (built-HTML checks), Playwright with the locally installed Chrome (`channel: 'chrome'`) plus `@axe-core/playwright` (e2e and accessibility).

**Spec:** `docs/superpowers/specs/2026-12-09-portfolio-revamp-design.md`. Owner approved the spec's visual direction, as is, on 2026-12-09. Facts come from `docs/superpowers/specs/resume-2026-12-09.txt`. The current `src/data/*` files are already resume-verified (Phase 1) and may be used as transcription input.

## Global Constraints

- **Facts:**
  - Every fact traces to `resume-2026-12-09.txt`. Numbers and qualifiers are copied exactly. No metric, count, dollar figure, star count, self-rated %, "Top 1%", "Fortune 500", or consulting/freelance framing.
  - Titles: Accenture "AI/ML Computational Science Senior Analyst", May 2024 – Present. TO THE NEW "Software Engineer - Data Scientist", September 2021 – April 2024.
  - Headline "Data Scientist". Display title "Data Scientist — Generative & Agentic AI". Experience "5+ years".
  - Achievements: exactly 2 hackathon wins (NVIDIA AI NIM Hackathon at NVIDIA AI Summit 2024; India GSI Open Hackathon 2025). Certifications: exactly the resume's 6, verbatim.
  - No phone number anywhere in `src/`. Site URL `https://www.rahulpandey.xyz`. Resume at `/resume.pdf`, downloaded as `Rahul_Pandey_Resume.pdf`.
- **Case studies** (slug → resume project):
  - `legacy-modernization-agentic-platform` → Agentic AI Platform for Legacy Modernization & Workflow Intelligence (Accenture)
  - `devops-self-healing-ai` → DevOps Self-Healing AI System (Accenture)
  - `avatar-conversational-advisor` → Avatar-Based Conversational Advisor (Accenture)
  - `insurance-pdf-autofill` → Automatic Filling of Applications and SmartOffice (TO THE NEW)
  - The period shown is always the parent role's dates.
- **Section ids and nav order** (final): `experience` "Experience", `work` "Work", `skills` "Skills", `achievements` "Achievements", `contact` "Contact".
- **Design tokens** (Tailwind `theme.extend.colors`; replace the `ai.*` palette at the end of Task 9):

  | Token | Value |
  |---|---|
  | `bg` | `#0B0D12` |
  | `surface` | `#12151C` |
  | `surface-2` | `#181C25` |
  | `line` | `#232836` |
  | `fg` | `#E8EAF0` |
  | `muted` | `#9AA3B2` |
  | `accent` | `#22D3EE` |
  | `accent-strong` | `#67E8F9` (hover) |
  | `accent-ink` | `#0B0D12` (text on accent) |
- **Type scale:**
  - Hero name: `text-5xl md:text-6xl font-semibold tracking-tight`.
  - Section title: `text-3xl font-semibold`.
  - Body: `text-base md:text-lg`, line length `max-w-[70ch]`.
  - Metrics use `tabular-nums`.
- **Layout and motion:**
  - Container `max-w-[1120px] mx-auto px-6`. Sections `py-20 md:py-28`, `scroll-mt-20`.
  - No gradient text, glassmorphism, glow shadows, emojis, pulsing dots, particles, or hover-scale.
  - **No JS animation in new components.** Only CSS color/border transitions on interactive elements, disabled under `motion-reduce:`. framer-motion is uninstalled in Task 9.
- **Accessibility:**
  - Exactly one `<main id="main-content">` and one `<h1>` per page.
  - Every interactive element is keyboard-reachable with a visible focus ring: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`.
  - Icon-only controls have an `aria-label`. Expanders are `<button aria-expanded aria-controls>`.
  - Nothing important is behind hover. No horizontal overflow from 360px to 1920px.
- **Dependencies:** keep `lucide-react` 0.511.x. Brand icons come from `src/components/icons.tsx` (`GitHubIcon`, `LinkedInIcon`, inline SVG, `aria-hidden`).
- **Contact form:**
  - Endpoint `https://formspree.io/f/xrbkgagq`, `Accept: application/json`, honeypot field `_gotcha`.
  - On failure, show a visible error plus a `mailto:` fallback with the message prefilled.
  - `mailto:` links never use `target="_blank"`.
- **Every task, before review:**
  - Run `npm run build && npm test && npm run lint && npm run typecheck`, all green, lint at 0 errors.
  - Visual check with `node --experimental-websocket /private/tmp/claude-501/s/043911032039/scratchpad/cdp/shot.mjs <url> <w> <h> <out.png> [full]` against `npx next start -p 3200`, at 1440×900 and 390×844. View the PNGs; the console log line must read `logs: none`.
  - Plain headless `--screenshot` does not run animations on this Mac; use the CDP script.
- Commits end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Implementers never push or merge.

## Review Focus

1. **No JavaScript, or slow JavaScript:** the hero and every section must be readable in server HTML. Pinned by the `no hidden content in server HTML` test (Task 9).
2. **Keyboard-only visitor:**
   - The mobile menu opens and closes with Enter and Escape, and focus returns to the toggle.
   - Experience expanders toggle with Enter and Space.
   - Pinned by e2e `keyboard: mobile menu` and `keyboard: expander` (Task 9).
3. **Formspree rejects or the network fails:**
   - Covers a 422 spam flag, a 5xx, and a fetch rejection. The visitor sees an error and a working mailto fallback, the button re-enables, and the typed message is kept.
   - Pinned by unit tests `submitContact: non-ok` and `submitContact: network error` (Task 7), plus e2e `contact: failure state` (Task 9).
4. **Long chip labels on a 360px phone** (e.g. "Parameter-Efficient Fine-Tuning (PEFT)"): no horizontal scroll. Pinned by e2e `no horizontal overflow at 360` (Task 9).
5. **Unknown case-study slug** (`/work/foo`): returns the 404 page, not a crash. Pinned by `dynamicParams = false` plus e2e `unknown work slug is 404` (Task 9).

---

### Task 1: Content model (branch `feat/content-model`)

**Files:**
- Create: `vitest.config.ts`, `src/content/types.ts`, `src/content/profile.ts`, `src/content/selectors.ts`, `src/content/profile.test.ts`
- Modify: `package.json` (devDependency `vitest`, scripts)

**Interfaces:**
- Produces, in `src/content/types.ts`:

```ts
export interface Metric { value: string; label: string }
export interface WorkProject { id: string; name: string; summary: string; overview: string;
  bullets: string[]; tech: string[]; metrics: Metric[]; outcomes: string[]; caseStudySlug?: string }
export interface Role { id: string; company: string; title: string; start: string; end: string; projects: WorkProject[] }
export interface SkillGroup { label: string; items: string[] }
export interface Award { title: string; event: string; year: string }
export interface Education { degree: string; institution: string; start: string; end: string }
export interface OpenSourceRepo { name: string; description: string; href: string; tech: string[] }
export interface Profile { name: string; headline: string; title: string; tagline: string; summary: string;
  yearsOfExperience: string; location: string; email: string; siteUrl: string; resumeUrl: string;
  resumeFileName: string; links: { linkedin: string; github: string };
  roles: Role[]; skills: SkillGroup[]; awards: Award[]; certifications: string[];
  education: Education; openSource: OpenSourceRepo[] }
```

- Produces `profile: Profile` from `src/content/profile.ts`.
- Produces, in `src/content/selectors.ts`:
  - `type CaseStudy = { project: WorkProject; role: Role }`
  - `currentRole(): Role`
  - `roleDates(role: Role): string`, which returns `` `${start} – ${end}` `` with an en dash
  - `caseStudies(): CaseStudy[]`, in the Global Constraints slug order
  - `getCaseStudy(slug: string): CaseStudy | undefined`
  - `adjacentCaseStudies(slug: string): { prev?: CaseStudy; next?: CaseStudy }`

- [ ] **Step 1: Branch.** `git checkout dev && git checkout -b feat/content-model`
- [ ] **Step 2: Install and configure.**
  - `npm i -D vitest@^3`.
  - `vitest.config.ts`: node environment, `@` → `src` alias, `include: ['src/**/*.test.ts']`.
  - Scripts: `"test:unit": "vitest run"`, `"test:html": "node --test tests/*.test.mjs"`, `"test": "npm run test:unit && npm run test:html"`.
- [ ] **Step 3: Write the failing tests** in `src/content/profile.test.ts`. Read the resume text with `fs.readFileSync('docs/superpowers/specs/resume-2026-12-09.txt','utf8')`.
  - `roles are exact`: titles, companies, start/end match the Global Constraints.
  - `years is 5+`: `profile.yearsOfExperience === '5+'`.
  - `case study slugs`: `caseStudies().map(c => c.project.caseStudySlug)` deep-equals the 4 slugs in order.
  - `every metric value is on the resume`: for each metric across all projects, `resume.includes(m.value)`.
  - `every number in copy is on the resume`: collect every token matching `/\d[\d,.]*\s?(?:%|\+|K\+|x)?/g` from `summary`, `overview`, `bullets`, `metrics`, `outcomes` and `awards`, and assert `resume.includes(token.trim())` for each. Ignore 4-digit years 2017–2026.
  - `awards and certifications`: `awards.length === 2`; `certifications` deep-equals the resume's 6 lines.
  - `no phone`: `JSON.stringify(profile)` does not match `/\+91|\d{10}/`.
  - `devops has outcomes not metrics`: `metrics.length === 0` and `outcomes.length >= 2`.
  - `selectors`:
    - `roleDates(currentRole()) === 'May 2024 – Present'`;
    - `getCaseStudy('nope') === undefined`;
    - `adjacentCaseStudies` for the first slug has no `prev`, and for the last slug has no `next`.
- [ ] **Step 4: Run.** `npm run test:unit`
  Expected: FAIL (modules missing).
- [ ] **Step 5: Implement the modules.**
  - **Profile fields:**
    - `tagline` = "Generative AI · Agentic AI · RAG · LLMs · MLOps".
    - `summary` = the resume's Professional Summary, first sentence plus the NVIDIA sentence.
    - `location` = "India".
    - `resumeFileName` = "Rahul_Pandey_Resume.pdf".
  - **Each work project:**
    - `overview` = the resume's Product Overview.
    - `summary` = one line of 140 characters or fewer that condenses the overview with no new facts.
    - `bullets` = resume bullets, strongest first.
    - `outcomes` holds the resume's qualitative results, used for DevOps.
  - **Other projects:** Video Ready Revamp and Tata Play OTT Support POD are TO THE NEW projects without case studies.
  - **Skills:** the resume's 11 groups, in its order and with its labels.
  - **Open source:** MEM-RP (`https://github.com/RahulpndtRp/mem-rp`), AskGenie (`https://github.com/RahulpndtRp/AskGenie`), AI Learning Assistant (`https://github.com/RahulpndtRp/ai-learning-assistant`). Descriptions are plain, with no metrics.
- [ ] **Step 6: Run.** `npm run build && npm test && npm run lint && npm run typecheck`
  Expected: all PASS.
- [ ] **Step 7: Commit.** `feat: typed single-source content model from resume`

### Task 2: Design system and site shell (branch `feat/design-system-shell`)

**Files:**
- Modify: `tailwind.config.ts` (add the tokens alongside `ai.*`), `src/app/globals.css` (base: `body bg-bg text-fg antialiased`, `::selection` accent), `src/app/layout.tsx` (new Header and Footer, skip link, single main), `src/app/page.tsx`
- Create:
  - `src/components/ui/{Button,Container,Section,Chip,Card}.tsx`
  - `src/components/icons.tsx`
  - `src/components/site/{nav.ts,Header.tsx,MobileNav.tsx,ActiveSectionNav.tsx,Footer.tsx}`
- Delete: `src/components/common/{Header,Footer,Layout}.tsx`, after moving their usages
- Test: `tests/built-html.test.mjs` (add)

**Interfaces:**
- `Button`:
  - Props: `{ href?: string; download?: string; variant?: 'primary' | 'secondary' | 'ghost'; size?: 'md' | 'lg'; children; className?; ...rest }`.
  - Renders `<a>` when `href` is given, otherwise `<button>`.
  - Primary is `bg-accent text-accent-ink hover:bg-accent-strong`. Secondary is `border border-line text-fg hover:border-accent`.
- `Container` (`{ children, className? }`).
- `Section` (`{ id: SectionId; title: string; intro?: string; children }`) renders `<section id aria-labelledby>` with an `<h2>`.
- `Chip` (`{ children }`, `text-sm border border-line rounded-full px-3 py-1 text-muted`).
- `Card` (`{ href?: string; children }`): a link card has hover `border-accent`; otherwise there is no hover state.
- `nav.ts`:
  - `export type SectionId = 'experience' | 'work' | 'skills' | 'achievements' | 'contact'`
  - `export const NAV_ITEMS: { id: SectionId; label: string }[]`. Each later task inserts its own item at its Global-Constraints position. This task adds only `contact`, because the old Contact section has `id="contact"`.
- `ActiveSectionNav` (client): an IntersectionObserver over `NAV_ITEMS` ids sets `aria-current="true"` on the active link. Replaces `useScrollSpy`, which is deleted.
- `MobileNav` (client): toggle `aria-expanded`, Escape closes, focus returns to the toggle, panel links close the menu.

- [ ] **Step 1: Branch.** From `dev`: `feat/design-system-shell`.
- [ ] **Step 2: Failing tests.** Append to `tests/built-html.test.mjs`:
  - `header has download resume`: the HTML has an `<a` with `href="/resume.pdf"` and `download="Rahul_Pandey_Resume.pdf"` inside `<header`.
  - `skip link first`: the first `<a` in `<body` has `href="#main-content"`.
  - `footer has no stats`: the `<footer` slice does not contain `5+` or `%`.
  - `nav targets exist`: every `NAV_ITEMS` id appears as `id="<id>"`. Parse `src/components/site/nav.ts` with a regex `/id: '(\w+)'/g`.
- [ ] **Step 3: Run.** `npm run build && npm run test:html`
  Expected: FAIL.
- [ ] **Step 4: Implement.**
  - **Header:** sticky `top-0 z-40`, `bg-bg/80 backdrop-blur border-b border-line`, height 64px.
    - Left: name, linking to `/#top`.
    - Center: `NAV_ITEMS` as `/#id` links (≥ md).
    - Right: primary `Button` "Download Resume" (`href=profile.resumeUrl`, `download=profile.resumeFileName`, lucide `Download` icon). It stays visible on mobile next to the menu toggle.
  - **Footer:** one row with `© {year} {profile.name}`, LinkedIn/GitHub/email icon links (`aria-label`), and a "Resume" link.
  - Old sections stay in `page.tsx` between the new header and footer, unchanged.
- [ ] **Step 5: Verify.** Run the four commands and the visual check. The new header and footer render; the old sections are still present.
- [ ] **Step 6: Commit.** `feat: design tokens, UI primitives, new header/footer shell`

### Task 3: Hero (branch `feat/hero`)

**Files:**
- Create: `src/components/home/Hero.tsx` (Server Component)
- Modify: `src/app/page.tsx` (replace the old `Hero`)
- Delete: `src/components/sections/Hero.tsx`
- Test: `tests/built-html.test.mjs`

**Interfaces:**
- Consumes `profile` and `currentRole()` from Task 1, and `Button`, `Container`, `GitHubIcon`, `LinkedInIcon` from Task 2.

- [ ] **Step 1: Branch** `feat/hero`. Add the failing tests:
  - `hero h1`: exactly one `<h1`, containing `Rahul Pandey`.
  - `hero facts`: the HTML contains `Data Scientist — Generative &amp; Agentic AI`, `AI/ML Computational Science Senior Analyst`, `Accenture`, `5+ years`, `NVIDIA AI NIM Hackathon`, `India GSI Open Hackathon`.
  - `hero ctas`: within the `id="top"` slice, `href="/resume.pdf"` and `href="#contact"` are both present.
  - `hero visible without JS`: the `id="top"` slice contains no `opacity:0`.
- [ ] **Step 2: Run.** The tests FAIL.
- [ ] **Step 3: Implement** the layout from spec §5.2, item 2:
  - `<section id="top">`, a 12-column grid on md+: text in columns 1–7, photo in columns 9–12. The photo sits above the text on mobile.
  - `next/image` for `/images/rahul-photo.jpg`: `priority`, `width={816} height={960}`, `sizes="(min-width: 768px) 360px, 70vw"`, `rounded-2xl border border-line`, alt "Portrait of Rahul Pandey".
  - Three proof points as plain `<li>` items with a small accent marker: `5+ years`, `NVIDIA AI NIM Hackathon Winner 2024`, `India GSI Open Hackathon Winner 2025`.
  - CTAs: Download Resume (primary, lg) and Contact me (secondary, `href="#contact"`).
  - Icon links: LinkedIn, GitHub, email.
- [ ] **Step 4: Verify** (four commands and the visual check), then **Step 5: Commit** `feat: recruiter-first hero`.

### Task 4: Experience timeline (branch `feat/experience`)

**Files:**
- Create: `src/components/home/Experience.tsx` (server), `src/components/home/ExpandableBullets.tsx` (client)
- Modify: `src/app/page.tsx` (insert after Hero; remove the old `Resume` section), `src/components/site/nav.ts` (insert `experience` first)
- Delete: `src/components/sections/Resume.tsx`
- Test: `tests/built-html.test.mjs`

**Interfaces:**
- `ExpandableBullets({ bullets: string[]; visible?: number })`, default `visible` 3:
  - Renders the first `visible` bullets.
  - If there are more, shows a `<button aria-expanded aria-controls>` labelled "Show all {n}" / "Show fewer".
  - **All bullets are in the server HTML.** The hidden ones are inside an element with the `hidden` attribute, toggled client-side.

- [ ] **Step 1: Branch and failing tests:**
  - `experience roles`: the `id="experience"` slice contains both exact titles and both date ranges (`May 2024 – Present`, `September 2021 – April 2024`).
  - `experience projects`: it contains all five project names.
  - `education`: it contains `B.Tech` and `IMS Engineering College`.
  - `case study links`: it contains `href="/work/<slug>"` for all 4 slugs.
- [ ] **Step 2: Run.** The tests FAIL.
- [ ] **Step 3: Implement.**
  - A vertical timeline: a 1px `bg-line` rail with a dot per role, the role header (title, company, dates in `text-muted`), and per project:
    - the name (`h4`);
    - the `summary`;
    - `ExpandableBullets`;
    - tech `Chip`s, at most 8, then "+N";
    - "Read case study →" when it has a `caseStudySlug`.
  - Education is a final row: degree, institution, dates.
- [ ] **Step 4: Verify** and **Step 5: Commit** `feat: experience timeline with inline expanders`.

### Task 5: Selected Work and case-study pages (branch `feat/work-case-studies`)

**Files:**
- Create:
  - `src/components/home/SelectedWork.tsx`
  - `src/app/work/[slug]/page.tsx`
  - `src/components/work/CaseStudy.tsx`
- Modify: `src/app/page.tsx` (insert after Experience; remove the old `Projects`), `nav.ts` (insert `work` second)
- Delete:
  - `src/components/sections/Projects.tsx`
  - `src/components/ui/Modal.tsx` (if unused)
- Test: `tests/built-html.test.mjs` plus helper `readBuiltPage(route: string): string`, which reads `.next/server/app${route}.html`, added to `tests/helpers.mjs`

**Interfaces:**
- `page.tsx` for `/work/[slug]` exports:
  - `dynamicParams = false`;
  - `generateStaticParams()`, which returns the 4 slugs;
  - `generateMetadata({ params })`, with title `{project.name} — Rahul Pandey` and description `project.summary`;
  - a default page that awaits `params` (Next 16 async params) and calls `notFound()` if `getCaseStudy` returns undefined.

- [ ] **Step 1: Branch and failing tests:**
  - `work grid`: the `id="work"` slice contains 4 `href="/work/` links.
  - `open source row`: it contains the 3 GitHub URLs.
  - `case study pages`: for each slug, `readBuiltPage('/work/'+slug)` contains the project name in an `<h1`, the role dates, `href="/resume.pdf"`, and `href="/#contact"`.
  - `devops shows outcomes`: the devops page contains `Outcomes` and no `Results` heading.
- [ ] **Step 2: Run.** The tests FAIL.
- [ ] **Step 3: Implement** spec §5.2, item 4 and §5.3:
  - **Cards:** a 2×2 grid on md+.
    - Each card shows the name, `{company} · {roleDates}`, `summary`, up to 2 metrics (value in `text-2xl tabular-nums`, label `text-muted`) or up to 2 outcomes, and up to 5 chips.
    - The whole card is a link.
  - **Case study page**, in this order:
    - breadcrumb "← All work" to `/#work`;
    - `h1`, then company · title · dates;
    - Overview, What I built (all bullets);
    - Results (metrics) or Outcomes;
    - Stack chips;
    - prev/next links;
    - CTA band with Download Resume and Contact.
- [ ] **Step 4: Verify** (also take a screenshot of `/work/legacy-modernization-agentic-platform`) and **Step 5: Commit** `feat: selected work grid and case-study pages`.

### Task 6: Skills and Achievements (branch `feat/skills-achievements`)

**Files:**
- Create: `src/components/home/Skills.tsx`, `src/components/home/Achievements.tsx`
- Modify: `src/app/page.tsx` (insert after Work, in this order; remove the old `About`), `nav.ts` (insert `skills`, `achievements`)
- Delete: `src/components/sections/About.tsx`
- Test: `tests/built-html.test.mjs`

- [ ] **Step 1: Branch and failing tests:**
  - `skills groups`: the `id="skills"` slice contains all 11 group labels.
  - `achievements`: the `id="achievements"` slice contains both award titles and all 6 certification strings.
  - `no percentages in skills`: the skills slice contains no `%`.
- [ ] **Step 2: Run.** The tests FAIL.
- [ ] **Step 3: Implement.**
  - **Skills:** a definition-list layout, with the group label in a 3-column-wide `dt` and `Chip`s in the `dd`. Rows are separated by `border-line`.
  - **Achievements:** the 2 awards as `Card`s (lucide `Trophy` icon in accent, title, event · year), then certifications as a 2-column list with a lucide `BadgeCheck` icon.
- [ ] **Step 4: Verify** and **Step 5: Commit** `feat: skills and achievements sections`.

### Task 7: Contact (branch `feat/contact`)

**Files:**
- Create:
  - `src/lib/contact.ts` and `src/lib/contact.test.ts`
  - `src/components/home/Contact.tsx` (server)
  - `src/components/home/ContactForm.tsx` and `src/components/home/CopyEmailButton.tsx` (client)
- Modify: `src/app/page.tsx` (replace the old `Contact`), `nav.ts` (`contact` stays last)
- Delete:
  - `src/components/sections/Contact.tsx`
  - `src/hooks/useContactForm.ts`
  - `src/components/ui/{Input,Textarea}.tsx` (if unused)

**Interfaces:**
- In `src/lib/contact.ts`:
  - `export type ContactInput = { name: string; email: string; message: string; _gotcha?: string }`
  - `export function validateContact(input: ContactInput): Partial<Record<'name'|'email'|'message', string>>`
    - name is required and at most 100 characters;
    - email must match `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`;
    - message is required and 10–5000 characters.
  - `export async function submitContact(input: ContactInput, fetchImpl: typeof fetch = fetch): Promise<{ ok: true } | { ok: false; reason: 'rejected' | 'network' }>`
    - POSTs JSON to the endpoint with `Accept: application/json`.
    - `res.ok` gives `{ok:true}`; a non-ok response gives `rejected`; a thrown error gives `network`.
  - `export function mailtoFallback(input: ContactInput, to: string): string`, which builds `mailto:` with an encoded subject `Portfolio message from {name}` and the message as the body.

- [ ] **Step 0 (controller, before dispatch): Formspree check.**
  ```
  curl -s -X POST https://formspree.io/f/xrbkgagq -H 'Accept: application/json' -H 'Content-Type: application/json' -H 'Origin: <current dev preview URL>' -d '{"name":"Portfolio form test","email":"<owner email>","message":"Automated pre-build check of the portfolio contact form. Safe to ignore."}'
  ```
  - Expected: `{"ok":true}`, or a `next` URL with status 200.
  - Any error, captcha requirement, or domain restriction: stop and raise it with the owner.
- [ ] **Step 1: Branch and failing unit tests** (`src/lib/contact.test.ts`):
  - `validateContact: valid`: returns `{}`.
  - `validateContact: errors`: an empty name, `a@b`, and a 5-character message produce errors on all three keys.
  - `submitContact: ok`: a stub fetch returning `{ok:true}` gives `{ ok: true }`, and the stub received method POST, the Accept header, and a JSON body containing `_gotcha`.
  - `submitContact: non-ok`: a stub returning `{ ok:false, status:422 }` gives `{ ok:false, reason:'rejected' }`.
  - `submitContact: network error`: a stub that throws gives `{ ok:false, reason:'network' }`.
  - `mailtoFallback`: it starts with `mailto:pyrahulpndt@gmail.com?subject=` and contains an encoded body.
- [ ] **Step 2: Run.** `npm run test:unit`
  Expected: FAIL.
- [ ] **Step 3: Implement** `contact.ts`, then the UI (spec §5.2, item 7 and §6.5).
  - **Left column:** "Open to Data Scientist / AI/ML Engineer roles", email with `CopyEmailButton` (copies to the clipboard, shows "Copied" for 2s through an `aria-live="polite"` span), LinkedIn, GitHub, Download Resume.
  - **Right column:** the form with labelled inputs (`htmlFor`/`id`), the honeypot (`_gotcha`, visually hidden, `tabIndex={-1}`, `autoComplete="off"`), and field errors linked with `aria-describedby`.
    - Status messages go in an `aria-live="polite"` region.
    - On success: thank-you text, then the fields reset.
    - On failure: "Message not sent." plus a link "Email me instead" to `mailtoFallback(...)`. The fields are kept and the button re-enables.
  - Built-HTML test `contact section`: contains `id="contact"`, `name="_gotcha"`, and `mailto:pyrahulpndt@gmail.com`, and no `target="_blank"` on any mailto.
- [ ] **Step 4: Verify** and **Step 5: Commit** `feat: contact section with reliable form states`.

### Task 8: SEO and sharing (branch `feat/seo-sharing`)

**Files:**
- Create:
  - `src/app/opengraph-image.tsx`, `src/app/icon.tsx`, `src/app/apple-icon.tsx`
  - `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/manifest.ts`
  - `src/lib/jsonld.ts`
- Modify:
  - `src/app/layout.tsx`: metadata from `profile`, JSON-LD from `jsonld.ts`, `<Analytics />` from `@vercel/analytics/next`
  - `package.json`: add `@vercel/analytics`
- Delete: `src/app/favicon.ico` only if `icon.tsx` supersedes it; keep one favicon source

**Interfaces:**
- `personJsonLd(): Record<string, unknown>` returns:
  - `@type` Person, `name`, `jobTitle` "Data Scientist";
  - `worksFor` `{ @type: Organization, name: 'Accenture' }`;
  - `url` siteUrl, `sameAs` [linkedin, github];
  - `alumniOf` IMS Engineering College;
  - `award` (2 strings).
  - No telephone.

- [ ] **Step 1: Branch and failing tests:**
  - `og image meta`: the home HTML contains `property="og:image"` and `twitter:card` with `summary_large_image`.
  - `sitemap`: the built `sitemap.xml` (`.next/server/app/sitemap.xml.body`) contains 5 `<loc>` entries starting `https://www.rahulpandey.xyz`.
  - `robots`: it contains `Sitemap: https://www.rahulpandey.xyz/sitemap.xml`.
  - `jsonld`: the home JSON-LD parses and has `jobTitle` "Data Scientist" and no `telephone`.
  - `case study metadata`: each work page `<title>` contains the project name.
- [ ] **Step 2: Run.** The tests FAIL.
- [ ] **Step 3: Implement** spec §6.4.
  - **OG image:** 1200×630, `bg` background, name in 64px, title, "NVIDIA AI NIM Hackathon Winner 2024 · India GSI Open Hackathon Winner 2025", and "rahulpandey.xyz" in accent.
  - **Icons:** an "RP" monogram, accent on `bg`.
  - **Metadata:**
    - title `{ default: 'Rahul Pandey — Data Scientist, Generative & Agentic AI', template: '%s' }`;
    - description from `profile.summary`;
    - `metadataBase` from `process.env.NEXT_PUBLIC_SITE_URL ?? profile.siteUrl`.
- [ ] **Step 4: Verify.**
  - Open `/opengraph-image` with `next start` and view it.
  - Then **Step 5: Commit** `feat: generated OG image, icons, sitemap, robots, manifest, JSON-LD, analytics`.

### Task 9: Quality pass (branch `chore/quality-pass`)

**Files:**
- Create:
  - `playwright.config.ts` (`use: { channel: 'chrome' }`, `webServer: { command: 'npm run start -- -p 3300', port: 3300, reuseExistingServer: false }`)
  - `e2e/site.spec.ts`
  - `scripts/check-bundle.mjs`
- Modify:
  - `package.json`:
    - add devDependencies `@playwright/test` and `@axe-core/playwright`;
    - add scripts `"test:e2e": "playwright test"` and `"check:bundle": "node scripts/check-bundle.mjs"`;
    - remove `framer-motion` and `clsx`/`tailwind-merge` if unused.
  - `tailwind.config.ts`: remove the `ai.*` colors and the float/fadeIn keyframes.
  - `src/app/{loading,error,not-found}.tsx`: restyle with the tokens. `not-found` gets "Page not found" plus links Home and Resume.
  - `README.md`: rewrite to the real stack, scripts, content-editing guide (`src/content/profile.ts`), and deploy notes.
- Delete:
  - `src/data/*`, `src/lib/constants.ts`, `src/types/index.ts`
  - `src/components/ui/{Badge,Card}.tsx` (old ones, if superseded), `src/components/sections/`
  - any other file with no importer (confirm with grep)
  - Update `tests/content.test.mjs` if it referenced deleted paths; its banned and required lists stay as they are.

- [ ] **Step 1: Branch and failing tests.**
  - **Built HTML:** `no hidden content in server HTML`, i.e. the home HTML contains no `opacity:0`.
  - **`e2e/site.spec.ts`:**
    - `home renders`: there is an h1 with "Rahul Pandey".
    - `resume links`: every `a[href="/resume.pdf"]` has `download="Rahul_Pandey_Resume.pdf"`, and `request.get('/resume.pdf')` gives 200 with content-type `application/pdf`.
    - `nav anchors`: clicking each nav item at 1440 brings the matching section into the viewport.
    - `work pages`: each slug returns 200 and has an h1.
    - `unknown work slug is 404`: `/work/foo` returns status 404.
    - `keyboard: mobile menu`: at 390×844, Tab to the toggle and press Enter; the panel is visible. Escape hides it, and focus is back on the toggle.
    - `keyboard: expander`: Tab to the first "Show all" button and press Space; `aria-expanded` is "true" and the hidden bullets are visible.
    - `contact: failure state`: `page.route('https://formspree.io/**', r => r.fulfill({ status: 500 }))`, fill in the form and submit. "Message not sent." is visible, the mailto fallback link is visible, and the message field still holds its text.
    - `no horizontal overflow at 360`: at 360×740 on `/` and on each work page, `document.documentElement.scrollWidth <= 360`.
    - `axe`: `/` and one work page have no `serious` or `critical` violations.
  - **`scripts/check-bundle.mjs`:** sums the gzip size of every `/_next/static/**/*.js` file referenced by `.next/server/app/index.html`, and exits 1 if the total is over 122,880 bytes (120 kB).
- [ ] **Step 2: Run.** `npm run build && npm run test:html && npm run test:e2e && npm run check:bundle`
  Expected: the new checks FAIL where the old code remains.
- [ ] **Step 3: Implement** the deletions and restyles, fixing whatever the checks find.
- [ ] **Step 4: Verify.**
  - Run all the commands above plus `npm run lint && npm run typecheck`. All pass.
  - Run Lighthouse in desktop mode against `next start`:
    `npx lighthouse http://localhost:3300 --preset=desktop --chrome-flags="--headless=new" --only-categories=performance,accessibility,best-practices,seo --output=json --output-path=<scratchpad>/lh.json`
    Required: performance ≥ 95, accessibility = 100, best-practices ≥ 95, seo = 100. Fix anything below.
- [ ] **Step 5: Commit** `chore: quality pass — e2e, a11y, bundle budget, cleanup, README`.

### Task 10: Owner review handoff (controller)

- [ ] **Step 1:** Confirm the final `dev` Vercel Preview deploy succeeded, and record its URL.
- [ ] **Step 2:** Take full-page CDP screenshots of the `dev` preview at 1440 and 390, plus one case study.
- [ ] **Step 3:** Stop and give the owner the Preview URL and screenshots. `dev` goes to `main` only after the owner's approval: `git checkout main && git merge --ff-only dev && git push origin main`. Then verify both Production deploys succeed and the live site shows the new design.
