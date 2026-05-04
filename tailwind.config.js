/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f7f7fd",
          100: "#eeedfb",
          200: "#d7d3f4",
          300: "#b8abee",
          400: "#8f7fe5",
          500: "#6f57d8",
          600: "#5a43bb",
          700: "#483691",
          800: "#3c2e74",
          900: "#302859",
        },
      },
    },
  },
  plugins: [],
};
