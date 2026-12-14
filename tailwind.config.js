/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#080A12',
          light: '#0E111E',
          card: '#121526',
          border: '#1F243B',
        },
        cosmic: {
          purple: '#2A1B3F',
          plum: '#17101F',
          deep: '#140E20',
          glow: '#452B6A',
        },
        starlight: {
          gold: '#D8BD8A',
          light: '#EAD7B0',
          dark: '#B89B62',
          glow: 'rgba(216, 189, 138, 0.35)',
        },
        moonlight: {
          ivory: '#F8F6F0',
          soft: '#E3DFD5',
        },
        nebula: {
          gray: '#8A8A9A',
          muted: '#626275',
          dark: '#404052',
        },
      },
      fontFamily: {
        serif: ['"GFS Didot"', 'serif'],
        sans: ['"Manrope"', 'sans-serif'],
      },
      backgroundImage: {
        'cosmic-gradient': 'linear-gradient(180deg, #080A12 0%, #17101F 50%, #080A12 100%)',
        'gold-gradient': 'linear-gradient(135deg, #F8F6F0 0%, #D8BD8A 50%, #B89B62 100%)',
        'gold-border': 'linear-gradient(135deg, rgba(216, 189, 138, 0.6) 0%, rgba(42, 27, 63, 0.4) 50%, rgba(216, 189, 138, 0.2) 100%)',
        'purple-glow': 'radial-gradient(circle, rgba(42, 27, 63, 0.6) 0%, rgba(8, 10, 18, 0) 70%)',
      },
      boxShadow: {
        'gold-glow': '0 0 25px rgba(216, 189, 138, 0.25)',
        'cosmic-card': '0 8px 32px 0 rgba(0, 0, 0, 0.6)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-very-slow': 'spin 60s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
