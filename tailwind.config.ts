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
        background: "#0B0F14",
        foreground: "rgba(255, 255, 255, 0.92)",
        glass: {
          surface: "rgba(255, 255, 255, 0.08)",
          stroke: "rgba(255, 255, 255, 0.12)",
          highlight: "rgba(255, 255, 255, 0.16)",
        },
        text: {
          primary: "rgba(255, 255, 255, 0.92)",
          secondary: "rgba(255, 255, 255, 0.72)",
          muted: "rgba(255, 255, 255, 0.48)",
        },
        accent: {
          violet: "#4C1D95",
          cyan: "#0E7490",
          gradient: "linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)",
        },
        status: {
          success: "#22C55E",
          danger: "#EF4444",
          warning: "#F59E0B",
        },
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      borderRadius: {
        glass: "16px",
        modal: "24px",
        pill: "9999px",
      },
      backdropBlur: {
        glass: "16px",
      },
      backdropSaturate: {
        glass: "140%",
      },
      animation: {
        blob: "blob 7s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
      },
      keyframes: {
        blob: {
          "0%": {
            transform: "translate(0px, 0px) scale(1)",
          },
          "33%": {
            transform: "translate(30px, -50px) scale(1.1)",
          },
          "66%": {
            transform: "translate(-20px, 20px) scale(0.9)",
          },
          "100%": {
            transform: "translate(0px, 0px) scale(1)",
          },
        },
        float: {
          "0%, 100%": {
            transform: "translateY(0)",
          },
          "50%": {
            transform: "translateY(-20px)",
          },
        },
        shimmer: {
          "0%": {
            transform: "translateX(-100%)",
          },
          "100%": {
            transform: "translateX(100%)",
          },
        },
        fadeIn: {
          "0%": {
            opacity: "0",
          },
          "100%": {
            opacity: "1",
          },
        },
        slideUp: {
          "0%": {
            transform: "translateY(20px)",
            opacity: "0",
          },
          "100%": {
            transform: "translateY(0)",
            opacity: "1",
          },
        },
      },
    },
  },
  plugins: [],
};
export default config;
