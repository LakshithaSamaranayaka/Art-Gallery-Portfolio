export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        wood: "#2a160d",
        gold: "#d6a85b",
        cream: "#f3ead7",
        dark: "#090604",
        canvas: "var(--bg-canvas)",
        elevated: "var(--bg-elevated)",
        ink: "var(--ink-primary)",
        muted: "var(--ink-muted)",
        hairline: "var(--hairline)",
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};