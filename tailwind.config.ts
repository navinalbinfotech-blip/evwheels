import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17202a",
        leaf: "#167a5b",
        mint: "#dff6ec",
        road: "#30343f",
        signal: "#f5b700",
        sky: "#e9f3ff"
      },
      boxShadow: {
        soft: "0 12px 40px rgba(23, 32, 42, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
