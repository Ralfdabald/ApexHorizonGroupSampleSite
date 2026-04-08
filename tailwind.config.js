/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: '#050505',
        moss: '#2A2A2A',
        clay: '#FF6700',
        cream: '#EAEAEA',
      },
      fontFamily: {
        sans: ['"Playfair Display"', 'serif'],
        heading: ['Syne', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
