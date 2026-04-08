/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#004d99",
        "primary-container": "#1565c0",
        secondary: "#006b5f",
        background: "#f7f9fb",
        surface: "#f7f9fb",
        "surface-low": "#f2f4f6",
        "surface-lowest": "#ffffff",
        "on-surface": "#191c1e"
      },
      fontFamily: {
        manrope: ['Manrope', 'sans-serif'],
        lexend: ['Lexend', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
