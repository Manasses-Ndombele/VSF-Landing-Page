/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          black: '#0D0D0D',
          white: '#F2F2F2',
          gold: '#F2BB13',
          'gold-dark': '#F2A413',
          blue: '#033F73',
        },
        yellow: {
          400: '#F2BB13',
          500: '#F2A413',
          600: '#D8940F',
        },
        gray: {
          800: '#1F1F1F',
          900: '#0F0F0F',
        }
      },
      fontFamily: {
        'sans': ['Poppins', 'system-ui', 'sans-serif'],
        'heading': ['Lato', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(242, 187, 19, 0.3)',
        'glow-lg': '0 0 40px rgba(242, 187, 19, 0.4)',
      },
      backdropBlur: {
        'xs': '2px',
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': {
            boxShadow: '0 0 5px rgba(242, 187, 19, 0.5)',
          },
          '50%': {
            boxShadow: '0 0 20px rgba(242, 187, 19, 0.8), 0 0 30px rgba(242, 187, 19, 0.6)',
          },
        },
      },
      screens: {
        'xs': '475px',
      },
    },
  },
  plugins: [],
};