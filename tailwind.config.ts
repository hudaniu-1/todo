import type { Config } from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--bg) / <alpha-value>)',
        fg: 'rgb(var(--fg) / <alpha-value>)',
        card: 'rgb(var(--card) / <alpha-value>)',
        border: 'rgb(var(--border) / <alpha-value>)',
      },
      backgroundImage: {
        accent: 'linear-gradient(135deg, #7c3aed 0%, #06b6d4 50%, #22c55e 100%)',
      },
      boxShadow: {
        glow: '0 0 0 1px rgb(var(--border) / 0.6), 0 10px 30px rgb(0 0 0 / 0.35)',
      },
    },
  },
  plugins: [],
} satisfies Config;

