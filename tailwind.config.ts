import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './data/**/*.ts'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#0E2236', soft: '#18324C', deep: '#081624' }, // deep architectural ink
        ivory: '#F8F6F1', // primary limestone paper
        charcoal: '#22282C', // crisp body ink
        sandstone: '#D9C6AB',
        beige: '#EFECE5', // warm architectural limestone surface
        mist: '#E6E4DF',
        terracotta: { DEFAULT: '#B66C4E', deep: '#9A5439' }, // laterite earth accent
        gold: '#C2A36B', // muted antique brass on navy
      },
      fontFamily: {
        display: ['"Rupee Serif"', 'var(--font-gilda)', 'Georgia', 'Mukta', 'serif'],
        sans: ['"Rupee Sans"', 'var(--font-manrope)', '"Segoe UI"', 'Mukta', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // One scale for the whole site.
        hero: ['clamp(2.75rem, 5.55vw, 5.8rem)', { lineHeight: '1.04', letterSpacing: '-0.02em' }],
        h1: ['clamp(2.375rem, 5vw, 5rem)', { lineHeight: '1.08', letterSpacing: '-0.018em' }],
        h2: ['clamp(2rem, 3.7vw, 3.625rem)', { lineHeight: '1.12', letterSpacing: '-0.014em' }],
        h3: ['clamp(1.375rem, 1.75vw, 1.75rem)', { lineHeight: '1.25', letterSpacing: '-0.006em' }],
        lead: ['clamp(1.0625rem, 1.3vw, 1.25rem)', { lineHeight: '1.65' }],
        small: ['0.9375rem', { lineHeight: '1.55' }],
      },
      spacing: { gutter: 'var(--gutter)', section: 'var(--section)' },
      maxWidth: { page: '1600px', text: '38rem' },
      borderRadius: { DEFAULT: '2px' },
      transitionTimingFunction: { calm: 'cubic-bezier(0.22, 0.61, 0.36, 1)' },
      transitionDuration: { DEFAULT: '250ms' },
    },
  },
  plugins: [],
};
export default config;
