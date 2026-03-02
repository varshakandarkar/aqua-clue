/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
        minHeight: {
        '123vh': '123vh', // Custom min-height
      },
      fontFamily: {
        playfair: ["Playfair Display", "serif"],
        serif: ['Merriweather', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      keyframes: {
        'fade-slide-up': {
          '0%': { opacity: 0, transform: 'translateY(1rem)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      fishLeft: {
          '0%': { transform: 'translateX(-20vw) translateY(0) rotateY(0deg)' },
          '25%': { transform: 'translateX(25vw) translateY(-20px) rotateY(0deg)' },
          '50%': { transform: 'translateX(70vw) translateY(10px) rotateY(180deg)' },
          '75%': { transform: 'translateX(120vw) translateY(-10px) rotateY(180deg)' },
          '100%': { transform: 'translateX(-20vw) translateY(0) rotateY(0deg)' },
        },
        fishRight: {
          '0%': { transform: 'translateX(120vw) translateY(0) rotateY(180deg)' },
          '25%': { transform: 'translateX(70vw) translateY(-20px) rotateY(180deg)' },
          '50%': { transform: 'translateX(25vw) translateY(10px) rotateY(0deg)' },
          '75%': { transform: 'translateX(-20vw) translateY(-10px) rotateY(0deg)' },
          '100%': { transform: 'translateX(120vw) translateY(0) rotateY(180deg)' },
        },
        swimUpDown: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-24px)' },
        }
      },
      animation: {
        'fish-left': 'fishLeft 20s linear infinite',
        'fish-right': 'fishRight 25s linear infinite',
        'swim-up-down': 'swimUpDown 2s ease-in-out infinite',
         'spin-slow': 'spin 5s linear infinite',
           'fade-slide-up': 'fade-slide-up 0.8s ease-out forwards',
      },
      
    },
  },
  plugins: [],
}
