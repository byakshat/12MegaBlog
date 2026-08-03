/** @type {import('tailwindcss').Config} */
export default {
  content: [
  "./index.html",
  "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#F2F4F3",
          100: "#E1E6E3",
          300: "#93A39B",
          500: "#3E5249",
          700: "#243530",
          800: "#1B2420",
          900: "#141A17",
        },
        paper: "#FAF9F6",
        marigold: {
          400: "#E4B75B",
          500: "#D9A441",
          600: "#B9852B",
        },
        moss: {
          500: "#4C7A5E",
          600: "#3D6350",
        },
        brick: {
          500: "#B54834",
          600: "#9B3B2A",
        },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}
