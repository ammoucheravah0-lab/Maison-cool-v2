import type { Config } from 'tailwindcss';

// Palette extraite du logo : bleu marine (maison), bleu vif/cyan (balai, étoiles), vert feuille (éco).
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#EFF8FF', 100: '#DBEFFE', 200: '#BFE3FE', 300: '#8FD0FC', 400: '#38B6FA',
          500: '#1E90FF', 600: '#0F6FDB', 700: '#0B55B0', 800: '#0B3F85', 900: '#0A2C5E', 950: '#071D40',
        },
        leaf: {
          50: '#F3FBE8', 100: '#E2F6C6', 300: '#A8E04D', 400: '#8CD600', 500: '#5CB615', 600: '#3F9A1F', 700: '#2F7A1A',
        },
        ink: '#0A2C5E',
        mist: '#F5FAFF',
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      boxShadow: { soft: '0 10px 40px -12px rgba(11,63,133,.25)' },
    },
  },
  plugins: [],
};
export default config;
