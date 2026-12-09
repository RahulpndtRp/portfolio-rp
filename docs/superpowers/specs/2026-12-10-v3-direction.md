# v3 direction: "Aurora bento" (owner-approved 2026-12-10)

Supersedes §6.3a's visual theme and the home-page structure. The owner found v2 "boring, a lot of information", chose mockup **B layout + C colours**, then asked that projects not dominate ("I am a hardcore data scientist and I have knowledge on most things"), approved the breadth-first mockup with "go ahead", and asked for elaborated detail on separate routes so the home page is not cluttered.

Reference mockup (approved look and content density): `docs/superpowers/specs/mockups/v3-home-mock.html`.

## Look
- Background `#0B0618` with three soft radial glows (violet `#7C3AED`, pink `#EC4899`, cyan `#06B6D4`).
- Glass tiles: `rgba(255,255,255,.06)` fill, 1px `rgba(255,255,255,.15)` border, radius 28px, backdrop blur.
- Rainbow gradient `linear-gradient(90deg,#FDE68A,#F472B6,#A78BFA,#67E8F9)` for the headline's second line and big numerals.
- Primary button: pink→violet gradient pill with dark text or white text that passes AA; secondary: glass pill.
- One warm tile (amber→pink) reserved for the hackathon wins.
- Fonts: Sora (display + body), JetBrains Mono (small uppercase labels).
- Text must meet WCAG AA on its actual background; glass tiles must keep body text ≥ 4.5:1.

## Home page (`/`) — one bento grid, little text
1. Hero tile: label "DATA SCIENTIST @ ACCENTURE · 5+ YEARS"; h1 "Data Scientist. / Full stack of AI."; one sentence; Download résumé + Say hello. Photo tile beside it.
2. Numbers row: 4 tiles. Broad, not all from two projects: `5+` years, `6` certifications or similar derived counts, plus the strongest resume metrics; the 2× hackathon tile stays.
3. **What I know** (the main section): six expertise tiles built from the resume's skill groups — Machine Learning; Deep Learning & NLP; Generative AI & LLMs; Agentic AI; MLOps & Cloud; Data & Vector DBs (NVIDIA tech may be a seventh or folded in). Each: mono label, a 2–4 word plain-English title, one line of tools. Links to `/skills` are not needed; "full list in résumé".
4. Proof · selected work: a compact list (name + one result), every row linking to a detail page. Include the classic-ML projects so breadth shows.
5. Career tile (two employers, years) linking to `/experience`; certifications line; Contact tile/section with the existing form.

## Detail routes (so the home page stays light)
- `/experience`: the full career — each role with every project and all resume bullets, tech, and education as a separate block (education is not experience).
- `/work/[slug]`: existing four case studies, restyled to v3; add simple detail pages for the two remaining projects if content allows (no invented facts).
- Header nav: Work · Experience · Contact + Résumé button.

## Unchanged rules
Every fact from `resume-2026-12-09.txt`; numbers/qualifiers exact; no phone; resume at `/Rahul_Pandey_Resume.pdf`; contact form behaviour; SEO routes; accessibility (one h1, focus rings, reduced motion, 360px no overflow); tests stay meaningful — update tests whose structure assumptions change, never weaken fact checks.
