// "Midnight Signal" design tokens (spec §6.3a): the single source for tailwind.config.ts and for
// code that cannot use Tailwind classes (generated OG image, icons, manifest, viewport theme-color).
// Text pairs are checked by src/ui/contrast.test.ts.
export const colors = {
  bg: '#0B1020',
  surface: '#121A2E',
  'surface-2': '#182238',
  line: {
    DEFAULT: '#24304D', // decorative hairlines only
    strong: '#59668B', // control boundaries: >= 3:1 on bg and surface (WCAG 1.4.11)
  },
  fg: '#E6EAF2',
  muted: '#9AA6BF',
  accent: {
    DEFAULT: '#22D3EE',
    strong: '#67E8F9', // hover
    ink: '#0B1020', // text on accent
  },
  'accent-2': {
    DEFAULT: '#A5B4FC', // eyebrows, tags, timeline nodes
    strong: '#818CF8', // large or iconographic elements only
  },
  award: '#FBBF24', // reserved for the two hackathon wins
} as const;

/** The one gradient (spec §6.3a). */
export const signalGradient = `linear-gradient(135deg, ${colors.accent.DEFAULT}, ${colors['accent-2'].strong})`;
