import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-cormorant)", "serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
        mono: ["var(--font-dm-mono)", "monospace"],
      },
      colors: {
        ivory: {
          50: "#FDFCF8",
          100: "#FAF8F2",
          200: "#F5F0E8",
          300: "#EDE6D8",
        },
        stone: {
          warm: "#C8BFB0",
        },
        ink: {
          light: "#8C8480",
          DEFAULT: "#3D3530",
          dark: "#1A1614",
        },
        accent: {
          DEFAULT: "#B5956B",
          light: "#D4B896",
          dark: "#8C6F48",
        },
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "30": "7.5rem",
      },
      letterSpacing: {
        widest2: "0.25em",
        widest3: "0.35em",
      },
      transitionTimingFunction: {
        silk: "cubic-bezier(0.25, 0.1, 0.25, 1.0)",
        expo: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
