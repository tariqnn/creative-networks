import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./components/**/*.{ts,tsx}', './app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F3EDE3',
        paper: '#FAF7F1',
        ink: '#0B0B0B',
        lime: { DEFAULT: '#C6FF00', ink: '#405300' },
      },
      fontFamily: { heading: ['var(--heading)'], body: ['var(--body)'] },
    },
  },
  plugins: [],
}
export default config
