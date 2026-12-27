import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}","./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    colors: { bg:"#F6F5F2", ink:"#0A0A0A", muted:"#6B6B6B", line:"#E8E6E1" },
  }},
  plugins: [],
};
export default config;
