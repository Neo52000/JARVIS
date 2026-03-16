import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#07101f",
        panel: "#0c1629",
        accent: "#22d3ee"
      }
    }
  },
  plugins: []
} satisfies Config;
