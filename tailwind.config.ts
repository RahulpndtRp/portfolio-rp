import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Legacy palette, still used by the pre-redesign sections; removed in Task 9.
        ai: {
          blue: '#00D4FF',
          purple: '#6366F1',
          dark: '#0F0F23',
          gray: '#1A1A2E'
        },
        // Phase 2 design tokens.
        bg: '#0B0D12',
        surface: '#12151C',
        'surface-2': '#181C25',
        line: '#232836',
        fg: '#E8EAF0',
        muted: '#9AA3B2',
        accent: {
          DEFAULT: '#22D3EE',
          strong: '#67E8F9',
          ink: '#0B0D12',
        },
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'fade-in': 'fadeIn 0.5s ease-in-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
export default config