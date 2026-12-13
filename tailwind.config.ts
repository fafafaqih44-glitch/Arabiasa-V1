import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B1730",
        navy: "#102343",
        gold: "#E7B85C",
        emerald: "#159A76",
        cream: "#F6F4EE",
      },
      boxShadow: { soft: "0 18px 55px rgba(15, 32, 61, .09)" },
    },
  },
  plugins: [],
};
export default config;
