/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF9F2',
        ink: '#201A17',
        coral: '#FF6B5E',
        peach: '#FFB59E',
        mint: '#7BD3B6',
        butter: '#FFE08A',
      },
      boxShadow: {
        card: '0 18px 45px -20px rgba(32, 26, 23, 0.35)',
        soft: '0 10px 30px -18px rgba(32, 26, 23, 0.45)',
      },
      keyframes: {
        'pop-in': {
          '0%': { opacity: '0', transform: 'translateY(14px) scale(0.97)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        'pop-in': 'pop-in 0.45s cubic-bezier(0.22, 1, 0.36, 1) both',
        'float-slow': 'float-slow 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
