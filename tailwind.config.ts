import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'farm-green': '#2d5016',
        'farm-light-green': '#4a7c2a',
        'farm-cream': '#f5f1e8',
        'farm-brown': '#8b6f47',
        'farm-light-brown': '#d4c4a8',
      },
    },
  },
  plugins: [],
}
export default config

