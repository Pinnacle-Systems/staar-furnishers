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
        ivory: "#FAF7F2",
        sand: "#F1EBE2",
        oak: "#B08D57",
        walnut: "#5C4433",
        charcoal: "#2B2926",
        stone: "#8A8378",
        olive: "#6B705C",
        bronze: "#A67C52",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 30px rgba(43, 41, 38, 0.08)",
        lift: "0 16px 48px rgba(43, 41, 38, 0.14)",
      },
    },
  },
  plugins: [],
};

export default config;
