
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        forest: '#0f3d2e',
        leaf: '#21ba72',
        lime: '#a3e635',
        sky: '#cffafe',
        cream: '#fafaf7',
        darkbg: '#111315'
      },
      boxShadow: { elev: '0 10px 30px -12px rgba(0,0,0,0.25)' },
      borderRadius: { pill: '999px' }
    }
  },
  plugins: [],
}
