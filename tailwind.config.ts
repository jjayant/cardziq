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
        amber: {
          DEFAULT: "#D4793A",
          hover: "#C06A2E",
          light: "#F5E6D8",
          pale: "#FDF7F2",
        },
        ink: {
          DEFAULT: "#111111",
          2: "#3A3A3A",
          3: "#7A7A7A",
        },
        rule: "#E8E4DF",
        green: {
          DEFAULT: "#1A5C3A",
          bg: "#EAF4EE",
          light: "#2E8B57",
        },
        bg: "#FAFAF8",
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["DM Sans", "system-ui", "sans-serif"],
        mono: ["DM Mono", "monospace"],
      },
      borderRadius: {
        DEFAULT: "12px",
        sm: "8px",
      },
      boxShadow: {
        sm: "0 1px 3px rgba(0,0,0,0.06)",
        md: "0 4px 20px rgba(0,0,0,0.08)",
        lg: "0 8px 40px rgba(0,0,0,0.10)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) both",
        "slide-up": "slideUp 0.6s cubic-bezier(0.16,1,0.3,1) both",
        "float": "gentleFloat 6s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        gentleFloat: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-6px) rotate(0.5deg)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
