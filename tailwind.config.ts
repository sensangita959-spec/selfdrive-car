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
          950: "#060608",
          900: "#0B0B0E",
          850: "#111115",
          800: "#17171D",
          700: "#22222B",
        },
        gold: {
          300: "#F0D98D",
          400: "#DFC06B",
          500: "#C9A84C",
          600: "#A88631",
          700: "#7E621E",
        },
        ivory: {
          50: "#FDFCF9",
          100: "#F7F5EE",
          200: "#E8E3D5",
          300: "#CFC8B8",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #E5C76B 0%, #C9A84C 50%, #9E7C28 100%)",
        "obsidian-radial": "radial-gradient(circle at top center, rgba(201,168,76,0.12) 0%, rgba(11,11,14,0) 65%)",
      },
      boxShadow: {
        gold: "0 10px 35px -10px rgba(201, 168, 76, 0.35)",
        card: "0 20px 50px -15px rgba(0, 0, 0, 0.7)",
      },
    },
  },
  plugins: [],
};

export default config;
