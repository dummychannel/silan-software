import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#090A0C",
        surface: "#111216",
        elevated: "#181A20",
        "surface-light": "#F4F6FB",
        accent: {
          blue: "#3B82F6",
          cyan: "#22D3EE",
          indigo: "#6366F1",
          amber: "#F59E0B",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "radial-spotlight":
          "radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(59, 130, 246, 0.14), transparent 45%)",
        "hero-glow":
          "radial-gradient(ellipse 70% 50% at 50% -10%, rgba(59, 130, 246, 0.28), rgba(99, 102, 241, 0.1) 45%, transparent 75%)",
      },
      animation: {
        "beam-pulse": "beamPulse 4s ease-in-out infinite",
        marquee: "marquee 32s linear infinite",
        "float-slow": "floatSlow 7s ease-in-out infinite",
      },
      keyframes: {
        beamPulse: {
          "0%, 100%": { opacity: "0.75", transform: "scaleY(1)" },
          "50%": { opacity: "1", transform: "scaleY(1.04)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
