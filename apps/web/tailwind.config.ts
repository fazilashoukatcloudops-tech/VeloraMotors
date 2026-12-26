import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "#F4F4F2",
        surface: "#FFFFFF",
        ink: "#0A0A0A",
        muted: "#6E6E6E",
        line: "#E4E4E0",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 20px 50px -20px rgba(0,0,0,0.18)",
        card: "0 2px 12px rgba(0,0,0,0.05)",
      },
    },
  },
  plugins: [],
};
export default config;
