/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0A0A0C',
        charcoal: '#141418',
        gold: '#D4AF37',
        champagne: '#E5C158',
        ivory: '#F5F5F0',
        muted: '#9E9EA8',
        'gold-border': 'rgba(212, 175, 55, 0.25)',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 0 32px rgba(212, 175, 55, 0.16)',
        'gold-strong': '0 12px 40px -10px rgba(212, 175, 55, 0.35)',
        obsidian: '0 24px 64px rgba(0, 0, 0, 0.75)',
      },
    },
  },
  plugins: [],
};
