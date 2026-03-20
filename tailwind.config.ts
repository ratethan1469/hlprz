import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        // Material Design 3 elevation (level 1–2)
        "m3-1": "0 1px 2px 0 rgb(0 0 0 / 0.05), 0 1px 3px -1px rgb(0 0 0 / 0.05)",
        "m3-2": "0 2px 6px 2px rgb(0 0 0 / 0.05), 0 1px 2px -1px rgb(0 0 0 / 0.05)",
        "m3-3": "0 4px 8px 3px rgb(0 0 0 / 0.05), 0 1px 3px -1px rgb(0 0 0 / 0.05)",
      },
      colors: {
        brand: {
          50: "#f0f9f4",
          100: "#dcf2e5",
          200: "#bce5ce",
          300: "#8dd2ad",
          400: "#57b686",
          500: "#339966",
          600: "#257a4d",
          700: "#1f613f",
          800: "#1b4e34",
          900: "#18402c",
        },
        accent: {
          warm: "#e8a54b",
          cool: "#4a90a4",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
