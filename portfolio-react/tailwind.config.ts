import type { Config } from 'tailwindcss'

// As cores apontam para variáveis CSS (src/index.css), então tema claro/escuro
// funciona sem variantes dark:. Os breakpoints espelham o design original.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    screens: { md: '760px', lg: '900px', xl: '1100px' },
    extend: {
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        ink: 'var(--ink)',
        'ink-2': 'var(--ink-2)',
        line: 'var(--line)',
        accent: 'var(--accent)',
        'on-accent': 'var(--on-accent)',
        ok: 'var(--ok)',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', '"Arial Narrow"', 'system-ui', 'sans-serif'],
        body: ['Geist', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      borderRadius: { DEFAULT: '3px' },
      keyframes: {
        pingSoft: {
          '0%': { boxShadow: '0 0 0 0 color-mix(in srgb, var(--ok) 55%, transparent)' },
          '70%, 100%': { boxShadow: '0 0 0 .55rem transparent' },
        },
      },
      animation: { 'ping-soft': 'pingSoft 2.4s infinite' },
    },
  },
  plugins: [],
} satisfies Config
