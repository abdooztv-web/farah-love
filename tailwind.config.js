/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./pages/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        sea: {
          50:  '#f0faf7',
          100: '#d0f0e8',
          200: '#a1e0d1',
          300: '#5ec9b5',
          400: '#2aaf97',
          500: '#1a927d',
          600: '#147464',
          700: '#115c50',
          800: '#0e4840',
          900: '#0a3530',
        },
        green: {
          50:  '#f2faf0',
          100: '#dcf0d8',
          200: '#b5e0ac',
          300: '#7dc971',
          400: '#4eb343',
          500: '#359530',
          600: '#267825',
          700: '#1d5f1c',
          800: '#164a15',
          900: '#103810',
        },
      },
      fontFamily: {
        script: ['"Dancing Script"', 'cursive'],
        sans:   ['"Nunito"', 'sans-serif'],
      },
      keyframes: {
        heartbeat: {
          '0%, 100%': { transform: 'scale(1)' },
          '14%':      { transform: 'scale(1.15)' },
          '28%':      { transform: 'scale(1)' },
          '42%':      { transform: 'scale(1.1)' },
          '70%':      { transform: 'scale(1)' },
        },
        floatUp: {
          '0%':   { transform: 'translateY(0) rotate(0deg)', opacity: '0.9' },
          '100%': { transform: 'translateY(-100vh) rotate(20deg)', opacity: '0' },
        },
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        wave: {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%':      { transform: 'translateX(-25px)' },
        },
      },
      animation: {
        heartbeat: 'heartbeat 1.4s ease-in-out infinite',
        floatUp:   'floatUp linear infinite',
        fadeIn:    'fadeIn 0.8s ease-out forwards',
        shimmer:   'shimmer 3s linear infinite',
        wave:      'wave 8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
