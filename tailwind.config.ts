import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        tron: {
          bg:     "#020912",
          card:   "#08111f",
          card2:  "#0c1628",
          cyan:   "#22d3ee",
          orange: "#f97316",
          border: "rgba(34,211,238,0.18)",
        },
      },
      boxShadow: {
        "tron-sm": "0 0 8px rgba(34,211,238,0.25)",
        "tron":    "0 0 18px rgba(34,211,238,0.25)",
        "tron-lg": "0 0 35px rgba(34,211,238,0.25), 0 0 60px rgba(34,211,238,0.1)",
      },
    },
  },
  plugins: [],
};
export default config;
