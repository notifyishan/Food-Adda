/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF6B35',
          light: '#FF8A5B',
          dark: '#E85A24',
        },
        secondary: {
          DEFAULT: '#0D9488',
          light: '#14B8A6',
          dark: '#0F766E',
        },
        background: {
          DEFAULT: '#0F0F1A',
          paper: '#16162A',
        },
      },
      fontFamily: {
        'sans': ['Poppins', 'sans-serif'],
        'display': ['Pacifico', 'cursive'],
      },
    },
  },
  plugins: [],
}
