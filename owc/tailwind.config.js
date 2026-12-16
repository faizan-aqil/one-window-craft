/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#09265c',
        navy2: '#061d4b',
        brand: '#ff7900',
        pale: '#f4f7fd',
        ink: '#102957',
        muted: '#52627f',
        line: '#dce5f4',
      },
      fontFamily: {
        sans: ['Manrope', 'Arial', 'sans-serif'],
      },
      maxWidth: { site: '1440px' },
      boxShadow: {
        card: '0 8px 20px #0a2b5c0e',
        cardHover: '0 15px 28px #0a2b5c15',
        brand: '0 7px 18px #ff790027',
      },
    },
  },
  plugins: [],
}
