import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Core brand
        "brand-blue": "#0957c9",
        "brand-red": "#ee473a",
        "brand-cream": "#f9f5ed",
        "brand-dark": "#0a0a12",

        // Spicy Buffalo
        "buffalo-primary": "#ee473a",
        "buffalo-secondary": "#90191c",

        // Hot Honey Mustard
        "honey-primary": "#f7a62c",
        "honey-secondary": "#7b5120",

        // Goddess Ranch
        "ranch-primary": "#59934e",
        "ranch-secondary": "#215f2f",
      },
      fontFamily: {
        display: [
          "Advercase",
          "EB Garamond",
          "Georgia",
          "'Times New Roman'",
          "serif",
        ],
        body: ["Satoshi", "system-ui", "-apple-system", "sans-serif"],
        mono: ["Space Mono", "Courier New", "monospace"],
      },
      backgroundImage: {
        "gradient-brand":
          "linear-gradient(135deg, var(--color-brand-blue) 0%, var(--color-brand-dark) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
