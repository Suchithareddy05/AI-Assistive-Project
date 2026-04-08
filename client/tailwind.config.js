/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fff6ed",
          100: "#ffead5",
          200: "#ffd1aa",
          300: "#ffb06f",
          400: "#ff8a33",
          500: "#ff6b00",
          600: "#e65a00",
          700: "#bf4900",
          800: "#993c00",
          900: "#7c3400"
        }
      },
      boxShadow: {
        soft: "0 18px 50px rgba(15, 23, 42, 0.08)"
      }
    }
  },
  plugins: []
};
