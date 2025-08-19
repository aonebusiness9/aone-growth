
module.exports = {
  content: ["./pages/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eefdfb",
          100: "#d2fbf5",
          200: "#a6f6eb",
          300: "#6aebde",
          400: "#3edbce",
          500: "#19c3b5",
          600: "#109c93",
          700: "#0f7b76",
          800: "#115f5c",
          900: "#0f4e4b"
        },
        accent: {
          400: "#f59e0b",
          500: "#f59e0b",
          600: "#d97706"
        }
      },
      boxShadow: {
        glow: "0 0 0 3px rgba(16,156,147,0.2), 0 10px 30px rgba(16,156,147,0.25)"
      },
      keyframes: {
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-6px)" } },
        fadeIn: { "0%": { opacity: 0 }, "100%": { opacity: 1 } }
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        fadeIn: "fadeIn 0.8s ease forwards"
      }
    },
  },
  plugins: [],
};
