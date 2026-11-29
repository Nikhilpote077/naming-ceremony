/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        blush: { 50: "#fff5f6", 100: "#fde8ec", 200: "#f9d0d9", 300: "#f4b6c2", 400: "#ea94a6" },
        champagne: { 200: "#f3e2b3", 300: "#e9cf92", 400: "#d9b46a", 500: "#c99a4b", 600: "#a87a32" },
        ivory: { DEFAULT: "#fffaf0", 100: "#fbf3e4" },
        peach: { 100: "#ffe9dc", 200: "#ffd9c4", 300: "#f8c4a8" },
        rosegold: { DEFAULT: "#b76e79", 300: "#d9a3a8", 700: "#8f4a55" },
        ink: "#5a3a40",
      },
      fontFamily: {
        script: ['"Great Vibes"', "cursive"],
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Jost"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
