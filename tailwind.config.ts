import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  darkMode: 'selector',
  safelist: ['dark'],
  plugins: [],
} as Config

export default config
