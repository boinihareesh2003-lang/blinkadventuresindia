export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: {
          50: '#e9eff9',
          100: '#c2d2ef',
          200: '#8aa4dc',
          300: '#5b7bbf',
          400: '#34599d',
          500: '#0A3D7A',
          600: '#08345f',
          700: '#06284b',
          800: '#041f3b',
          900: '#03152a'
        },
        sunset: {
          orange: '#FF8C00',
          yellow: '#FFD700',
        },
        nature: {
          green: '#2E8B57',
        }
      },
      boxShadow: {
        glow: '0 28px 90px -40px rgba(255, 140, 0, 0.18)',
        soft: '0 20px 45px rgba(10, 61, 122, 0.18)',
      },
      backgroundImage: {
        'hero-layer': 'radial-gradient(circle at top left, rgba(255,140,0,0.18), transparent 35%), radial-gradient(circle at bottom right, rgba(255,215,0,0.12), transparent 30%)'
      }
    }
  },
  plugins: []
};
