/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#102542',
        },
        offwhite: {
          DEFAULT: '#f4f4f9',
        },
        orange: {
          DEFAULT: '#f26419',
        },
        lightblue: {
          DEFAULT: '#89c2d9',
        }
      },
      // Shadows tinted with the navy hue instead of neutral gray
      boxShadow: {
        sm: '0 1px 2px 0 rgba(5, 14, 28, 0.35)',
        lg: '0 10px 15px -3px rgba(5, 14, 28, 0.45), 0 4px 6px -4px rgba(5, 14, 28, 0.4)',
        xl: '0 20px 25px -5px rgba(5, 14, 28, 0.5), 0 8px 10px -6px rgba(5, 14, 28, 0.45)',
        '2xl': '0 25px 50px -12px rgba(5, 14, 28, 0.65)',
      },
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
        // Horizon fallback to Syncopate
        horizon: ['Horizon', 'Syncopate', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
