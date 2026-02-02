/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#fff7f9',
          100: '#fdeef3',
          200: '#f9d7e3',
          300: '#f3b6cc',
          400: '#eb88ab',
          500: '#df5c8a',
          600: '#c93a6c',
          700: '#a62c55',
          800: '#842546',
          900: '#6c223b'
        }
      }
    }
  },
  plugins: []
};
