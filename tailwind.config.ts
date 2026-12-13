import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "var(--font-bangla-num)", "var(--font-bangla)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "var(--font-bangla-num)", "var(--font-bangla)", "system-ui", "sans-serif"],
        bangla: ["var(--font-bangla-num)", "var(--font-bangla)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      colors: {
        obsidian: "#09090B",
        surface: "#121215",
        border: "#27272A",
      },
    },
  },
  plugins: [],
};

export default config;
