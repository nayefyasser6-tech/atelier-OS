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
        atelier: {
          bg: "#F8F9FA",
          dark: "#1A1B1E",
          border: "#E5E7EB",
          muted: "#6B7280"
        }
      },
    },
  },
  plugins: [],
};
export default config;