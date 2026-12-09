import type { Config } from 'tailwindcss';

// Design system « Prestige » : bleu nuit + or champagne, avec les bleus et le vert du logo en accents.
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        night: '#06142F',
        ink: '#0A2C5E',
        pearl: '#F6F8FC',
        brand: {
          50: '#EFF8FF', 100: '#DBEFFE', 200: '#BFE3FE', 300: '#8FD0FC', 400: '#38B6FA',
          500: '#1E90FF', 600: '#0F6FDB', 700: '#0B55B0', 800: '#0B3F85', 900: '#0A2C5E', 950: '#071D40',
        },
        gold: { 50: '#FBF7EC', 200: '#EEDFB8', 300: '#E3CB8C', 400: '#D4B26A', 500: '#C09A4B', 600: '#9C7B34' },
        leaf: { 50: '#F3FBE8', 100: '#E2F6C6', 400: '#8CD600', 500: '#5CB615', 600: '#3F9A1F', 700: '#2F7A1A' },
      },
      fontFamily: {
        display: ['"Fraunces Variable"', 'Georgia', 'serif'],
        sans: ['"Manrope Variable"', 'system-ui', 'sans-serif'],
      },
      boxShadow: { soft: '0 18px 50px -18px rgba(6,20,47,.28)', gold: '0 10px 30px -10px rgba(192,154,75,.55)' },
      keyframes: {
        fadeUp: { from: { opacity: '0', transform: 'translateY(18px)' }, to: { opacity: '1', transform: 'none' } },
        zoomSlow: { from: { transform: 'scale(1.06)' }, to: { transform: 'scale(1)' } },
        twinkle: { '0%,100%': { opacity: '.35', transform: 'scale(.9)' }, '50%': { opacity: '1', transform: 'scale(1.08)' } },
      },
      animation: {
        'fade-up': 'fadeUp .9s cubic-bezier(.2,.7,.2,1) both',
        'zoom-slow': 'zoomSlow 18s ease-out both',
        twinkle: 'twinkle 3.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
export default config;
