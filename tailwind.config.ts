import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glass: '0 20px 60px rgba(31, 122, 61, 0.14)',
        soft: '0 18px 40px rgba(26, 26, 26, 0.08)'
      },
      colors: {
        brand: {
          50: '#eef8ed',
          100: '#d7efd2',
          200: '#bce5b3',
          300: '#98d38b',
          400: '#5fb95c',
          500: '#1f7a3d',
          600: '#196d35',
          700: '#14572e',
          800: '#114a28',
          900: '#0d3d22'
        },
        gold: '#F4B400'
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(circle at top left, rgba(244,180,0,0.18), transparent 34%), radial-gradient(circle at bottom right, rgba(31,122,61,0.16), transparent 28%)'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        }
      },
      animation: {
        float: 'float 6s ease-in-out infinite'
      }
    }
  },
  plugins: []
};

export default config;
