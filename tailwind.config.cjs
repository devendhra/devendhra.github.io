module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "rgb(var(--c-bg) / <alpha-value>)",
        velvet: "rgb(var(--c-surface) / <alpha-value>)",
        gold: {
          DEFAULT: "rgb(var(--c-accent) / <alpha-value>)",
          light: "rgb(var(--c-accent-light) / <alpha-value>)",
        },
        cyan: "rgb(var(--c-accent-2) / <alpha-value>)",
        ivory: "rgb(var(--c-fg) / <alpha-value>)",
        silver: "rgb(var(--c-muted) / <alpha-value>)",
        ink: "rgb(var(--c-on-accent) / <alpha-value>)",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "Menlo", "Consolas", "monospace"],
      },
      borderColor: {
        gold: "rgb(var(--c-accent) / 0.2)",
      },
    },
  },
  plugins: [],
};
