# Portfolio redesign review: OLD (live) vs NEW (redesign in progress)

Reviewer lens: a senior product designer, with the ui-ux-pro-max guidance applied: the Portfolio/Personal product type, the dark-mode style rules, accessibility and contrast, the visual-hierarchy, number-tabular and line-length rules, and the chart/data rules for metrics and diagrams.
Evidence: full-page captures at 1440 and 390 for both versions, the new case-study page, the code under `src/components/**`, `tailwind.config.ts`, `src/content/profile.ts`, and spec §5–§6.3.

---

## 1. Verdict per area

**Overall:** The owner's instinct is right. NEW is cleaner, more accessible and more honest, but it lost the brand energy and the "at a glance" devices that made OLD easy to scan. It is also *longer* (9,359 px against 8,397 px at 1440) because it prints the resume twice: once in Experience and again in Selected Work. Keep NEW's structure, typographic discipline and a11y fixes. Bring back OLD's personality and its summary devices in a controlled way.

| Area | OLD did better | NEW did better | Verdict |
|---|---|---|---|
| **First impression / personality** | Navy-indigo atmosphere. Gradient name ("Hi, I'm **Rahul Pandey**"). Circular photo with a glowing ring and an amber "NVIDIA Hackathon Winner 2024" badge. Four icon tiles (5+ yrs, NVIDIA, GSI, Claude Certified). It reads as "AI engineer with energy". | Clear role line ("AI/ML Computational Science Senior Analyst at Accenture"). Resume CTA is in the header and in the hero. No noise: no floating brain/robot emojis, scroll mouse, or 7 orbiting chips. | **OLD wins.** NEW's hero is a near-black page with a plain photo rectangle and three small bullets. "5+ years" on its own line has no subject. |
| **Theme & color** | The navy (#0F0F23/#1A1A2E) has depth, and two accents (cyan + indigo) give rhythm. | The single cyan accent is used with discipline. The primary button has dark ink on cyan (10.75:1), which fixes OLD's white-on-cyan at **1.81:1**. OLD's indigo labels (#6366F1 on #1A1A2E) fail AA for small text at **3.82:1**. | **Split.** NEW is correct but sterile: a neutral #0B0D12 with grey hairlines reads as a "dev tool", not a "person". |
| **Typography & hierarchy** | Heavier display weights. Section titles have presence ("Featured Projects", "Get In Touch"). | Better measure (about 70ch), a real type scale, and a quieter body. | **NEW is better at body copy, OLD at headings.** NEW's H2s (32px semibold, white, left-aligned) all look the same, so sections run together. |
| **Photo** | A circular crop with a ring and glow makes the photo a brand device. Seven chips around it clutter it, and one ("5+ Years Experience") is clipped on mobile. | Larger and more honest. | **OLD wins.** NEW's 4:5 rectangle shows the busy warm wall behind him. That fights the cold black page and looks like a snapshot. |
| **Scannability** | "Selected Results" 2×2 metric tiles (150+, 500K+, 50K+, ~70%). Domain tags on cards ("Multi-Agent", "NVIDIA Tech", "Enterprise AI"). Project counters. | The case-study "Results" tiles are the best block on the new site. | **OLD wins on the home page.** NEW's first 3,000 px after the hero are bullet sentences. |
| **Information design** | It at least summarised before detailing: highlights, results, and then journey. It also duplicated (Featured Projects + Professional Journey) and had a filter bar for 7 items. | A single typed content source, metric qualifiers kept, and no invented numbers. | **Neither.** Both are resume re-typesets. NEW is more faithful, so it is more obviously a copy of the resume. |
| **Credibility** | — | Every number traces to the resume. Qualifiers like "on an internal evaluation set" are kept. | **NEW wins clearly.** OLD's contact block claims "24h Response", "Global Reach", "Remote Ready" and "Available Now", none of which is in the resume. Do not carry those over. |
| **Mobile (390)** | Full-width CTAs, and the 2×2 proof tiles are thumb-friendly. | Header "Resume" button always visible, a shorter hero, and readable 16px body. | **NEW is slightly better** but just as long: the 11 skill groups make a 2,200 px wall of chips. "Contact me" is a half-width outline button, and Contact is two taps away (it sits behind the menu). |

---

## 2. Diagnosis: "replica of my resume"

These new sections are resume text with new typesetting:

1. **Experience:** six projects × (overview + 3 verbatim bullets + "Show all N" + 8–14 chips + link) is about 3,000 px at 1440. The bullets are resume sentences, including the qualifiers.
2. **Selected Work:** the same four projects again, directly below Experience, with the same summaries, metrics and chips. A recruiter sees "Agentic AI Platform for Legacy Modernization…" twice within one scroll. The spec asked for a "problem in one line" on each card. It was not implemented: cards show `summary`.
3. **Skills:** all 11 resume categories and about 85 chips at equal weight. Commodity items (VS Code, Jupyter Notebook, JupyterLab, Git, ChatGPT) carry the same weight as LangGraph or NeMo.
4. **Case study:** Overview → "What I built" (all 8 bullets) → Results → Stack. This is the resume section with headings added. It has no problem framing and no picture of how the system works.
5. **Achievements:** the award card repeats itself ("Winner of NVIDIA AI NIM Hackathon at NVIDIA AI Summit 2024" / "NVIDIA AI NIM Hackathon · 2024").

**Why this is harder for a recruiter:**
- Recruiters skim. Sentences make them *parse*, and the numbers that matter (500K+, ~70%, 150+, 95%) are buried mid-sentence at body size.
- Everything has the same visual weight, so nothing says "this is the headline".
- There is no plain-English "so what". "Graph-based RCA agents using service dependency mapping" means nothing to a non-technical screener.
- The PDF already does the resume job. The site should do what the PDF can't: summarise, group, and show how the systems work.

---

## 3. Recommended v2 theme: "Midnight Signal"

This amends spec §6.3. The approach stays calm and senior, but with *one* controlled source of energy that echoes OLD.

### Palette (all ratios computed with WCAG 2.x relative luminance)
| Token | Hex | Use |
|---|---|---|
| `bg` | **#0B1020** | Page background (navy-black, which brings back OLD's warmth) |
| `surface` | **#121A2E** | Cards and banded sections |
| `surface-2` | **#182238** | Nested tiles (metric tiles, icon wells) |
| `line` | **#24304D** | Hairline borders (decorative only, 1.45:1) |
| `line-strong` | **#2E3B5C** | Secondary-button border, dividers that must read |
| `fg` | **#E6EAF2** | Primary text |
| `muted` | **#9AA6BF** | Secondary text |
| `accent` (primary) | **#22D3EE** | Links, primary button fill, focus ring, metric numerals |
| `accent-strong` | **#67E8F9** | Primary-button hover |
| `accent-ink` | **#0B1020** | Text on the cyan button |
| `accent-2` (secondary) | **#A5B4FC** (indigo-300) | Eyebrow labels, pillar tags, timeline nodes. Use #818CF8 only for large or iconographic elements |
| `award` | **#FBBF24** | Reserved for the two hackathon wins (trophy icon + badge) |

**Contrast (AA requires 4.5:1 for normal text and 3:1 for large text and UI):**
- `fg` on `bg` is 15.7:1, and on `surface` 14.4:1.
- `muted` on `bg` is 7.7:1, on `surface` 7.1:1, and on `surface-2` 6.5:1.
- `accent` on `bg` is 10.5:1, and on `surface` 9.6:1. `accent-ink` on `accent` is 10.5:1.
- `accent-2` #A5B4FC on `bg` is 9.5:1, and on `surface` 8.7:1. #818CF8 on `bg` is 6.35:1 (also AA).
- `award` on `bg` is 11.3:1, and on `surface` 10.4:1.
- Never put white on cyan (1.81:1). Never use #6366F1 for small text.

### Gradient and glow rules
The only gradient is cyan to indigo, `linear-gradient(135deg, #22D3EE, #818CF8)`. It is allowed in exactly four places:
1. The hero **surname** as gradient text. It is ≥56px, so it counts as large text, and both stops are ≥6.3:1 on `bg`. Provide a solid `accent` fallback.
2. A **2px ring** around the hero photo.
3. A **1px top hairline** on the At-a-glance strip and on the four Selected Work cards.
4. **One radial glow** behind the hero photo: `radial-gradient(#22D3EE33, transparent 70%)`, blur 80px, static, `aria-hidden`.

Gradients are not allowed on buttons, section titles, body text or backgrounds. There is no glassmorphism, no particles, and no emoji.

### Typography
- **Display:** *Space Grotesk* 600/700, loaded through `next/font` (the ui-ux-pro-max "Tech Startup" pairing). It has character without being "cyber". Use it for H1, H2, card titles and metric numerals.
- **Body:** *Inter* 400/500, already loaded.
- **Scale (desktop / mobile):**
  - Hero name: 64/44, bold, tracking −0.02em
  - H2: 36/28
  - H3: 22/20
  - Metric numeral: 40/32, `tabular-nums`
  - Body: 17/16, line-height 1.6
  - Small text: 14
  - Eyebrow: 12, uppercase, tracking 0.08em, `accent-2`
- Give every H2 an eyebrow (for example "01 · IMPACT") and a one-line intro in `muted`. This alone separates the sections.

### Visual devices
- **Icons:** Lucide at 1.5px stroke, 20px inline and 24px in tiles. Tiles are 40×40 `surface-2` squares at radius 10, with a 1px `line` border and the icon in `accent` (or `award` for trophies).
- **Cards:** `surface`, a 1px `line` border, radius 16. Hover changes only the border, to `accent` at 50%. No scale.
- **Badges:** small pills (`surface-2`, `accent-2` text) for the pillar on each project, such as "Agentic AI", "RAG & LLMs", "Applied ML" or "NVIDIA stack". The award badge is amber with a trophy icon.
- **Section rhythm:** alternate `bg` and `surface` bands for At-a-glance, Pillars and Achievements, so the page has a visible structure.
- **Motion:** 200ms fade-up on section entry, off under `prefers-reduced-motion`. The hero renders static.

---

## 4. Information-design changes, all from resume facts only

| # | Change | Replaces | Source |
|---|---|---|---|
| A | **At-a-glance impact strip** | Hero bullets and OLD's "Selected Results" | `yearsOfExperience`, `roles[0].projects[0].metrics`, `roles[1].projects[0].metrics`, `awards` |
| B | **Capability pillars**: 4 groups, each with a plain-English line and its evidence | About and highlights; the top of Skills | skills groups + project bullets |
| C | **Problem → Built → Result project cards** | Selected Work `summary` cards, and Experience bullets on the home page | resume "Product Overview" lines + bullets + metrics |
| D | **Condensed experience timeline**: 2 roles + education, with project names linking to case studies | Experience bullets and chips (about 3,000 px down to about 600 px) | `roles`, `education` |
| E | **Flow diagram per case study** | Nothing (new); sits above "What I built" | Bullets only (see §5) |
| F | **Metric tiles with the qualifier kept as a caption** | Metrics written into sentences | `metrics[].label` |
| G | **Evidence-linked skills**: about 16 core items grouped by pillar, each with "used in → project"; the full resume list goes inside a `<details>` | 11 rows of about 85 chips | `skills` + `projects[].tech` |

**A. Wireframe** (5 tiles at 1440; a 2×N grid at 390):
```
[ 5+ yrs            ][ 500K+               ][ ~70%                    ][ 150+                   ][ 2× winner              ]
[ building GenAI,   ][ lines of VB6 code   ][ less manual dependency  ][ insurance carriers,    ][ NVIDIA AI NIM 2024 ·   ]
[ Agentic AI & RAG  ][ analyzed by agents  ][ analysis effort         ][ PDF auto-fill at 95%   ][ India GSI Open 2025    ]
```
"2× winner" is a count of the two `awards` entries, not a new claim.

**B. Pillars** (the one-liners paraphrase resume bullets and must be reviewed against them):
- **Agentic AI systems:** "Teams of AI agents that analyse systems and act, with humans approving sensitive steps." Evidence: Legacy Modernization and DevOps Self-Healing. Tools: LangGraph · Google ADK · LangChain · Amazon Bedrock.
- **RAG & LLM engineering:** "Grounding LLMs in company knowledge, then fine-tuning and evaluating them." Evidence:
  - FAISS incident-history RAG
  - RAG + MemGPT
  - Fine-tuning Llama with NeMo/NIM (98% on an internal evaluation set for targeted cases)
  - LLM-as-a-judge regression checks

  Tools: LlamaIndex · LoRA/QLoRA/PEFT · Vector DBs.
- **Applied ML & NLP:** "Classic models that ship." Evidence: DistilBERT label prediction (98%), few-shot BERT ticket classifier (95%), LightFM/SVD recommender.
- **Production & MLOps:** "From notebook to running service." Evidence: SageMaker real-time deployment with auto-retraining, Jenkins CI/CD, Docker + FastAPI, Azure App Services.

The NVIDIA stack (Omniverse, ACE, RIVA, NeMo Guardrails) appears as a badge on pillar 1 or 2 and on the Avatar card.

**C. Card copy.** Add `problem`, `built` and `result` fields to `WorkProject`. Each needs a `// resume:` source comment and a test that every number appears in `resume-2026-12-09.txt`.
- **Legacy:**
  - P: Modernizing legacy insurance applications means first understanding their workflows and dependencies.
  - B: Autonomous agents over 500K+ lines of VB6 code, logs and stored procedures. Pipelines mapping 50K+ workflow dependencies across 1000+ components.
  - R: ~70% less manual dependency-analysis effort.
- **DevOps:**
  - P: Incidents need detection, root-cause analysis and remediation.
  - B: LLM classifiers on Splunk/Prometheus signals, graph-based RCA agents and Ansible remediation, with Slack/ServiceNow approval.
  - R: Faster triage and root-cause identification, and less manual intervention (qualitative only; the resume has no numbers here).
- **Avatar:**
  - P: Answer user queries in real time through an avatar.
  - B: Omniverse avatar + RIVA ASR/TTS + Llama fine-tuned with NeMo/NIM + Guardrails.
  - R: 95% accuracy (internal evaluation set), 10x faster VectorDB retrieval, 20% lower latency.
- **PDF:**
  - P: Fill application PDFs for 150+ insurance carriers accurately.
  - B: DistilBERT label prediction + rule-based section mapping, deployed on SageMaker with auto-retraining.
  - R: 95% auto-fill accuracy, and 98% label-prediction accuracy.

---

## 5. Section-by-section v2 spec

New page order: **Header → Hero → At-a-glance → What I do → Selected Work → Experience → Skills → Achievements → Contact → Footer.** Work moves above Experience because the cards carry the outcomes, and the timeline then confirms them.

**Header (sticky, 64px, `bg` at 85% with a bottom `line` border, no blur)**
- 1440:
  - Left: "Rahul Pandey" in Space Grotesk 600.
  - Nav: Work · Experience · Skills · Achievements · Contact. The active section gets a 2px cyan underline (scroll-spy).
  - Right: [Contact] secondary button + [⬇ Download Resume] primary.
- 390: name, a ✉ icon button (44×44, aria-label "Contact"), the [⬇ Resume] primary, and the menu. Contact and Resume are then one tap each.

**Hero (about 640px, static)**
- 1440, 7/5 columns:
  - Eyebrow: "DATA SCIENTIST · GENERATIVE & AGENTIC AI".
  - H1: "Rahul **Pandey**", with the surname in gradient.
  - Role line: "AI/ML Computational Science Senior Analyst · Accenture".
  - A summary of at most 2 lines.
  - A proof row of 3 icon chips: [trophy, amber] NVIDIA AI NIM Hackathon Winner 2024 · [trophy, amber] India GSI Open Hackathon Winner 2025 · [badge-check] Claude Certified Architect – Foundations.
  - CTAs: [⬇ Download Resume] primary, [Contact me] secondary, then in / gh / ✉ icons.
  - Right: a 320px circular photo (`object-position` tuned to head and shoulders), with the 2px gradient ring, the single radial glow, and **one** amber badge, "NVIDIA AI NIM Hackathon Winner 2024", overlapping the ring at the lower right.
- 390:
  - A centered 200px photo with its ring.
  - Name at 44px, then the role line.
  - Proof chips stacked.
  - Full-width primary + secondary CTAs.

**At-a-glance (`surface` band)**
- 1440: 5 tiles in one row, with the gradient hairline on top.
- 390: a 2-column grid, with the fifth tile spanning both columns.
- Each tile: numeral (40/32, `accent`) → label (`fg` 15px) → qualifier (`muted` 13px).

**What I do: capability pillars**
- 1440: a 4-column grid of cards.
- 390: stacked, with each card collapsed to its title + one-liner + 3 tools.
- Card: icon tile (Bot, Database-search, Brain, Rocket) → title → plain-English line → "Proven in:" project links → 4 tool chips.

**Selected Work**
- 1440: a 2×2 grid of cards.
- 390: one column.
- Card layout:
  - Pillar badge, plus the NVIDIA badge where it applies.
  - Title (Space Grotesk 22).
  - Company · dates in `muted`.
  - **Problem** / **What I built** / **Result** rows, each with a 12px eyebrow label.
  - 2 metric tiles (`surface-2`), or for DevOps 2 outcome lines with a check icon.
  - 4 tech chips + "+N".
  - "Read case study →".

  The whole card is the link.
- Open source: below the grid, a compact 3-column list with name, one line and a GitHub link. Label it "Open source (GitHub)". These descriptions come from repo READMEs, not the resume (allowed by spec §10, but flagged).

**Experience: condensed timeline**
- 1440: a horizontal timeline bar from 2017 to the present, with three segments: B.Tech (IMS Engineering College, Aug 2017 – Jul 2021), TO THE NEW (Sep 2021 – Apr 2024) and Accenture (May 2024 – Present). Two role cards sit under it, each with title, company, dates, and the role's projects as linked names: 3 at Accenture, 3 at TO THE NEW. Video Ready and Tata Play show a one-line result, such as "BERT few-shot ticket classifier, 95%".
- 390: a vertical timeline. No bullets on the home page. A "Full detail in resume ⬇" link closes the section.

**Case-study page**
- Header:
  - Breadcrumb "← All work".
  - Pillar badge, H1 (48/32), and company · role · dates.
  - A metric strip of all metrics as tiles. NEW's existing Results tiles move up to here.
- **Problem**: two sentences from the Product Overview.
- **How it works**: a flow diagram, built in inline SVG/HTML so it is accessible, with `aria-label` text and a text list fallback. Node fill is `surface-2`, edges are `line-strong`, and node captions are `muted`. At 390 it stacks vertically.
  - Legacy: VB6 code · logs · stored procedures · DB interactions → AI agents (LangChain, Google ADK, Bedrock) → 50K+ workflow mappings & dependencies → Aurora PostgreSQL knowledge system → workflow tracing / impact analysis / streaming chat → engineering teams. A side rail shows Jenkins CI/CD + LLM evaluation.
  - DevOps: Splunk + Prometheus → LLM incident classifier → severity analysis → graph RCA agent ∥ RAG over FAISS incident history → HITL approval (Slack/ServiceNow) → Ansible remediation. A frame reads "orchestrated by LangGraph + Google ADK".
  - Avatar: user voice → RIVA ASR → Llama (NeMo/NIM fine-tuned) + RAG/MemGPT + VectorDB, behind NeMo Guardrails → TTS / ACE → Omniverse avatar. Footer: FastAPI · Docker · Azure App Services.
  - PDF: web form data → DistilBERT label prediction → rule-based section mapping → PDF field fill (150+ carriers), with a SageMaker deploy + auto-retrain loop.
- **What I built**: the bullets grouped under 2–3 sub-heads, such as "Agents", "Data & knowledge" and "Delivery", plus the full text.
- Stack chips, prev/next, and the closing CTA band (keep NEW's).

**Skills**
- Lead with "Core stack", grouped by the 4 pillars. Each pillar has 4 chips, and each chip carries a "used in" tooltip or line drawn from `projects[].tech`.
- Then "Full skills list (11 groups)" as a `<details>` with the current table.
- This takes about 2,200 px on mobile down to about 600 px.

**Achievements (`surface` band)**
- 1440: 2 large award cards: an amber trophy tile, the event name in 22px, "Winner · 2024" (or 2025), and an amber badge. Remove the duplicated title line. Certifications follow as a 3-column grid of compact rows (check icon + name).
- 390: everything stacks.

**Contact (being rebuilt)**
- 1440, 2 columns:
  - Left: "Open to Data Scientist / AI Engineer roles", email with copy + mailto, LinkedIn, GitHub, [⬇ Download Resume], location "India".
  - Right: a form (name, email, message) with visible labels, inline validation and success/error states.
- 390: stacked, with the form last.
- Remove OLD's 24h/Global/Remote/Available tiles and the timezone line (none is a resume fact).

**Footer**
- Name + "Data Scientist — Generative & Agentic AI", in/gh/✉ icons, the "Download resume" link, and ©.
- 390: centered and stacked.

---

## 6. Prioritized change list (each item is a small branch)

| Pri | Branch | Change | Effort |
|---|---|---|---|
| P0 | `feat/theme-v2` | v2 tokens (navy `bg`, `accent-2`, `award`, `line-strong`), Space Grotesk display font, H2 eyebrows + intros, section banding. Remove the legacy `ai.*` colors. | S |
| P0 | `feat/hero-v2` | Circular photo + ring + single glow + amber badge, gradient surname, icon proof chips (drop the bare "5+ years"), full-width mobile CTAs | M |
| P0 | `feat/at-a-glance` | 5-tile impact strip, plus a selector test that every value exists in the resume text | S |
| P0 | `feat/dedupe-experience` | Condensed timeline (no bullets on home), Work above Experience, education folded into the timeline | M |
| P0 | `feat/work-cards-pbr` | `problem/built/result` content fields + tests, pillar badges, metric tiles with qualifiers | M |
| P0 | `feat/contact` (in flight) | As in §5, with no non-resume claims. Add a ✉ Contact icon to the mobile header. | M |
| P1 | `feat/pillars` | "What I do" section, with 4 cards linked to projects | M |
| P1 | `feat/skills-evidence` | Core stack by pillar with "used in", and the full list behind `<details>` | S |
| P1 | `feat/case-study-v2` | Metric strip at the top, Problem section, grouped bullets | M |
| P1 | `feat/case-diagrams` | 4 accessible flow diagrams (one component, data-driven) | L |
| P1 | `feat/achievements-v2` | Amber award cards, dedupe the title, certification grid | S |
| P2 | `feat/scrollspy-nav` | Active-section underline in the header | S |
| P2 | `feat/motion` | 200ms section fade-up, reduced-motion safe | S |
| P2 | `chore/og-image` | Refresh the OG/social image in the v2 theme | S |
| P2 | `chore/a11y-audit` | Axe + keyboard pass. Verify the gradient-text fallback and diagram text alternatives. | S |

Before merging, also amend spec §6.3. It currently forbids gradients and glow. Record the four allowed uses and the secondary and award accents, so the builder isn't working against the approved spec.
