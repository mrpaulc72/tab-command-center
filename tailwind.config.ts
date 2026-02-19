import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "carbon-core": "#121010",
        "forge-red": "#D43B2A",
        "forge-gold": "#FFB400",
        "forge-dark": "#333130",
        "ash-white": "#F2F0EE",
        "pure-white": "#FFFFFF",
        echo: "#878E88",
        "soft-gray": "#E5E3E0",
      },
      fontFamily: {
        outfit: ["Outfit", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
