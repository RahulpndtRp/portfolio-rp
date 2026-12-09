# Portfolio Revamp — Design

Date: 2026-12-09 · Branch: `dev` · Site: https://www.rahulpandey.xyz · Status: approved by owner 2026-12-09

## 1. Intent

The site exists to get Rahul hired. Its readers are recruiters, hiring managers, and anyone reviewing him as a candidate. Each visit should end in one of two actions:

1. **Download the resume** (`/resume.pdf`)
2. **Contact him** (email, LinkedIn, or the contact form)

Most readers are on a desktop and give the site 30–90 seconds, so it must be scannable on a laptop screen. Phones are secondary but must work properly.

The owner wants "next level professionalism" and a site that is easy to navigate and understand. Today it is neither:

- Facts contradict the resume and each other.
- Experience is buried last, behind tabs.
- Noise (rotating text, emojis, a keyword chatbot, skill charts, "Coming Soon" posts) crowds out substance.

## 2. Goals, non-goals, anti-goals

**Goals**
- Within the first screen on a 1440×900 desktop, a reader knows:
  - who he is: Data Scientist, Generative & Agentic AI;
  - where he works now: Accenture;
  - how experienced he is: 5+ years;
  - his two strongest proof points: NVIDIA AI NIM Hackathon 2024 winner and India GSI Open Hackathon 2025 winner;
  - how to download the resume or contact him.
- A "Download Resume" action is visible on every screen of the page (sticky header), and also appears in the hero, Experience, and Contact.
- Every fact on the site traces to the resume (`public/resume.pdf`, whose text is in Appendix A).
- Experience and selected work can be understood without opening tabs or modals.
- The contact form either delivers or tells the visitor it failed and offers a direct email link. Messages are never silently lost.
- The site is accessible (WCAG 2.1 AA in practice), fast, correctly indexed under rahulpandey.xyz, and shows a proper preview card when shared on LinkedIn or WhatsApp.

**Non-goals (this phase)**
- Blog. Remove it until real posts exist.
- AI chatbot. Remove it. A real "ask about me" assistant grounded in the resume is Phase 2 (see §9).
- CMS, i18n, theming toggle, Tailwind v4 migration.

**Anti-goals**
- **No claim that isn't on the resume.** This covers metrics, client counts, dollar figures, star counts, "Top 1%", "Fortune 500", self-rated skill percentages, and invented promotions. One inflated number found by a hiring manager costs more than any number earns.
- **No hidden content.** Nothing important may sit behind hover, tabs, a modal, or an animation that keeps content invisible until JavaScript runs.
- **No freelancer framing.** Drop "Start a Project" and "I build custom AI solutions for enterprises." This is a candidate profile, not an agency site.
- No phone number published on the web page or in structured data (see §6.6).

## 3. Constraints

- **Hosting.** Hosted on Vercel through its GitHub integration.
  - Pushes to `main` deploy Production on two Vercel projects (`portfolio-rp`, `portfoliorp`).
  - Pushes to other branches get Preview URLs.
  - `rahulpandey.xyz` sits behind Cloudflare and 307-redirects to `www.rahulpandey.xyz`.
- **Workflow.**
  - Each feature goes on its own branch cut from `dev`, gets verified (build, lint, types, tests), then is merged into `dev` with `--no-ff` and pushed.
  - `dev` reaches `main` only when the owner approves after reviewing the `dev` preview.
  - No direct work on `main`, except owner-approved hotfixes.
- **Node.** Next 16 requires Node ≥ 20.9. Pin `"engines": { "node": "22.x" }` in `package.json`, which Vercel honours, so no dashboard change is needed. Verify the first Next 16 deploy succeeds.
- **Existing assets.** The resume PDF is already current (2026-12-09). The profile photo was already cleaned of EXIF and resized to 816×960 (commit `ce41481`).
- The repo is public, so no secrets go in it.

## 4. Approaches considered

| | Approach | Trade-off |
|---|---|---|
| A | **Fix in place.** Correct facts, fix bugs, upgrade, keep the current structure and look. | Fastest. But the noisy layout, tabs, and visual style that make it feel unprofessional stay. Doesn't meet "next level". |
| **B** | **Recruiter-first rebuild on a clean foundation.** Upgrade the stack, use a single resume-derived content source, and build a new page structure and visual system section by section, in small branches merged to `dev`. | More work than A, but every piece is small and previewable, and each one leaves the site better. |
| C | B plus a real AI assistant and a blog. | Strong signal for an AI engineer, but adds running cost (LLM API), abuse surface, and content upkeep. Better once B has landed. |

**Chosen: B** (owner approved, 2026-12-09). C's assistant is listed as Phase 2.

## 5. Information architecture

### 5.1 Routes
| Route | Purpose |
|---|---|
| `/` | Single scannable page: the whole story |
| `/work/[slug]` | One case-study page per selected project (statically generated) |
| `/resume.pdf` | The resume (existing file) |
| `/opengraph-image`, `/icon`, `/apple-icon`, `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | Generated by Next file conventions |
| `not-found` | Plain 404 with a link home and a resume link |

### 5.2 Home page order
1. **Header (sticky)**
   - Left: name, linking to the top.
   - Nav: Experience · Work · Skills · Achievements · Contact.
   - Right: **Download Resume** (primary button).
   - Mobile: the name plus the Download Resume button stay visible; the nav goes behind a menu button.
2. **Hero**
   - Name, title "Data Scientist — Generative & Agentic AI", and a one-line summary from the resume's Professional Summary.
   - Current role: AI/ML Computational Science Senior Analyst, Accenture.
   - Three proof points: 5+ years · NVIDIA AI NIM Hackathon Winner 2024 · India GSI Open Hackathon Winner 2025.
   - CTAs: **Download Resume** (primary) and **Contact me** (secondary).
   - Secondary icon links: LinkedIn, GitHub, email.
   - Photo on the right on desktop, above the text on mobile.
3. **Experience** (`#experience`)
   - A vertical timeline, always expanded. Accenture (May 2024 – Present), then TO THE NEW (Sep 2021 – Apr 2024).
   - Each role lists its projects. Each project shows:
     - its name;
     - a one-sentence overview;
     - 3–4 strongest bullets, with the rest behind a "Show all N" button that expands inline (no modal);
     - tech chips;
     - a "Read case study →" link where a case study exists.
   - Education goes at the end of this section: B.Tech CSE, IMS Engineering College, 2017–2021.
4. **Selected Work** (`#work`)
   - 4 case-study cards in a 2×2 grid on desktop, 1 column on mobile.
   - Each card: title, context (company · the role's date range, since the resume does not date individual projects), problem in one line, up to 2 resume metrics, tech chips. Where the resume has no numbers (DevOps Self-Healing), use its qualitative outcomes instead (e.g. "faster incident triage, less manual remediation, human approval for risky changes") *(builder's call)*. The whole card links to `/work/[slug]`.
   - Below the grid, an "Open source" row of small links to public repos (no invented stats).
5. **Skills** (`#skills`). The resume's skill groups as labelled rows of chips. No percentages, no charts, no search.
6. **Achievements & Certifications** (`#achievements`). Two hackathon wins as highlighted cards, then the certifications as a simple list.
7. **Contact** (`#contact`)
   - Two columns on desktop. Left: a direct line ("Open to Data Scientist / AI Engineer roles"), email (copy button and mailto), LinkedIn, GitHub, Download Resume. Right: a short form (name, email, message).
8. **Footer**. One line: © year, name, LinkedIn/GitHub/email icons, "Resume" link. No stats.

Desktop wireframe of the first screen:

```
┌──────────────────────────────────────────────────────────────────────┐
│ Rahul Pandey     Experience  Work  Skills  Achievements  Contact  [⬇ Download Resume] │
├──────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  Rahul Pandey                                         ┌──────────┐   │
│  Data Scientist — Generative & Agentic AI             │          │   │
│  AI/ML Computational Science Senior Analyst · Accenture│  photo   │   │
│                                                       │          │   │
│  5+ years building Generative AI, Agentic AI and RAG  └──────────┘   │
│  systems in production…                                              │
│                                                                      │
│  ▸ 5+ years   ▸ NVIDIA AI NIM Hackathon '24   ▸ India GSI Hackathon '25 │
│                                                                      │
│  [⬇ Download Resume]  [Contact me]      in  gh  ✉                    │
└──────────────────────────────────────────────────────────────────────┘
```

### 5.3 Case studies (`/work/[slug]`)
The four studies:
- `legacy-modernization-agentic-platform`: Accenture.
- `devops-self-healing-ai`: Accenture.
- `avatar-conversational-advisor`: Accenture (NVIDIA stack).
- `insurance-pdf-autofill`: TO THE NEW.

Page structure:
- Title, company · period · role.
- Overview: the product overview from the resume.
- What I built: the resume bullets.
- Results: only the resume's metrics, with their qualifiers intact (e.g. "on an internal evaluation set"). If the resume gives none, the section is titled "Outcomes" and lists the resume's qualitative outcomes.
- Period: the employing role's date range (e.g. "Accenture · May 2024 – Present"). Never an invented project-level year. In `profile.ts`, project periods are not a field; they are derived from the parent role.
- Stack.
- Prev/next study, and a closing CTA (Download Resume / Contact).

No invented architecture details. A simple architecture diagram is optional and only if it adds nothing the resume doesn't support. The builder may omit it.

## 6. Decisions on the "how"

### 6.1 Stack
- **Next.js 16.5.x + React 19**, App Router. This clears the 39 advisories on 14.2.5; the codebase uses none of the APIs that changed.
- **TypeScript strict** (already set).
- **Tailwind CSS 3.4** (keep; v4 is a non-goal).
- **ESLint 9 flat config** (`eslint.config.mjs`). The `lint` script becomes `eslint .`; remove `eslint.ignoreDuringBuilds`.
- **lucide-react** for icons (upgrade to latest).
- **framer-motion** stays only if it is still used after the rebuild (`LazyMotion` plus `MotionConfig reducedMotion="user"`). If the remaining motion is CSS-only, remove it.
- **Server Components by default.** `'use client'` only for leaves: mobile nav, expanders, copy-email button, contact form, active-section highlighting.

### 6.2 Content: single source of truth
- `src/content/profile.ts` is the only place facts live. It is typed with interfaces in `src/content/types.ts`. It covers:
  - identity, title, summary, links;
  - roles → projects (overview, bullets, tech, optional case-study slug);
  - skills groups, achievements, certifications, education, open-source repos.
- Everything else reads from it: page sections, `/work/[slug]`, metadata, JSON-LD, OG image, README facts.
- The content is transcribed from Appendix A. Wording may be tightened for the web, but numbers and qualifiers are copied exactly.
- **Delete:**
  - `src/data/*`, `src/config/techstack.ts`, and the dead parts of `src/lib/constants.ts`;
  - all sections not in §5;
  - `AIChatbot`, `Blog`, the three `*Visualization` components, `test-page.tsx`, `useInView`, `src/types/experience.ts`, `src/types/project.ts`, `public/next.svg`, `public/vercel.svg`.

### 6.3 Visual direction (builder proposes, owner reacts on the dev preview)
- **Mood:** calm, editorial, senior. Think a well-designed engineering résumé site, not a "cyber AI" landing page.
- **Theme:** keep a dark theme (continuity with the current site), but restrained.
  - Background: near-black neutral (e.g. `#0B0D12`). Surfaces one step lighter. Hairline borders.
  - Text: off-white for primary, mid-grey for secondary. Both meet AA on the background.
  - **One accent colour**, derived from the current cyan, for links, the primary button, and focus rings. The primary button uses **dark text on the accent**, fixing today's 1.8:1 white-on-cyan contrast.
  - No gradient text, glassmorphism, glow shadows, emojis, pulsing dots, or floating particles.
- **Type:**
  - Inter via `next/font` (already in use). Clear scale: hero name around 56px, section titles around 32px, body 16–18px. Line length capped at about 70ch.
  - Tabular numbers for metrics.
- **Layout:** max content width around 1120px, generous vertical rhythm, a 12-column grid on desktop.
- **Motion:** at most a subtle fade/slide-in on section entry. Never on above-the-fold content: the hero must render visible in server HTML. All motion is disabled under `prefers-reduced-motion`.
- **Cards:** no default hover-scale. Only cards that are links get a hover state (border or accent change).

The owner reviews the look on the `dev` preview after the layout-shell and hero branches land. Visual changes after that are expected and cheap.

### 6.3a v2 visual and information design (supersedes §6.3 and the §5.2 order; owner feedback 2026-12-09)
After seeing the first redesign, the owner wrote that "previous one was better representation", that the information should be easier to understand rather than "just replica of my resume", and "keep working make it better". A side-by-side review of the old live site and the new dev build was run (`docs/superpowers/specs/2026-12-09-design-review-v2.md`). Its verdict: keep the new structure, accessibility and honesty, and bring back the old site's personality under strict rules.

- **Theme "Midnight Signal".**
  - Colours: `bg #0B1020`, `surface #121A2E`, `surface-2 #182238`, `line #24304D`, `line-strong #2E3B5C`, `fg #E6EAF2`, `muted #9AA6BF`, `accent #22D3EE` (hover `#67E8F9`, text on accent `#0B1020`), `accent-2 #A5B4FC` (large or icon elements may use `#818CF8`), `award #FBBF24`, reserved for the two hackathon wins.
  - Every text pair meets WCAG AA. Never put white text on cyan.
- **One gradient, `linear-gradient(135deg, #22D3EE, #818CF8)`, in four places only:**
  1. the hero surname, as gradient text with a solid fallback;
  2. a 2px ring around the circular hero photo;
  3. a 1px top hairline on the At-a-glance strip and the Selected Work cards;
  4. one static radial glow behind the hero photo.

  No gradients anywhere else, and no glassmorphism, particles or emoji.
- **Typography:** Space Grotesk (display: H1, H2, card titles, metric numerals) and Inter (body). Every H2 has an eyebrow (`01 · IMPACT` style, `accent-2`) and a one-line intro.
- **Visual devices:**
  - Lucide icons in 40×40 tiles.
  - Cards: radius 16, hairline border; hover changes only the border.
  - Pillar badges.
  - Alternating `bg` and `surface` section bands.
  - Optional scroll-driven fade-up in CSS only. Content stays visible where the browser doesn't support it, and the effect is disabled under reduced motion.
- **Information design (resume facts only):**
  - An At-a-glance strip of 5 tiles.
  - "What I do": 4 capability pillars, each with a plain-English line, linked to the projects that prove it.
  - Selected Work cards read Problem → What I built → Result, with metric tiles that keep their qualifiers.
  - A condensed Experience timeline: no bullets on the home page; project names link to the case studies.
  - Evidence-linked core skills, with the full list behind `<details>`.
  - Case studies open with a metric strip, then Problem and a data-driven, accessible flow diagram drawn only from resume bullets.
- **Page order:** Header → Hero → At-a-glance → What I do → Selected Work → Experience → Skills → Achievements → Contact → Footer.
- **Navigation:** Work · Experience · Skills · Achievements · Contact. The header shows Contact and Download Resume on every viewport.
- **Contact:** no claims that aren't on the resume ("24h response", "available now", "global reach", timezone banners).

### 6.4 SEO & sharing
- `metadataBase`, canonical, and `og:url` all point to `https://www.rahulpandey.xyz`. Read it from `NEXT_PUBLIC_SITE_URL`, falling back to that value.
- Title: "Rahul Pandey — Data Scientist, Generative & Agentic AI". Description from the resume summary.
- Generated with Next file conventions:
  - `app/opengraph-image.tsx` (name, title, two wins, domain; 1200×630);
  - `app/icon.tsx` and `app/apple-icon.tsx` (monogram "RP");
  - `app/sitemap.ts` (home plus the four case studies);
  - `app/robots.ts`;
  - `app/manifest.ts`.
- Each case study gets its own `generateMetadata`.
- Person JSON-LD, built from `profile.ts`:
  - fields: name, jobTitle, worksFor, url, sameAs (LinkedIn, GitHub), alumniOf, award;
  - **no telephone**.
- Remove:
  - the placeholder `google-site-verification`;
  - the `console.log` page-load script;
  - the dead Google Fonts preconnects and the CSS `@import`;
  - the hand-rolled GA scripts;
  - the duplicate `<main>`.
- `theme-color` moves to the `viewport` export.
- Analytics: add `@vercel/analytics`. The owner enables it in the Vercel dashboard. Remove the unused GA code (`NEXT_PUBLIC_GA_ID` is not live today).

### 6.5 Contact form
- **Keep Formspree** (`https://formspree.io/f/xrbkgagq`, already in place). It needs no new accounts or secrets.
- Submit from the client with `Accept: application/json`. Use explicit states: idle → submitting → success / error.
  - On success: a thank-you message, the form reset, and the submit button re-enabled for a new message.
  - On error: a visible message plus a mailto fallback link with the message prefilled.
- Client validation: required fields, email format, a message length cap. Add a hidden honeypot field (`_gotcha`, Formspree's convention).
- Labels tied to inputs (`htmlFor`/`id`), plus `aria-live` for status.
- Mailto links open without `target="_blank"`.
- **Before branch 8 is built**, send one clearly labelled test submission (subject "Portfolio form test") to the endpoint from a Vercel preview build using a JSON `fetch`. This confirms the form accepts JavaScript submissions (no reCAPTCHA) and is not locked to the production domain. If it fails, stop and raise it with the owner before building the form UI. The owner also confirms delivery after release (see §8).

### 6.6 Phone number
The resume PDF (public) contains the phone number. The web page and JSON-LD do not, which limits scraping and spam. Recruiters who need it have it in the PDF. *(Builder's call; the owner can override.)*

### 6.7 Accessibility & quality bar
- One `<main>`, a skip link to it, landmarks, a logical heading order (one h1).
- Every interactive element is reachable by keyboard and has a visible focus ring. Icon-only links and buttons get `aria-label`.
- No hover-only information. Expanders use `<button aria-expanded>`.
- Colour contrast AA for all text, including buttons.
- `next/image` for the photo (`priority`, correct `sizes`, alt text).
- Layout works from 360px to 1920px wide. Nothing has a fixed width that overflows on small screens.
- Performance targets on the production build: Lighthouse (desktop) Performance ≥ 95, Accessibility 100, Best Practices ≥ 95, SEO 100. First Load JS for `/` ≤ 120 kB.

## 7. Delivery plan (branches, each merged to `dev` in order)

| # | Branch | Scope |
|---|---|---|
| 1 | `chore/foundation-upgrade` | Upgrade to Next 16 + React 19, ESLint 9 flat config, fix lint errors, remove dead files and code and the layout cruft listed in §6.4. The site should look the same and build clean, with `npm audit --omit=dev` at 0 high/critical. |
| 1b | `fix/content-truth-hotfix` | In the **current** design, remove every claim that's not on the resume ("Top 1%", "Fortune 500", "15+ Enterprise Clients", "200+", dollar figures, invented averages/users/stars, self-rated %), change "4+" to "5+" years, fix job titles, add India GSI Open Hackathon 2025 and Claude Certified Architect, remove the Blog section, chatbot and "Coming Soon" posts, and fix the canonical/OG domain to `www.rahulpandey.xyz`. No redesign. |
| ⇢ | **Early release** | After 1 + 1b are merged and verified on the `dev` preview, merge `dev` → `main` (owner approved this early release on 2026-12-09). Check that the Production deploy succeeds and the live site shows the fixes. From branch 2 on, `dev` is mid-rebuild and does not go to `main` until the owner approves the finished `dev`. |
| 2 | `feat/content-model` | `src/content/types.ts` and `profile.ts` transcribed from Appendix A. Unit test that guards the content: the summary says "5+ years"; each role has its exact resume title and dates; there are no banned phrases ("4+ years", "15+ Enterprise", "Top 1%", "Fortune 500", "200+", "$"). |
| 3 | `feat/design-system-shell` | Tailwind tokens (colours, type scale, spacing), base styles, `Button`, `Container`, `Section`, `Chip`, `Card`; new sticky Header (with Download Resume and mobile menu), Footer, skip link, a single `<main>`. Old sections are temporarily removed from `page.tsx` as new ones replace them. |
| 4 | `feat/hero` | New hero per §5.2, server-rendered and visible without JavaScript, with the `next/image` photo. |
| 5 | `feat/experience` | Timeline and inline expanders, education. |
| 6 | `feat/work-case-studies` | Selected Work grid, open-source row, `/work/[slug]` pages with `generateStaticParams` and `generateMetadata`. |
| 7 | `feat/skills-achievements` | Skills groups, achievements and certifications. |
| 8 | `feat/contact` | Contact section and form per §6.5. |
| 9 | `feat/seo-sharing` | Everything in §6.4: OG image, icons, sitemap, robots, manifest, JSON-LD, analytics. |
| 10 | `chore/quality-pass` | Accessibility and performance pass against §6.7. Playwright smoke tests (below). README rewritten from the real stack. Delete leftover old components. |

Playwright smoke tests:
- the home page renders an h1 with the name;
- every "Download Resume" link points to `/resume.pdf`, and that file returns 200 with content-type pdf;
- the nav anchors scroll to their sections;
- each `/work/[slug]` returns 200;
- the contact form shows an error state when the Formspree request is mocked to fail;
- an axe scan has no serious or critical violations;
- no horizontal overflow at 360px.

**Every branch must pass, before merge:**
- `npm run build`, `npm run lint` and `tsc --noEmit`;
- tests, once they exist;
- a manual check of the page in a browser at 1440px and 390px wide.

The owner can review any branch through its Vercel Preview URL. The `dev` preview is the integrated view.

**Release.** When the owner approves `dev`, merge `dev` into `main` (fast-forward or merge commit). Vercel deploys Production. Then run the §8 checks.

## 8. Owner actions (outside the repo)
1. **Vercel:** set a redirect (Domains → `portfoliorp.vercel.app` and `portfolio-rp.vercel.app` → redirect to `www.rahulpandey.xyz`; as of 2026-12-09 both still return 200, not a redirect) so Google stops treating the vercel.app URL as canonical. Consider deleting the duplicate Vercel project (`portfolio-rp` / `portfoliorp`) so only one deploys.
2. **Vercel:** enable Web Analytics (after branch 9). Node is pinned through `package.json` `engines`.
3. **Formspree:** after release, submit one test message and confirm it arrives in the expected inbox.
4. **Optional:** the old photo with GPS data remains in the public git history. Removing it requires rewriting history (`git filter-repo`) and force-pushing all branches. It is the owner's call whether that's worth it.

## 9. Phase 2 (not in this design)
- "Ask about Rahul": an assistant grounded only in `profile.ts` and the resume, served from a rate-limited route handler using the Claude API, with refusals outside scope.
- Writing / blog with MDX, once there are at least two finished posts.

## 10. Left to the builder
- Exact accent hex, spacing scale, and component styling, within §6.3.
- Microcopy (section intros, button labels) within the tone in §2, with no new facts.
- Which 3–4 bullets lead each project, and how the case-study pages are laid out, within §5.3.
- Whether framer-motion remains (§6.1).
- Whether the open-source row includes `RAG-Application`, `Friday-Agentic`, or other public repos, based on whether they have a README worth showing. Include `mem-rp`, `AskGenie`, and `ai-learning-assistant` by default, with no star counts.

## Appendix A — Resume source text (2026-12-09)

See `docs/superpowers/specs/resume-2026-12-09.txt` (verbatim text extracted from `public/resume.pdf`). That file is the factual source for `profile.ts`. If the resume changes, update that file and `profile.ts` together.
