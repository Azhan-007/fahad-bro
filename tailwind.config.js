/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pearl: '#FCFBF8',
        royal: {
          DEFAULT: '#141A15',
          light: '#3A423A'
        },
        gold: {
          light: '#F7E6EB',
          DEFAULT: '#D98A9B',
          dark: '#A85E71',
        },
        silver: '#E5E7EB',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
        arabic: ['"Amiri"', 'serif'],
      },
      letterSpacing: {
        widest: '.25em',
        mega: '.4em'
      },
      backgroundImage: {
        'sunlight-glow': 'radial-gradient(circle at top center, rgba(255, 182, 193, 0.3) 0%, rgba(252, 251, 248, 0) 70%)',
        'gold-glow-light': 'radial-gradient(circle at center, rgba(255, 182, 193, 0.3) 0%, rgba(252, 251, 248, 0) 70%)',
        'emerald-glow-light': 'radial-gradient(circle at center, rgba(2, 44, 34, 0.08) 0%, rgba(252, 251, 248, 0) 70%)',
      }
    },
  },
  plugins: [],
}
