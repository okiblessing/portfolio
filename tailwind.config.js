/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#fff8fb',
          100: '#fdeef4',
          200: '#f9dce8',
          300: '#f3bfd3',
          400: '#eb93b6',
          500: '#df6d99',
          600: '#c94c7b',
          700: '#a43a64',
          800: '#7d3050',
          900: '#542139',
        },
        sand: '#f7f1ee',
        roseSmoke: '#e9dbe1',
        cocoa: '#36242c',
        ink: '#24161e',
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
      boxShadow: {
        soft: '0 20px 60px rgba(203, 114, 152, 0.16)',
        glass: '0 18px 50px rgba(91, 46, 65, 0.12)',
        float: '0 24px 60px rgba(170, 92, 121, 0.22)',
      },
      backgroundImage: {
        mesh:
          'radial-gradient(circle at top left, rgba(236, 156, 187, 0.35), transparent 30%), radial-gradient(circle at 85% 20%, rgba(255, 255, 255, 0.9), transparent 22%), radial-gradient(circle at 80% 80%, rgba(222, 137, 172, 0.24), transparent 26%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 7s linear infinite',
      },
    },
  },
  plugins: [],
}
