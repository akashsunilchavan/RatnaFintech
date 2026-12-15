import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#0B1F44', 900: '#071430', 800: '#0B1F44', 700: '#142C5C', 100: '#E6EBF5' },
        gold: { DEFAULT: '#C9A227', 400: '#E3BE4B', 500: '#C9A227', 600: '#A8861C', 50: '#FBF6E4' },
      },
      fontFamily: {
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      animation: {
        marquee: 'marquee 90s linear infinite',
        'marquee-slow': 'marquee 45s linear infinite reverse',
        float: 'float 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config
