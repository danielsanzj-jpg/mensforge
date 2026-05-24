/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
        space: ['Space Grotesk', 'sans-serif'],
      },
      colors: {
        bg: '#080a0f',
        bg2: '#0d1018',
        surface: '#161b28',
        surface2: '#1c2233',
        accent: '#3b82f6',
        accent2: '#60a5fa',
      },
    },
  },
  plugins: [],
}
