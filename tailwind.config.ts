import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        lmji: {
          accent: "#3b82f6",
          "accent-hover": "#2563eb",
        },
      },
    },
  },
  plugins: [],
};

export default config;
