/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#08090d',
          900: '#0d1117',
          850: '#121722',
          800: '#171d2a',
          700: '#242b3a'
        }
      },
      boxShadow: {
        panel: '0 18px 60px rgba(0, 0, 0, 0.28)'
      }
    }
  },
  plugins: []
};
