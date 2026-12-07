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
        moss: {
          950: "#162018",
          900: "#1E2B20",
          800: "#2C3E2D",
          700: "#3A543C",
          600: "#4A6B4C",
          500: "#5D825F",
          100: "#E8EFE8",
          50: "#F3F6F3",
        },
        terracotta: {
          600: "#B85C2C",
          500: "#C86D3B",
          400: "#D97736",
          100: "#FBECE3",
        },
        ivory: {
          50: "#FFFFFF",
          100: "#F9FAF8",
          200: "#F6F5F0",
          300: "#EAE7DC",
        },
        forest: {
          ink: "#1C241D",
          muted: "#526054",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        display: ["var(--font-oswald)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
