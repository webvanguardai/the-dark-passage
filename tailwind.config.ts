import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['var(--font-inter)', 'Inter', 'sans-serif'],
        cinzel: ['Cinzel', 'serif'],
      },
      colors: {
        blood: {
          dark: '#8B0000',
          bright: '#FF0000',
        },
        smoke: '#C0C0C0',
        void: '#050505',
      },
      animation: {
        flicker: 'flicker 4s infinite',
        'pulse-red': 'pulse-red 2s infinite',
      },
    },
  },
  plugins: [],
}

export default config
