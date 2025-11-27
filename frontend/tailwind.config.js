/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
        },
        pastel: {
          blue: '#e0f2fe',
          pink: '#fce7f3',
          purple: '#f3e8ff',
          green: '#dcfce7',
        }
      },
    },
  },
  plugins: [],
}


