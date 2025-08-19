
module.exports = {
  content: ["./pages/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { 100:"#d2fbf5", 300:"#6aebde", 500:"#19c3b5", 700:"#0f7b76" },
        accent: { 500:"#f59e0b", 600:"#d97706" }
      },
      boxShadow: {
        glow: "0 0 0 3px rgba(16,156,147,0.2), 0 10px 30px rgba(16,156,147,0.25)"
      },
      keyframes: {
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-6px)" } },
        fadeIn: { "0%": { opacity: 0 }, "100%": { opacity: 1 } }
      },
      animation: { floaty: "floaty 6s ease-in-out infinite", fadeIn: "fadeIn 0.8s ease forwards" }
    },
  },
  plugins: [],
};
