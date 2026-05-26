/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'brand-dark':   '#1a1a1a',
        'brand-orange': '#8B1A1A',
        'brand-cream':  '#f5f5f5',
        'brand-brown':  '#8b4513',
      },
      fontFamily: {
        bungee:  ['Bungee', 'cursive'],
        manrope: ['Manrope', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
