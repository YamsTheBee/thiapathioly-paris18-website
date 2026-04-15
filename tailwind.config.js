/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        gold: "#C5A059",
        ebony: "#1A1A1A",
        ocre: "#A66D4F",
        ivory: "#F9F7F2",
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "serif"],
        sans: ["Montserrat", "sans-serif"],
      },
      letterSpacing: {
        luxury: "0.3em",
      },
    },
  },
  plugins: [],
};