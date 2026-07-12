import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0A", // Deep black for text
        paper: "#FFFFFF", // Pure white for backgrounds
        paperDark: "#F3F4F6", // Subtle gray for borders/secondary bgs
        route: "#000000", // Pitch black for headers/primary areas
        routeDark: "#111111",
        amber: "#0066FF", // Premium electric blue for accents (replacing yellow)
        amberDark: "#0052CC",
        signal: "#10B981", // Emerald
        brake: "#EF4444", // Red
      },
      fontFamily: {
        display: ["Inter", "sans-serif"], // Moving away from Oswald for a cleaner look
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
