import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './content/**/*.{mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f4f7ff',
          100: '#e2e9ff',
          200: '#c1d2ff',
          300: '#98b3ff',
          400: '#6a8cff',
          500: '#3f66ff',
          600: '#2d49d6',
          700: '#2436ad',
          800: '#1f2e8a',
          900: '#1a266f'
        },
        ink: '#0f172a'
      },
      fontFamily: {
        cairo: ['var(--font-cairo)', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 10px 30px rgba(15, 23, 42, 0.08)'
      }
    }
  },
  plugins: [require('@tailwindcss/typography')]
};

export default config;
