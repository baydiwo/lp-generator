/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require('../../../tailwind.config.js')],
  content: ['./**/*.html'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f1f7f4',
          100: '#dcebe3',
          200: '#bad7c8',
          300: '#a9c5ad',
          400: '#5e9b80',
          500: '#2d7a5e',
          600: '#145b45',
          700: '#104937',
          800: '#0d3a2c',
          900: '#092b20',
          950: '#051a13',
          DEFAULT: '#145B45',
          light: '#A9C5AD',
          dark: '#0D3A2C',
        },
        accent: {
          light: '#FDE6A8',
          DEFAULT: '#F4B942',
          dark: '#D99B20',
        },
        surface: {
          DEFAULT: '#FAF8F1',
          card: '#FFFFFF',
          elevated: '#F3EFE2',
          border: '#A9C5AD',
          muted: '#4B6358',
        },
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #FAF8F1 0%, #F1F7F4 55%, #FAF8F1 100%)',
        'brand-gradient': 'linear-gradient(135deg, #145B45 0%, #1E7459 55%, #145B45 100%)',
        'accent-gradient': 'linear-gradient(135deg, #D99B20 0%, #F4B942 50%, #F7CA68 100%)',
        'brand-glow': 'radial-gradient(circle at 50% 30%, rgba(169, 197, 173, 0.28), transparent 60%)',
      },
      boxShadow: {
        'soft': '0 20px 60px rgba(20, 91, 69, 0.08)',
        'brand': '0 10px 30px rgba(20, 91, 69, 0.16)',
        'brand-strong': '0 14px 36px rgba(20, 91, 69, 0.28)',
        'accent': '0 10px 28px rgba(244, 185, 66, 0.28)',
        'accent-strong': '0 14px 38px rgba(244, 185, 66, 0.42)',
        'card-glow': '0 10px 30px -10px rgba(20, 91, 69, 0.12), 0 0 0 1px rgba(169, 197, 173, 0.35)',
      },
    },
  },
};
