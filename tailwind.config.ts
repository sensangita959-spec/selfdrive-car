import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: "#080808",
          900: "#0D0D0F",
          850: "#151515",
          800: "#1C1C20",
          700: "#27272D",
        },
        gold: {
          300: "#EFE09B",
          400: "#D9BB62",
          500: "#C9A84C",
          600: "#A88631",
          700: "#7E621E",
        },
        ivory: {
          50: "#FFFFFF",
          100: "#F7F7F7",
          200: "#D6D6D6",
          300: "#B8B8B8",
        },
        navy: {
          900: "#062D4D",
          950: "#042038",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #EFE09B 0%, #D9BB62 50%, #A88631 100%)",
        "obsidian-radial": "radial-gradient(circle at top center, rgba(217,187,98,0.12) 0%, rgba(8,8,8,0) 65%)",
      },
      boxShadow: {
        gold: "0 10px 35px -10px rgba(217, 187, 98, 0.35)",
        card: "0 20px 50px -15px rgba(0, 0, 0, 0.7)",
      },
    },
  },
  plugins: [],
};

export default config;
