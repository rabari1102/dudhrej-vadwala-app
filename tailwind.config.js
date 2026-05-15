/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        temple: {
          50: '#fef5f0',
          100: '#fde8de',
          200: '#fad4c2',
          300: '#f7b5a0',
          400: '#f28b73',
          500: '#e8614a',
          600: '#d94a35',
          700: '#b83a2a',
          800: '#963126',
          900: '#7a2a23',
          950: '#431410',
        },
        gold: {
          50: '#fef9f0',
          100: '#fef3e0',
          200: '#fce4c0',
          300: '#f9d0a0',
          400: '#f5b860',
          500: '#f0a020',
          600: '#d88a18',
          700: '#b36d14',
          800: '#905614',
          900: '#764612',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Crimson Text', 'serif'],
        gujarati: ['Noto Sans Gujarati', 'Shruti', 'sans-serif'],
      },
      animation: {
        fadeInUp: 'fadeInUp 0.6s ease-out',
        fadeIn: 'fadeIn 0.6s ease-out',
      },
      keyframes: {
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
