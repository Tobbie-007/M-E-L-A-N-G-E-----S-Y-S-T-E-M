/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './components/ui/**/*.{js,ts,jsx,tsx,mdx}',
    './components/checkout/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'montserrat': ['Montserrat', 'sans-serif'],
        'sora': ['Sora', 'sans-serif'],
      },
      colors: {
        'nutmeg': '#673400',
        'gold': '#FFD700',
        'forest': '#4CAF50',
        'terracotta': {
          50: '#FCF8F5',
          100: '#F0EAE6',
        }
      },
      backgroundImage: {
        'terracotta-gradient': 'linear-gradient(135deg, #FCF8F5 0%, #F0EAE6 100%)',
      }
    },
  },
  plugins: [],
}
