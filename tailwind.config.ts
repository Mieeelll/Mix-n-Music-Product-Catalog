import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      colors: {
        brass: {
          50: '#fef9e7',
          100: '#fcf0c3',
          200: '#f9e08c',
          300: '#f5cc4a',
          400: '#f1b61a',
          500: '#d49b0f',
          600: '#b3780d',
          700: '#8a5a0f',
          800: '#724913',
          900: '#613d14',
        },
        midnight: {
          50: '#f4f6fa',
          100: '#e6eaf2',
          200: '#d1d9e8',
          300: '#b0bed6',
          400: '#899dbf',
          500: '#6b82a8',
          600: '#55698e',
          700: '#455574',
          800: '#3c4960',
          900: '#1a1f2e',
        },
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(26, 31, 46, 0.08), 0 2px 8px -2px rgba(26, 31, 46, 0.06)',
        'card-hover': '0 12px 40px -8px rgba(26, 31, 46, 0.12), 0 4px 16px -4px rgba(26, 31, 46, 0.08)',
      },
    },
  },
  plugins: [],
};
export default config;
