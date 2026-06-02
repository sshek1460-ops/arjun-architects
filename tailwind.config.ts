const config = {
  content: ["./components/**/*.{js,ts,jsx,tsx,mdx}", "./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#0B1D3A",
          "navy-light": "#132B52",
          gold: "#D4AF37",
          "gold-light": "#E8C96A",
          "gold-dark": "#B8962F",
          silver: "#E8EDF2",
          "silver-dark": "#C5CDD6",
          charcoal: "#1A1A2E",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      animation: {
        "gradient-shift": "gradient-shift 3s ease infinite",
      },
      keyframes: {
        "gradient-shift": {
          "0%": { backgroundPosition: "0% center" },
          "50%": { backgroundPosition: "100% center" },
          "100%": { backgroundPosition: "0% center" },
        },
      },
    },
  },
  plugins: [],
}
export default config
