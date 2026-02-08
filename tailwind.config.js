/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f0f5f1',
          100: '#dce8de',
          200: '#b8d1bc',
          300: '#8db894',
          400: '#6a9e72',
          500: '#4a7d52',
          600: '#3a6341',
          700: '#2e4f34',
          800: '#1a3a2a',
          900: '#0f2518',
        },
        sage: {
          50: '#f4f7f2',
          100: '#e8efe4',
          200: '#d1dfca',
          300: '#b3c9a8',
          400: '#8fb082',
          500: '#7c9a6e',
          600: '#627d56',
          700: '#4d6244',
          800: '#3f4f38',
          900: '#35422f',
        },
        gold: {
          50: '#fdf9ed',
          100: '#f9efd0',
          200: '#f2dc9e',
          300: '#eac56a',
          400: '#e3af42',
          500: '#c9a84c',
          600: '#b08425',
          700: '#926321',
          800: '#784f22',
          900: '#644120',
        },
        cream: {
          50: '#fefdfb',
          100: '#faf6ee',
          200: '#f5f0e8',
          300: '#ede4d3',
          400: '#e0d1b8',
          500: '#d1bc9a',
        },
        earth: {
          50: '#f7f3f0',
          100: '#ede5de',
          200: '#dccabc',
          300: '#c5a68f',
          400: '#b28a6d',
          500: '#a17455',
          600: '#8a5d43',
          700: '#5c4033',
          800: '#4a342a',
          900: '#3d2c24',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'scale-in': 'scaleIn 1.2s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
}
