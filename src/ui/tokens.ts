// v3 "Aurora bento" design tokens (docs/superpowers/specs/2026-12-10-v3-direction.md): the single source for
// tailwind.config.ts and for code that cannot use Tailwind classes (generated OG image, icons, manifest,
// viewport theme-color). Text pairs, including text on a glass tile over the glows, are checked by
// src/ui/contrast.test.ts; the glow and glass values in src/app/globals.css are pinned to these by the same test.
export const colors = {
  bg: '#0B0618',
  // Solid stand-ins for a glass tile on the plain page background (white at 6% over bg, and a step up).
  surface: '#1A1526',
  'surface-2': '#241E31',
  line: {
    DEFAULT: '#302B3B', // decorative hairlines only
    strong: '#9990B0', // control boundaries: >= 3:1 on bg and on glass tiles (WCAG 1.4.11)
  },
  fg: '#FFFFFF',
  muted: '#D4CDE4',
  accent: {
    DEFAULT: '#F9A8D4', // mono labels, links, focus ring
    strong: '#FBCFE8', // hover
    ink: '#0B0618', // text on accent, on the primary gradient and on the warm tile
  },
  'accent-2': {
    DEFAULT: '#C4B5FD',
    strong: '#A78BFA', // large or iconographic elements only
  },
  award: '#FBBF24',
  // The page's three soft radial glows (alpha in `glows` below).
  glow: {
    violet: '#7C3AED',
    pink: '#EC4899',
    cyan: '#06B6D4',
  },
  // Stops of the rainbow gradient: headline second line and big numerals (large text only).
  rainbow: {
    yellow: '#FDE68A',
    pink: '#F472B6',
    violet: '#A78BFA',
    cyan: '#67E8F9',
  },
  // The one warm tile (hackathon wins): amber to pink, with `accent.ink` text.
  warm: {
    from: '#F59E0B',
    to: '#EC4899',
  },
} as const;

/** Glow colours with their peak alpha, as written in globals.css (`#RRGGBBAA`). */
export const glows = [
  { color: colors.glow.violet, alpha: 0x55 / 255 },
  { color: colors.glow.pink, alpha: 0x55 / 255 },
  { color: colors.glow.cyan, alpha: 0x44 / 255 },
] as const;

/** Glass tile: white fill and border alphas (globals.css `.tile`). */
export const glass = { fill: 0.06, border: 0.15 } as const;

export const rainbowGradient = `linear-gradient(90deg, ${colors.rainbow.yellow}, ${colors.rainbow.pink}, ${colors.rainbow.violet}, ${colors.rainbow.cyan})`;

/** Kept for the generated OG image until it is restyled for v3. */
export const signalGradient = rainbowGradient;
