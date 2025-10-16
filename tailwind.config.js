/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        parchment: 'var(--parchment)',
        ink: 'var(--ink)',
        stone: 'var(--stone)',
        fog: 'var(--fog)',
        terra: 'var(--terra)',
      },
      fontFamily: {
        canela: ['var(--font-canela)', 'serif'],
        satoshi: ['var(--font-satoshi)', 'system-ui', 'sans-serif'],
        'ibm-plex-mono': ['var(--font-ibm-plex-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
}
