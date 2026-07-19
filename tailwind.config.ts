import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: "#7c3aed",
        secondary: "#6b21a8",
        accent: "#a78bfa",
        light: "#fafafa",
        dark: "#0a0a0a",
      },
      fontFamily: {
        archivo: ["var(--font-archivo)", "sans-serif"],
        space: ["var(--font-space)", "sans-serif"],
      },
    },
  },
  plugins: [],
}
export default config
