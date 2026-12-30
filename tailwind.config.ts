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
        ivory: "#F7F5F0",
        sand: "#E8E1D6",
        oak: "#A68B6B",
        walnut: "#5C4433",
        charcoal: "#292722",
        stone: "#77766D",
        olive: "#6B705C",
        bronze: "#A68B6B",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 30px rgba(41, 39, 34, 0.08)",
        lift: "0 16px 48px rgba(41, 39, 34, 0.14)",
      },
    },
  },
  plugins: [],
};

export default config;
