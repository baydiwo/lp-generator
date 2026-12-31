/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require('../../../tailwind.config.js')],
  content: ['./**/*.html'],
  theme: {
    extend: {
      colors: {
        rima: {
          primary: '#B0638B',
          rose: '#C27BA0',
          'rose-deep': '#8A4569',
          blush: '#FADADD',
          cream: '#FFF9FA',
          parchment: '#FCF5F2',
          nude: '#EED5C2',
          sage: '#7E9F82',
          'sage-soft': '#E9F0E8',
          gold: '#C69C6D',
          'gold-soft': '#FAF1E4',
          charcoal: '#3C3C3C',
          muted: '#6E5D62',
          border: '#EAD6DC',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        paper: '0 10px 30px -18px rgba(138, 69, 105, 0.28)',
        card: '0 1px 2px rgba(60, 60, 60, 0.04)',
      },
    },
  },
};
