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
        ink: "#11201C",
        green: "#1E8A6E",
        "green-soft": "#BFE7DA",
        sky: "#2E6DB4",
        coral: "#FF6B5B",
        "coral-dk": "#E85546",
        canvas: "#FCFDFB",
        cloud: "#F1F5F2",
        line: "#E2E9E4",
      },
      fontFamily: {
        display: ["var(--font-bricolage)", "system-ui", "sans-serif"],
        body: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-space-mono)", "ui-monospace", "monospace"],
      },
      fontWeight: {
        "400": "400",
        "500": "500",
        "600": "600",
        "700": "700",
      },
      fontSize: {
        eyebrow: ["0.75rem", { lineHeight: "1.4", letterSpacing: "0.16em" }],
      },
      maxWidth: {
        content: "1200px",
      },
      borderRadius: {
        card: "18px",
      },
      boxShadow: {
        soft: "0 6px 24px rgba(17,32,28,0.06)",
        lift: "0 14px 40px -12px rgba(17,32,28,0.14)",
        coral: "0 10px 30px -8px rgba(255,107,91,0.45)",
      },
      keyframes: {
        highlight: {
          "0%": { boxShadow: "0 0 0 0 rgba(191,231,218,0)" },
          "30%": { boxShadow: "0 0 0 4px rgba(30,138,110,0.55)" },
          "100%": { boxShadow: "0 0 0 0 rgba(191,231,218,0)" },
        },
      },
      animation: {
        highlight: "highlight 1s ease-out",
      },
    },
  },
  plugins: [],
};
export default config;
