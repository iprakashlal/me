/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0097A7',
        'primary-dark': '#006064',
        secondary: '#292f54',
        accent: '#c3c3c3',
        surface: '#f8f0ee',
        'surface-light': '#fbfbfb',
        background: '#ecf0f1',
      },
      fontFamily: {
        quicksand: ['Quicksand', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
