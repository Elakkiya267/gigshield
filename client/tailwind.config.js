export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: { 50:'#fff7ed', 400:'#fb923c', 500:'#f97316', 600:'#ea580c' },
        dark: { 500:'#2e2e40', 600:'#242433', 700:'#1a1a24', 800:'#111118', 900:'#0a0a0f' }
      },
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
      }
    }
  },
  plugins: []
}

