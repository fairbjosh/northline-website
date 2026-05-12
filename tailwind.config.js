/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A1B4D',
          50: '#E8EBF4',
          100: '#C5CCE3',
          200: '#8A98C7',
          300: '#4F64AC',
          400: '#27387A',
          500: '#0A1B4D',
          600: '#08163E',
          700: '#06112F',
          800: '#040B20',
          900: '#020610'
        },
        gold: {
          DEFAULT: '#C7A343',
          50: '#FAF4E5',
          100: '#F3E5BE',
          200: '#E6CB80',
          300: '#D9B257',
          400: '#C7A343',
          500: '#A88836',
          600: '#856C2A',
          700: '#62511F',
          800: '#3F3414',
          900: '#1C170A'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['"Barlow Condensed"', 'Inter', 'system-ui', 'sans-serif']
      },
      letterSpacing: {
        'wide-2': '0.04em',
        'wider-2': '0.08em'
      },
      boxShadow: {
        'premium': '0 20px 60px -20px rgba(10, 27, 77, 0.35)',
        'gold': '0 10px 40px -10px rgba(199, 163, 67, 0.6)'
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-in': 'slideIn 0.5s ease-out forwards'
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' }
        }
      }
    }
  },
  plugins: []
}
