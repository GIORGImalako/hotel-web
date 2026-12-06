/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: 'rgb(var(--color-bg-primary) / <alpha-value>)',
        charcoal: 'rgb(var(--color-bg-surface) / <alpha-value>)',
        gold: 'rgb(var(--color-accent-gold) / <alpha-value>)',
        champagne: 'rgb(var(--color-accent-champagne) / <alpha-value>)',
        ivory: 'rgb(var(--color-text-primary) / <alpha-value>)',
        muted: 'rgb(var(--color-text-muted) / <alpha-value>)',
        'photo-ink': '#F5F5F0',
        'photo-muted': '#D7D2C8',
        'status-error': 'rgb(var(--color-status-error) / <alpha-value>)',
        'gold-border': 'var(--border-gold)',
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Noto Serif Georgian"', 'Georgia', 'serif'],
        sans: [
          '"Plus Jakarta Sans"',
          '"Noto Sans Georgian"',
          '"Manrope"',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
      },
      boxShadow: {
        gold: 'var(--shadow-gold)',
        'gold-strong': 'var(--shadow-gold-strong)',
        obsidian: 'var(--shadow-elevated)',
      },
    },
  },
  plugins: [],
};
