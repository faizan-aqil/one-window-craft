/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#09265c',
        brand: '#ff7900',
        'brand-dark': '#e56d00',
        muted: '#52627f',
        line: '#edf1f8',
        soft: '#f7f9fd',
      },
      fontFamily: {
        sans: ['Manrope', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        card: '0 8px 20px rgba(10, 43, 92, 0.055)',
        'card-hover': '0 15px 28px rgba(10, 43, 92, 0.085)',
        brand: '0 7px 18px rgba(255, 121, 0, 0.15)',
      },
      borderRadius: {
        card: '15px',
        btn: '13px',
      },
    },
  },
  plugins: [],
}
