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
          950: "#020617",
          900: "#0f172a",
          800: "#1e293b",
          700: "#334155",
          600: "#475569",
        },
        brand: {
          primary: "#7c3aed",
          secondary: "#06b6d4",
          accent: "#8b5cf6",
        },
      },
    },
  },
  plugins: [],
}