/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#e6fff7",
          100: "#c8fff0",
          200: "#97f6e0",
          300: "#64e7d0",
          400: "#3bd1be",
          500: "#18b7a7",
          600: "#0a9187",
          700: "#0b746c",
          800: "#0f5b55",
          900: "#0f4945",
        },
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,.08)",
      },
    },
  },
  plugins: [],
}
