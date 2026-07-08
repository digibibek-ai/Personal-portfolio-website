import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: "#071833",
        ink: "#0f2747",
        primary: "#38bdf8",
        skysoft: "#e0f7ff"
      },
      boxShadow: {
        glow: "0 24px 80px rgba(56, 189, 248, 0.22)"
      },
      backgroundImage: {
        "ai-grid": "linear-gradient(rgba(14,165,233,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(14,165,233,.12) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
