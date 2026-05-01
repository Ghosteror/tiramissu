import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red:   '#E8401C',
          cream: '#FDF0EC',
          dark:  '#0D1F1C',
          beige: '#F5E6DF',
          white: '#FFFFFF',
        },
      },
      fontFamily: {
        sans: ['var(--font-unbounded)', 'sans-serif'],
        body: ['var(--font-nunito)', 'sans-serif'],
      },
      borderRadius: {
        pill: '9999px',
        card: '20px',
      },
      letterSpacing: {
        tight2: '-0.05em',
        tight3: '-0.07em',
      },
    },
  },
  plugins: [],
}
export default config
