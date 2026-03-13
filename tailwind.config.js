/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cormorant: ['"Cormorant Garamond"', 'serif'],
        dm: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        cream:    '#FAF7F2',
        warm:     '#FFFDF9',
        deep:     '#1A1410',
        brown:    '#3D2B1F',
        gold:     '#C9973A',
        'gold-light': '#E8C47A',
        'gold-pale':  '#F5E6C4',
        blush:    '#E8D5C4',
        rose:     '#D4857A',
        muted:    '#8A7A72',
        ink:      '#2C1F17',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        heartPop: {
          '0%,100%': { transform: 'scale(1)' },
          '50%':     { transform: 'scale(1.45)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
        spin: {
          to: { transform: 'rotate(360deg)' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up':   'fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) both',
        'heart-pop': 'heartPop 0.25s ease-out',
        'shimmer':   'shimmer 1.6s linear infinite',
        'spin-slow': 'spin 0.9s linear infinite',
        'marquee':   'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
}
