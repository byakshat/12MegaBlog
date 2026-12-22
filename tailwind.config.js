/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#1a1433", soft: "#5b5675" },
        brand: { DEFAULT: "#4b3bff", dark: "#3a2bdb", tint: "#f1eeff" },
        sun: "#ffe27a",
        rose: "#ffc2d4",
        mint: "#b8f0d8",
        lilac: "#d3caff",
        line: "#e7e4f2",
        danger: "#c62828",
      },
      fontFamily: {
        sans: ["DM Sans", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px rgba(26, 20, 51, 0.10)",
        lift: "0 18px 50px rgba(26, 20, 51, 0.16)",
      },
    },
  },
  plugins: [],
}
