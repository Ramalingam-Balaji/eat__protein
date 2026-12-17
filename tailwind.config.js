/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    // Laptop and desktop screens (1024px and wider) are scaled to look exactly
    // like the 1440px design (see the zoom script in index.html), so they all
    // use the same "xl" layout. 2xl only kicks in above the 1920px zoom cap.
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1024px",
      "2xl": "1921px",
    },
    extend: {
      // h-screen / min-h-screen / max-h-screen must fill the real screen even
      // while the laptop zoom is applied, so undo the zoom on 100vh.
      height: { screen: "calc(100vh / var(--app-zoom, 1))" },
      minHeight: { screen: "calc(100vh / var(--app-zoom, 1))" },
      maxHeight: { screen: "calc(100vh / var(--app-zoom, 1))" },
      fontFamily: {
        sans: [
          '"Manrope"',
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "sans-serif",
        ],
      },
      colors: {
        theme: {
          primary: "rgb(var(--theme-primary) / <alpha-value>)",
          "primary-hover": "rgb(var(--theme-primary-hover) / <alpha-value>)",
          "primary-dark": "rgb(var(--theme-primary-dark) / <alpha-value>)",
          "primary-deep": "rgb(var(--theme-primary-deep) / <alpha-value>)",
          "primary-bright": "rgb(var(--theme-primary-bright) / <alpha-value>)",
          accent: "rgb(var(--theme-accent) / <alpha-value>)",
          "accent-hover": "rgb(var(--theme-accent-hover) / <alpha-value>)",
          "accent-gold": "rgb(var(--theme-accent-gold) / <alpha-value>)",
          "accent-soft": "rgb(var(--theme-accent-soft) / <alpha-value>)",
          "accent-border": "rgb(var(--theme-accent-border) / <alpha-value>)",
          sparkle: "rgb(var(--theme-sparkle) / <alpha-value>)",
          "sparkle-soft": "rgb(var(--theme-sparkle-soft) / <alpha-value>)",
          "sparkle-border": "rgb(var(--theme-sparkle-border) / <alpha-value>)",
          bg: "rgb(var(--theme-background) / <alpha-value>)",
          surface: "rgb(var(--theme-surface) / <alpha-value>)",
          "surface-alt": "rgb(var(--theme-surface-alt) / <alpha-value>)",
          "surface-warm": "rgb(var(--theme-surface-warm) / <alpha-value>)",
          border: "rgb(var(--theme-border) / <alpha-value>)",
          "border-strong": "rgb(var(--theme-border-strong) / <alpha-value>)",
          ink: "rgb(var(--theme-text) / <alpha-value>)",
          "ink-muted": "rgb(var(--theme-text-muted) / <alpha-value>)",
          footer: "rgb(var(--theme-footer-bg) / <alpha-value>)",
          "footer-text": "rgb(var(--theme-footer-text) / <alpha-value>)",
        },
        protein: {
          green: "rgb(var(--theme-primary) / <alpha-value>)",
          dark: "rgb(var(--theme-primary-deep) / <alpha-value>)",
          lime: "rgb(var(--theme-sparkle-soft) / <alpha-value>)",
          soft: "rgb(var(--theme-surface) / <alpha-value>)",
          orange: "rgb(var(--theme-accent) / <alpha-value>)",
          orange2: "rgb(var(--theme-accent-gold) / <alpha-value>)",
          text: "rgb(var(--theme-text) / <alpha-value>)",
        },
      },
      boxShadow: {
        soft: "0 14px 40px rgb(var(--theme-primary) / 0.12)",
        card: "0 8px 24px rgb(var(--theme-primary-dark) / 0.08)",
      },
    },
  },
  plugins: [],
};