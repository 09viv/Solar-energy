/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#146B45',
          'green-dark': '#0F5335',
          'green-light': '#E9F3EE',
          yellow: '#FFC928',
          'yellow-hover': '#F2B80C',
          dark: '#14231C',
          bg: '#F8FAF7',
          white: '#FFFFFF',
          text: '#26352D',
          muted: '#718078',
          border: '#DCE5DF',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(20, 35, 28, 0.08)',
        card: '0 4px 20px -2px rgba(20, 35, 28, 0.06)',
        elevated: '0 24px 48px -12px rgba(20, 35, 28, 0.14)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.55s ease-out forwards',
        'fade-in': 'fadeIn 0.35s ease-out forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
