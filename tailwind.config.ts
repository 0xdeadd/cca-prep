import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        clay: {
          50: "#fbf3ef",
          100: "#f6e3d9",
          200: "#ecc4b1",
          300: "#e0a085",
          400: "#d6815f",
          500: "#cc785c",
          600: "#b85e42",
          700: "#974a35",
          800: "#7a3e2f",
          900: "#653629",
        },
        ink: {
          50: "#f6f6f5",
          100: "#e7e7e4",
          200: "#d0cfca",
          300: "#b0aea5",
          400: "#8a887d",
          500: "#6f6d63",
          600: "#57564e",
          700: "#474640",
          800: "#2b2a26",
          900: "#1a1a17",
          950: "#0f0f0d",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
