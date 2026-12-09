import type { Config } from 'tailwindcss'
import defaultTheme from 'tailwindcss/defaultTheme'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  // The gradient utilities in globals.css are defined once for the v2 theme and
  // used by later sections; keep them in the build even before their first use.
  safelist: ['text-gradient', 'ring-gradient', 'hairline-gradient', 'glow-accent'],
  theme: {
    extend: {
      // "Midnight Signal" (spec §6.3a). Text pairs are checked by src/ui/contrast.test.ts.
      colors: {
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
      },
      fontFamily: {
        display: ['var(--font-display)', 'var(--font-inter)', ...defaultTheme.fontFamily.sans],
      },
    },
  },
  plugins: [],
}
export default config
