import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { navy: "#050b1f", navy2: "#0a1433", electric: "#2f7bff", gold: "#fbb927", cyan2: "#22d3ee" },
      fontFamily: { display: ["var(--font-sora)", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
