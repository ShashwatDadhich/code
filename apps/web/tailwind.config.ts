import type { Config } from "tailwindcss";

const config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        paper: "#f8fafc",
        accent: "#0ea5e9",
      },
      boxShadow: {
        glow: "0 20px 60px rgba(14, 165, 233, 0.18)",
      },
    },
  },
  plugins: [],
} satisfies Config;

export default config;