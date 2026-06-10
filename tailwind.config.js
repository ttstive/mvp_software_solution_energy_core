/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ec: {
          bg:       '#0a0a0b',
          surface:  '#111114',
          elevated: '#18181c',
          border:   '#27272a',
          amber:    '#f59e0b',
          amberL:   '#fbbf24',
          success:  '#4ade80',
          warning:  '#fb923c',
          critical: '#f87171',
          text:     '#f4f4f5',
          text2:    '#a1a1aa',
          text3:    '#52525b',
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
    },
  },
  plugins: [],
}
