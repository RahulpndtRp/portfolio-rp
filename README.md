# Rahul Pandey — Portfolio

Source of [www.rahulpandey.xyz](https://www.rahulpandey.xyz): the portfolio of Rahul Pandey, Data Scientist (Generative & Agentic AI).

The site uses the v3 "Aurora bento" look: a dark `#0B0618` page with soft violet, pink and cyan glows, glass tiles, a rainbow gradient for the headline and big numbers, and one warm amber-to-pink tile for the hackathon wins. Every fact on the site comes from the current resume.

| Route | What it shows |
| --- | --- |
| `/` | One bento grid with little text: hero and photo, a numbers row with the hackathon wins, six "What I know" tiles, a compact proof list (each row links to its detail page), the career tile and the contact form. |
| `/experience` | The full career: each role with every project (product overview, key numbers, all resume bullets behind an "All N points" disclosure, stack), then education, certifications and wins, technical skills and open source. A sticky "On this page" nav on desktop. Projects without a case study (Video Ready Revamp, Tata Play OTT Support POD) are linked from the home page to their entry here. |
| `/work/<slug>` | Four case studies: results, problem and result, a "How it works" flow diagram, every bullet and the stack, with links back to the home proof list and to the project on `/experience`. |

## Stack

- [Next.js](https://nextjs.org) 16 (App Router, statically prerendered) and React 19
- TypeScript
- Tailwind CSS 3.4, with the design tokens in `tailwind.config.ts` and `src/ui/tokens.ts`
- `next/font` (Sora for display and body, JetBrains Mono for small labels) and `lucide-react` icons; the generated share image and icons use Sora from `@fontsource/sora`
- No animation library. The only motion is CSS: colour transitions, plus a gentle scroll-driven rise (12px, no fade, so text keeps full contrast) that runs only in browsers that support it and is turned off under `prefers-reduced-motion`.
- Vitest (unit tests), `node:test` (checks on the built HTML), Playwright with axe-core (end-to-end and accessibility tests)
- Hosted on Vercel, with `@vercel/analytics`

## Getting started

You need Node.js 22 (see `engines` in `package.json`).

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (static prerender of every route) |
| `npm run start` | Serves the production build |
| `npm run lint` | ESLint (`eslint-config-next`) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Runs `test:unit`, then `test:html` |
| `npm run test:unit` | Vitest: the content model, selectors, the contact form logic, colour contrast |
| `npm run test:html` | `node:test` checks on the built HTML in `.next/` and a scan of `src/` for banned claims. Run `npm run build` first. |
| `npm run test:e2e` | Playwright against `next start` on port 3300: navigation, keyboard use, the contact form (Formspree is always stubbed), no horizontal overflow, and axe. Uses the installed Google Chrome (`channel: 'chrome'`). Run `npm run build` first. |
| `npm run check:bundle` | Adds up the gzip size of the home page's JavaScript and fails if it is over 160 KiB (a regression guard: React and Next alone are about 134 kB; `BUNDLE_BUDGET_BYTES` overrides it). Run `npm run build` first. |

A full check before a merge:

```bash
npm run build && npm test && npm run lint && npm run typecheck && npm run test:e2e && npm run check:bundle
```

## Editing content

All the facts live in one file, **`src/content/profile.ts`**: name, titles, summary, roles and their projects, case-study stories, metrics, diagrams, skills, awards, certifications, education, open-source repos and the capability pillars. The types are in `src/content/types.ts`. Derived views, such as the at-a-glance tiles, the core stack and the case-study order, are in `src/content/selectors.ts`.

- Copy numbers and their qualifiers exactly as the resume has them. `src/content/profile.test.ts` checks every number in the copy against the resume text.
- A project becomes a case study when it has a `caseStudySlug`, a `story` (problem, what was built, result) and a `pillar`. Its page is generated at build time, and any other `/work/*` path returns a 404.
- `tests/content.test.mjs` makes `npm test` fail if `src/` contains banned claims (for example "Top 1%" or a phone number).

## Resume

The PDF is `public/resume.pdf`. The site links to it as `/Rahul_Pandey_Resume.pdf`, a rewrite in `next.config.mjs` that serves the same file. Both URLs send `Content-Disposition: attachment; filename="Rahul_Pandey_Resume.pdf"`, so the download always has that name, and old links to `/resume.pdf` keep working. To update the resume, replace `public/resume.pdf`.

## Contact form

The form posts JSON to Formspree (`https://formspree.io/f/xrbkgagq`, in `src/lib/contact.ts`) with `Accept: application/json`. It needs no server code and no secrets. It validates on the client and includes Formspree's `_gotcha` honeypot field. If sending fails, it keeps the message and offers a `mailto:` link with the message filled in. The e2e tests stub every Formspree request, so tests never send a real message.

## Deploy

Deployed on Vercel, which runs `npm run build`. The canonical origin is fixed at `https://www.rahulpandey.xyz` in `src/content/profile.ts` (`siteUrl`), so canonical links, `og:url`, the sitemap and the share images always point to the custom domain, including on preview deployments. Analytics are on only for Vercel builds; turn on Web Analytics in the Vercel dashboard.

Generated at build time from the App Router file conventions: the Open Graph image, the favicon and Apple icon, `sitemap.xml`, `robots.txt` and the web manifest.

## License

MIT. See [LICENSE](LICENSE).
