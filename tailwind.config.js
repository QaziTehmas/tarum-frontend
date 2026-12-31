/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,jsx,mdx}",
    "./components/**/*.{js,jsx,mdx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "var(--font-jakarta)", "sans-serif"],
      },
      colors: {
        fomi: {
          canvas: "var(--bg-canvas)",
          blush: "var(--bg-blush)",
          "blush-hover": "var(--bg-blush-hover)",
          card: "var(--bg-card)",
          accent: "var(--accent)",
          "accent-hover": "var(--accent-hover)",
          track: "var(--accent-track)",
          border: "var(--border-subtle)",
          "prompt-border": "var(--border-prompt)",
          ink: "var(--text-primary)",
          "ink-secondary": "var(--text-secondary)",
          "ink-muted": "var(--text-muted)",
        },
      },
      boxShadow: {
        history: "var(--shadow-history)",
        pill: "var(--shadow-pill)",
        modal: "var(--shadow-modal)",
      },
    },
  },
  plugins: [],
};
