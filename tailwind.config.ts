import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#1B6B4A",       // deep green — trust, finance
          light: "#E8F5EE",
          hover: "#155A3D",
          50: "#F0FAF5",
        },
        accent: {
          DEFAULT: "#D4793A",       // amber for CTAs and highlights
          hover: "#C06A2E",
          light: "#FEF6F0",
        },
        ink: {
          DEFAULT: "#1A1A1A",       // near-black for headings
          body: "#374151",          // dark gray for body text
          muted: "#6B7280",         // medium gray for secondary
          light: "#9CA3AF",         // light gray for captions
        },
        border: "#E5E7EB",         // standard gray border
        surface: "#F9FAFB",        // off-white background
      },
      fontFamily: {
        sans: [
          "-apple-system", "BlinkMacSystemFont", "Segoe UI",
          "Roboto", "Oxygen", "Ubuntu", "Cantarell",
          "Fira Sans", "Droid Sans", "Helvetica Neue", "sans-serif",
        ],
        mono: [
          "SF Mono", "Fira Code", "Fira Mono", "Roboto Mono",
          "Menlo", "Monaco", "Consolas", "monospace",
        ],
      },
      fontSize: {
        // Readable sizes — no tiny 10-11px text
        xs: ["13px", "18px"],
        sm: ["14px", "20px"],
        base: ["16px", "26px"],
        lg: ["18px", "28px"],
        xl: ["20px", "30px"],
        "2xl": ["24px", "32px"],
        "3xl": ["30px", "38px"],
        "4xl": ["36px", "44px"],
        "5xl": ["48px", "56px"],
      },
      borderRadius: {
        DEFAULT: "8px",
        lg: "12px",
        xl: "16px",
      },
      boxShadow: {
        sm: "0 1px 2px rgba(0,0,0,0.05)",
        DEFAULT: "0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)",
        md: "0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)",
        lg: "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)",
      },
      maxWidth: {
        content: "1200px",
      },
    },
  },
  plugins: [],
};
export default config;
