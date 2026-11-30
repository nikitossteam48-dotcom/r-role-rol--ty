/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          950: '#050608',
          900: '#0a0c10',
          850: '#101318',
          800: '#161920',
          750: '#1d212b',
          700: '#262b36',
          600: '#383e4d',
        },
        gold: {
          100: '#fbf4db',
          200: '#f6e6b0',
          300: '#ebd17b',
          400: '#deb841',
          500: '#c69c28',
          600: '#a37c1a',
        },
        titanium: {
          100: '#f3f4f6',
          200: '#e5e7eb',
          400: '#9ca3af',
          600: '#4b5563',
          800: '#1f2937',
        }
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Cinzel"', '"Syne"', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #deb841 0%, #f6e6b0 50%, #c69c28 100%)',
        'dark-gradient': 'radial-gradient(circle at 50% 20%, #161a22 0%, #080a0e 100%)',
        'metallic-card': 'linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
      },
      letterSpacing: {
        'ultra-wide': '0.3em',
        'super-wide': '0.45em',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite alternate',
      },
      keyframes: {
        glowPulse: {
          '0%': { opacity: '0.4', transform: 'scale(0.98)' },
          '100%': { opacity: '0.8', transform: 'scale(1.02)' },
        }
      }
    },
  },
  plugins: [],
}
