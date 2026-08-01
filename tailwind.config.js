/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        lux: {
          bg: '#FAF8F5',
          secondary: '#F3EFEA',
          text: '#1E1E1E',
          muted: '#6B6B6B',
          gold: '#C8A96A',
          'gold-hover': '#B89655',
          'gold-light': '#F7F2E7',
          btn: '#111111',
          'btn-hover': '#2A2A2A',
          border: '#ECECEC',
          card: '#FFFFFF',
        }
      },
      fontFamily: {
        serif: ['Poppins', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
      borderRadius: {
        'luxury': '20px',
      },
      boxShadow: {
        'luxury-sm': '0 4px 20px -2px rgba(30, 30, 30, 0.05)',
        'luxury-md': '0 10px 30px -5px rgba(30, 30, 30, 0.08)',
        'luxury-lg': '0 20px 40px -10px rgba(30, 30, 30, 0.12)',
        'luxury-gold': '0 10px 30px -5px rgba(200, 169, 106, 0.25)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.75 },
        }
      }
    },
  },
  plugins: [],
}
