# Phase 2b: Visual and Information Design v2 — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Apply the owner-requested v2 direction (spec §6.3a). Bring back personality ("Midnight Signal" theme, circular photo with gradient ring, energy) and present information so it is easier to understand than the resume:
- an at-a-glance strip;
- capability pillars;
- Problem → Built → Result project cards;
- a condensed timeline;
- evidence-linked skills;
- case-study flow diagrams.

**Architecture:**
- Same as Phase 2: server components by default, `src/content/*` as the single source of facts, and one branch per task off `dev`, merged by the controller after review.
- New content goes into typed fields on the profile, each guarded by tests that check every number against the resume.
- Phase 2 Tasks 8 (SEO and sharing) and 9 (quality pass) run **after** this plan, so the OG image and the audits cover the final design.

**Tech Stack:** as Phase 2, plus `next/font/google` Space Grotesk. No new runtime dependencies.

**Spec:** `docs/superpowers/specs/2026-12-09-portfolio-revamp-design.md` §6.3a (binding). The detailed source is `docs/superpowers/specs/2026-12-09-design-review-v2.md` §3–§5: palette, wireframes, per-section specs, card copy and diagram flows. Each task brief names the sections of that review to read.

## Global Constraints

- **All Phase 2 Global Constraints still hold** (`.superpowers/sdd/2026-12-09-phase2-redesign/global-constraints.md`): facts, titles, slugs, a11y, verification commands, the CDP visual check, commit trailer, no push or merge by implementers. §6.3a overrides them on the following points:
  - **Tokens.** Replace the Phase 2 values in `tailwind.config.ts`:
    - `bg #0B1020`, `surface #121A2E`, `surface-2 #182238`
    - `line #24304D`, `line-strong #2E3B5C`
    - `fg #E6EAF2`, `muted #9AA6BF`
    - `accent #22D3EE`, `accent-strong #67E8F9`, `accent-ink #0B1020`
    - `accent-2 #A5B4FC`, `accent-2-strong #818CF8`
    - `award #FBBF24`
    - Also remove the legacy `ai.*` colors and the float/fadeIn keyframes if nothing uses them.
  - **Gradient.** Only `linear-gradient(135deg,#22D3EE,#818CF8)`, exposed as utilities in `globals.css`:
    - `.text-gradient`: `background-clip:text`, with `color:#22D3EE` as the fallback;
    - `.ring-gradient`: a 2px ring;
    - `.hairline-gradient`: a 1px top border via a pseudo-element;
    - `.glow-accent`: a static radial glow, `aria-hidden`.

    Use them only in the four places §6.3a allows.
  - **Fonts.** `display` = Space Grotesk, weights 500/600/700, loaded through `next/font/google` as CSS variable `--font-display`, Tailwind `fontFamily.display`. Body stays Inter.
  - **Type scale (desktop / mobile):**
    - Hero name 64/44, H2 36/28, H3 22/20.
    - Metric numeral 40/32 with `tabular-nums`.
    - Body 17/16 at line-height 1.6.
    - Eyebrow 12, uppercase, `tracking-[0.08em]`, `text-accent-2`.
  - **Page order and nav.**
    - Page: Header → Hero → At-a-glance (`id="impact"`) → What I do (`id="capabilities"`) → Selected Work (`work`) → Experience (`experience`) → Skills → Achievements → Contact → Footer.
    - `NAV_ITEMS` final order: Work, Experience, Skills, Achievements, Contact.
    - `SectionId` gains `impact` and `capabilities`, which are not in the nav.
- **Content:**
  - Every new string that carries a fact (problem, built, result, pillar lines, glance tiles, diagram labels) traces to `resume-2026-12-09.txt`.
  - Every number in them must pass the existing boundary-checked "number on resume" test. Extend that test to the new fields.
  - Pillar lines are plain-English paraphrases with **no numbers and no new claims**.
- **Motion.** Allowed only as CSS scroll-driven fade-up:
  - inside `@supports (animation-timeline: view())`;
  - under `@media (prefers-reduced-motion: no-preference)`;
  - never on the hero;
  - content stays fully visible where unsupported.

  No JS animation libraries.
- **Contact and Download Resume** are reachable from the header on every viewport.

## Review Focus

1. **Gradient-text legibility.** The surname must stay readable where `background-clip:text` fails, or in forced-colors or high-contrast mode. Pinned by test `text-gradient has solid fallback` (CSS contains `color:#22D3EE` in `.text-gradient`) and by `@media (forced-colors: active)` resetting it (Task 1).
2. **Facts drifting during paraphrase.** Problem/Built/Result and pillar lines can drift from the resume while being reworded. Pinned by the extended unit tests (Task 2), plus a reviewer line-by-line check against the resume.
3. **Diagrams for screen-reader users and on narrow phones.** Diagrams must read as an ordered list of steps and must not overflow at 360px. Pinned by built-HTML test `diagram is an ordered list` and by the 360 visual check (Task 6).
4. **Two "Download Resume" controls in the header on mobile.** Duplicate accessible names make the header confusing. Pinned by test `header controls have unique names` (Task 1).
5. **Hidden content.** Nothing may be hidden by the scroll-driven fade where it is unsupported or under reduced motion. Pinned by test `reveal is progressive` (Task 1): the `.reveal` rule appears only inside `@supports` and a `prefers-reduced-motion: no-preference` block.

---

### Task 1: Theme v2, display font, eyebrows, banding, header v2 (branch `feat/theme-v2`)

Read the design review §3, §5 "Header".

**Files:**
- Modify:
  - `tailwind.config.ts` (tokens, `fontFamily.display`)
  - `src/app/globals.css` (gradient utilities, `.reveal`, forced-colors reset)
  - `src/app/layout.tsx` (Space Grotesk variable)
  - `src/components/ui/Section.tsx` (props `eyebrow?: string`, `tone?: 'base' | 'raised'`; `raised` uses `bg-surface`; H2 in `font-display`)
  - `src/components/site/{Header,MobileNav,ActiveSectionNav,nav.ts}.tsx`
  - every existing home section: add an eyebrow and an intro line using §6.3a's numbering style; no new facts
- Test: `tests/built-html.test.mjs`, `src/ui/contrast.test.ts` (new)

**Interfaces:**
- `Section({ id, title, eyebrow?, intro?, tone?, children })`.
- `nav.ts` `SectionId` adds `'impact' | 'capabilities'`. `NAV_ITEMS` is [work, experience, skills, achievements, contact].
- `src/lib/contrast.ts`: `contrastRatio(hexA: string, hexB: string): number` (WCAG 2.x).

- [ ] **Step 1: Branch, then failing tests.**
  - **Unit, `contrast.test.ts`:** reads the tokens by importing `tailwind.config.ts` and asserts ≥ 4.5 for each of these pairs:
    - fg/bg, fg/surface
    - muted/bg, muted/surface, muted/surface-2
    - accent/bg, accent/surface
    - accent-ink/accent
    - accent-2/bg, accent-2/surface
    - award/bg, award/surface
  - **Built HTML:**
    - `display font loaded`: the HTML references `--font-display`.
    - `header has contact and resume`: within `<header`, there is an `href="/#contact"` link and a `/resume.pdf` link.
    - `header controls have unique names`: no two `aria-label` values inside `<header` are equal.
    - `nav order`: the nav link labels appear in the order Work, Experience, Skills, Achievements, Contact.
    - `text-gradient has solid fallback`: the built CSS (find the `.next/static/css/*.css` file linked from `index.html`) contains `.text-gradient` with `color:#22d3ee` (case-insensitive).
    - `reveal is progressive`: in that CSS, every `.reveal` rule sits inside `@supports` with `animation-timeline`.
- [ ] **Step 2: Run.** The tests FAIL.
- [ ] **Step 3: Implement.**
  - Header at 1440: name in `font-display`, then the nav, a Contact secondary button, and Download Resume primary.
  - Header at 390: name, a 44×44 mail icon button (`aria-label="Contact"`, links to `/#contact`), the Resume primary button, and the menu.
  - Active nav item: a 2px accent underline driven by `aria-current`.
  - Section banding:
    - `raised` on At-a-glance, What I do and Achievements. Those sections don't exist yet, so set `tone` where they are created.
    - In this task, apply `raised` to Achievements.
- [ ] **Step 4: Verify.** Run the four commands, plus a visual check at 1440, 390 and 360. Then **Step 5: Commit.** `feat: v2 theme tokens, display font, section eyebrows, header v2`

### Task 2: Content v2 — problem/built/result, pillars, glance tiles, diagrams (branch `feat/content-v2`)

Read the design review §4 (A, B, C) and §5 "Case-study page" diagram flows.

**Files:**
- Modify: `src/content/types.ts`, `src/content/profile.ts`, `src/content/selectors.ts`, `src/content/profile.test.ts`

**Interfaces** (add to `types.ts`):

```ts
export interface StoryFields { problem: string; built: string; result: string }   // on WorkProject (required for case-study projects, optional otherwise)
export interface Pillar { id: 'agentic' | 'rag-llm' | 'applied-ml' | 'mlops'; title: string; line: string;
  icon: 'Bot' | 'DatabaseZap' | 'Brain' | 'Rocket'; evidence: string[] /* WorkProject ids */; tools: string[] /* 4 */ }
export interface GlanceTile { value: string; label: string; qualifier?: string }
export interface DiagramNode { id: string; label: string; caption?: string }
export interface Diagram { title: string; steps: DiagramNode[][] /* ordered stages; >1 node in a stage = parallel */; rail?: string }
```

- `WorkProject` gains `story?: StoryFields`, `pillar?: Pillar['id']`, `badges?: string[]` (e.g. `'NVIDIA stack'`) and `diagram?: Diagram`.
- `Profile` gains `pillars: Pillar[]`.
- `selectors.ts` adds `glanceTiles(): GlanceTile[]`, which derives exactly 5 tiles:
  1. `5+` yrs;
  2. Legacy metric `500K+`;
  3. Legacy metric `~70%`;
  4. Insurance metric `150+`, with qualifier "PDF auto-fill at 95%";
  5. value `2×`, label "Hackathon winner", qualifier listing both award events with their years.

  The tiles must be derived from the profile, not hardcoded.
- `selectors.ts` also adds `pillarProjects(pillarId): WorkProject[]`.

- [ ] **Step 1: Branch, then failing tests:**
  - `story fields for case studies`: each of the 4 case-study projects has non-empty `problem`, `built` and `result`.
  - `every number in story, pillars, glance and diagrams is on the resume`: extend the existing tokenizer to these fields. The `2×` tile is exempt only by an explicit allowlist entry, with the comment "count of profile.awards".
  - `pillar lines have no numbers`: no pillar `line` matches `/\d/`.
  - `pillar evidence ids exist`, and each pillar has exactly 4 tools.
  - `glance tiles`: 5 tiles, values `['5+','500K+','~70%','150+','2×']`.
  - `diagrams`: all 4 case studies have a diagram. Every node label is ≤ 48 chars. Every diagram label's tech terms appear in that project's `bullets`, `tech` or `overview`: for each node label, at least one word of ≥4 letters appears in those fields, case-insensitive.
  - `devops story result has no numbers`.
- [ ] **Step 2: Run.** The tests FAIL.
- [ ] **Step 3: Implement.**
  - Use the card copy in design-review §4C and the pillar text in §4B, adjusted only where the tests or the resume require it.
  - Diagram stages follow design-review §5. Labels are short and captions optional.
- [ ] **Step 4: Verify** and **Step 5: Commit.** `feat: v2 content fields — stories, pillars, glance tiles, diagrams`

### Task 3: Hero v2 and At-a-glance (branch `feat/hero-v2`)

Read the design review §5 "Hero" and "At-a-glance", and §4A.

**Files:**
- Modify: `src/components/home/Hero.tsx`
- Create: `src/components/home/AtAGlance.tsx`
- Modify: `src/app/page.tsx` (insert after Hero)

- [ ] **Step 1: Branch, then failing built-HTML tests:**
  - `hero gradient surname`: the `id="top"` slice contains `class="text-gradient` on a span containing `Pandey`.
  - `hero proof chips`: the hero contains both award titles' events and `Claude Certified Architect`.
  - `hero photo ring`: the hero contains `ring-gradient`, and the img alt is still present.
  - `glance tiles`: the `id="impact"` slice contains the 5 values and the qualifier `internal evaluation set` (it must not drop qualifiers where present) or `95%`.
  - Keep the `hero visible without JS` test.
- [ ] **Step 2: Run.** The tests FAIL.
- [ ] **Step 3: Implement** per design-review §5.
  - **Photo:** circular, 320px desktop / 200px mobile, `object-position` tuned to head and shoulders.
  - **Photo frame:** a gradient ring, one static glow, and one amber badge reading "NVIDIA AI NIM Hackathon Winner 2024".
  - **Text:** an eyebrow, H1 "Rahul" + `<span class="text-gradient">Pandey</span>`, the role line and the summary.
  - **Proof chips:** amber trophy for the 2 awards, `BadgeCheck` for Claude Certified Architect – Foundations. The bare "5+ years" bullet moves to the glance strip.
  - **CTAs:** full-width on mobile.
  - **At-a-glance:** a `raised` band with `.hairline-gradient`; 5 tiles in one row at 1440 and a 2-column grid at 390, where the 5th tile spans both columns.
- [ ] **Step 4: Verify** and **Step 5: Commit.** `feat: hero v2 and at-a-glance impact strip`

### Task 4: Capability pillars (branch `feat/pillars`)

Read the design review §4B and §5 "What I do".

**Files:**
- Create: `src/components/home/Capabilities.tsx`
- Modify: `src/app/page.tsx` (after AtAGlance)

- [ ] **Step 1: Branch, then failing test** `capabilities`:
  - the `id="capabilities"` slice contains the 4 pillar titles;
  - it contains links to `/work/<slug>` for each pillar's case-study evidence;
  - there are no `%` characters in the pillar lines.
- [ ] **Step 2: Run.** The test FAILS.
- [ ] **Step 3: Implement.**
  - A 4-column grid of cards at 1440, stacked at 390.
  - Each card: a lucide icon tile, the title, the plain-English line, "Proven in:" project links (case studies link to `/work/slug`; other projects as plain text) and 4 tool chips.
  - The section is a `raised` band.
- [ ] **Step 4: Verify** and **Step 5: Commit.** `feat: capability pillars section`

### Task 5: Selected Work v2 above a condensed Experience (branch `feat/work-experience-v2`)

Read the design review §5 "Selected Work" and "Experience".

**Files:**
- Modify: `src/components/home/SelectedWork.tsx`, `src/components/home/Experience.tsx`, `src/app/page.tsx` (Work before Experience)
- Delete: `src/components/home/ExpandableBullets.tsx` if unused

- [ ] **Step 1: Branch, then failing tests:**
  - `work before experience`: the index of `id="work"` is less than the index of `id="experience"` in the home HTML.
  - `story cards`: each of the 4 cards contains `Problem`, `What I built` and `Result` labels and its `story.result` text.
  - `no bullets on home experience`: the `id="experience"` slice contains no `<li` with any of the case-study bullets' text. Check the first bullet of each case study.
  - `timeline`: the experience slice contains both roles' titles and dates, the education line, and links `/work/<slug>` for the 4 case studies.
  - `pillar badge`: each card shows its pillar title.
- [ ] **Step 2: Run.** The tests FAIL.
- [ ] **Step 3: Implement.**
  - **Cards:**
    - top: `.hairline-gradient`, the pillar badge, plus the `NVIDIA stack` badge where set;
    - title in `font-display` 22, then company · dates;
    - P / B / R rows, each with a 12px eyebrow label;
    - 2 metric tiles (`surface-2`, numeral in accent, the label carrying the qualifier), or 2 outcome lines with a `Check` icon for DevOps;
    - 4 chips + "+N", then "Read case study →".
    - The whole card is the link.
  - **Experience:**
    - at 1440, a horizontal timeline bar 2017 → present with 3 segments (B.Tech, TO THE NEW, Accenture);
    - below it, 2 role cards listing their projects: case studies as links, others with a one-line result taken from their bullets with numbers verbatim, e.g. "Few-shot BERT ticket classifier — 95% accuracy";
    - at 390, a vertical timeline;
    - it closes with "Full detail in the resume" and Download Resume.
- [ ] **Step 4: Verify** (a full-page screenshot at 1440 and 390; the page should be shorter than the current dev) and **Step 5: Commit.** `feat: story-led work cards above a condensed experience timeline`

### Task 6: Case-study v2 with flow diagrams (branch `feat/case-study-v2`)

Read the design review §5 "Case-study page".

**Files:**
- Create: `src/components/work/FlowDiagram.tsx` (server component)
- Modify: `src/components/work/CaseStudy.tsx`

**Interfaces:** `FlowDiagram({ diagram }: { diagram: Diagram })` renders:
- `<figure>` with a `<figcaption>` holding `diagram.title`;
- an `<ol>` of stages, each an `<li>` containing either one node or a nested `<ul>` of parallel nodes;
- arrows drawn as decorative `aria-hidden` elements between stages;
- horizontal flow at ≥ md (wrapping allowed), vertical at < md;
- the rail, if present, as a separate labelled `<p>`.

- [ ] **Step 1: Branch, then failing tests** (built HTML for each case-study page):
  - `metric strip first`: for pages with metrics, the first metric value appears before the `Problem` heading.
  - `problem section`: an `<h2` "Problem" exists and contains `story.problem`.
  - `diagram is an ordered list`: a `<figure` containing an `<ol` with one `<li` per stage, plus a `<figcaption`.
  - `devops has outcomes strip`: the DevOps page has no metric tiles; its outcomes show instead.
- [ ] **Step 2: Run.** The tests FAIL.
- [ ] **Step 3: Implement.**
  - **Header:** pillar badge, H1 in `font-display` (48/32), the meta line, then a metric strip (all metrics as tiles; outcomes for DevOps).
  - **Sections, in order:** Problem (`story.problem` plus the overview), How it works (`FlowDiagram`), What I built (all bullets), Stack, prev/next, CTA band.
  - **Diagram nodes:** `surface-2` boxes with a `line-strong` border, label in `fg`, caption in `muted`.
- [ ] **Step 4: Verify.** Screenshot all 4 case studies at 1440, plus devops and avatar at 390 and 360, with no overflow. Then **Step 5: Commit.** `feat: case-study v2 with metric strip and flow diagrams`

### Task 7: Skills with evidence, Achievements v2, Footer v2 (branch `feat/skills-achievements-v2`)

Read the design review §4G and §5 "Skills", "Achievements" and "Footer".

**Files:**
- Modify: `src/components/home/Skills.tsx`, `src/components/home/Achievements.tsx`, `src/components/site/Footer.tsx`
- Modify: `src/content/selectors.ts`, adding `coreStack(): { pillar: Pillar; items: { name: string; usedIn: WorkProject[] }[] }[]`, which derives each pillar's 4 tools and the projects whose `tech` includes them

- [ ] **Step 1: Branch, then failing tests:**
  - `core stack`: the skills slice contains each pillar title and its tools, and at least one "Used in" project name.
  - `full skills behind details`: the skills slice contains a `<details` whose content holds all 11 group labels.
  - `awards amber`: the achievements slice contains `text-award` and both award event names. Each award title appears once, not duplicated.
  - `footer`: contains `Data Scientist — Generative &amp; Agentic AI` and `/resume.pdf`.
- [ ] **Step 2: Run.** The tests FAIL.
- [ ] **Step 3: Implement.**
  - **Skills:** Core stack as 4 pillar columns at 1440 (stacked at 390), each with chips and a muted "Used in: …" line. Then `<details><summary>Full skills list (11 groups)</summary>` holding the existing `<dl>`.
  - **Achievements:** a `raised` band with 2 large award cards (amber trophy tile, event name 22px, "Winner · {year}"), then certifications in a 3-column grid at 1440.
  - **Footer:** name + title, icon links, the "Download resume" link, and ©.
- [ ] **Step 4: Verify** and **Step 5: Commit.** `feat: evidence-linked skills, achievements v2, footer v2`

### Task 8: Owner checkpoint (controller)

- [ ] **Step 1:** Take full-page screenshots of the integrated `dev` at 1440 and 390, plus one case study, alongside the old live site's.
- [ ] **Step 2:** Send them to the owner with a short what-changed list. Then continue with Phase 2 plan Tasks 8 (SEO and sharing, OG image in the v2 theme), 9 (quality pass) and 10 (owner review handoff). Owner feedback is folded in as fix tasks before release.
