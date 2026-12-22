import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/data/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        leaf: {
          DEFAULT: "rgb(var(--rgb-leaf) / <alpha-value>)",
          dark: "rgb(var(--rgb-leaf-dark) / <alpha-value>)",
          hover: "rgb(var(--rgb-leaf-hover) / <alpha-value>)",
          tint: "rgb(var(--rgb-leaf-tint) / <alpha-value>)",
        },
        cream: {
          DEFAULT: "rgb(var(--rgb-cream) / <alpha-value>)",
          soft: "rgb(var(--rgb-cream-soft) / <alpha-value>)",
          deep: "rgb(var(--rgb-cream-deep) / <alpha-value>)",
          pure: "rgb(var(--rgb-pure) / <alpha-value>)",
        },
        mango: {
          DEFAULT: "rgb(var(--rgb-mango) / <alpha-value>)",
          soft: "rgb(var(--rgb-mango-soft) / <alpha-value>)",
          deep: "rgb(var(--rgb-mango-deep) / <alpha-value>)",
        },
        tomato: {
          DEFAULT: "rgb(var(--rgb-tomato) / <alpha-value>)",
          soft: "rgb(var(--rgb-tomato-soft) / <alpha-value>)",
        },
        ink: {
          DEFAULT: "rgb(var(--rgb-ink) / <alpha-value>)",
          muted: "rgb(var(--rgb-ink-muted) / <alpha-value>)",
        },
        line: {
          DEFAULT: "rgb(var(--rgb-line) / <alpha-value>)",
          strong: "rgb(var(--rgb-line-strong) / <alpha-value>)",
        },
      },
      fontFamily: {
        heading: ["var(--font-nunito)", "ui-rounded", "system-ui", "-apple-system", "sans-serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "-apple-system", "sans-serif"],
      },
      maxWidth: {
        site: "78rem",
      },
      borderRadius: {
        card: "1.25rem",
        media: "1rem",
        ctl: "0.75rem",
      },
      boxShadow: {
        subtle: "0 1px 2px rgba(25, 46, 37, 0.04), 0 6px 20px -12px rgba(25, 46, 37, 0.08)",
        card: "0 2px 10px -4px rgba(20, 88, 63, 0.06), 0 1px 3px rgba(25, 46, 37, 0.04)",
      },
    },
  },
  plugins: [],
};

export default config;
