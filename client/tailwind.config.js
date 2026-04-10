/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#8b5cf6",
        "primary-container": "#6d28d9",
        secondary: "#f43f5e",
        background: "#030303",
        surface: "#0a0a0a",
        "surface-low": "#111111",
        "surface-lowest": "#1a1a1a",
        "on-surface": "#f8fafc",
        "on-surface-variant": "#94a3b8"
      },
      fontFamily: {
        manrope: ['Manrope', 'sans-serif'],
        lexend: ['Lexend', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
