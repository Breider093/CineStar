/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cine-dark': '#0a0a0a',
        'cine-red': '#e74c3c',
      },
    },
  },
  plugins: [],
}
