/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        clay: "rgb(var(--color-clay) / <alpha-value>)",
        "clay-dark": "rgb(var(--color-clay-dark) / <alpha-value>)",
        cream: "rgb(var(--color-cream) / <alpha-value>)",
        "cream-deep": "rgb(var(--color-cream-deep) / <alpha-value>)",
        cocoa: "rgb(var(--color-cocoa) / <alpha-value>)",
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        moss: "rgb(var(--color-moss) / <alpha-value>)",
      },
      fontFamily: {
        display: ['"Gentium Book Plus"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "Arial", "sans-serif"],
      },
      boxShadow: {
        soft: "0 12px 30px rgba(79, 43, 26, 0.1)",
      },
    },
  },
  plugins: [],
};
