import type { Config } from 'tailwindcss'
import defaultTheme from 'tailwindcss/defaultTheme'
import { colors } from './src/ui/tokens'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // v3 "Aurora bento", defined in src/ui/tokens.ts.
      colors,
      fontFamily: {
        // Sora for display and body; JetBrains Mono for small uppercase labels (next/font variables on <html>).
        sans: ['var(--font-sora)', ...defaultTheme.fontFamily.sans],
        display: ['var(--font-sora)', ...defaultTheme.fontFamily.sans],
        mono: ['var(--font-mono)', ...defaultTheme.fontFamily.mono],
      },
      borderRadius: {
        tile: '28px',
      },
    },
  },
  plugins: [],
}
export default config
