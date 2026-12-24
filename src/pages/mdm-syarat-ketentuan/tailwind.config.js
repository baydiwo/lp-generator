/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require('../../../tailwind.config.js')],
  content: ['./**/*.html'],
  corePlugins: {
    container: false,
  },
  theme: {
    extend: {
      colors: {
        mdm: {
          navy950: '#07143F',
          navy900: '#0B1B50',
          navy800: '#102A68',
          blue700: '#0758B8',
          blue: '#1474E0',
          blue500: '#1689ED',
          cyan: '#54DFFF',
          gold: '#FAC602',
          yellow300: '#FFD83D',
          orange600: '#D97900',
          green: '#53CE17',
          slate: '#40436C',
          paper: '#F2F7FF',
        },
      },
      fontFamily: {
        display: ['"Lilita One"', '"Arial Rounded MT Bold"', '"Trebuchet MS"', 'sans-serif'],
        body: ['"Nunito"', '"Nunito Variable"', '"Segoe UI"', 'system-ui', 'sans-serif'],
        sans: ['"Nunito"', '"Nunito Variable"', '"Segoe UI"', 'system-ui', 'sans-serif'],
      },
    },
  },
};
