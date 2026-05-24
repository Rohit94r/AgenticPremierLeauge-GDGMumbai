import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./features/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./server/**/*.{ts,tsx}",
    "./actions/**/*.{ts,tsx}",
    "./utils/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        void: "#0B0F1A",
        carbon: "#121826",
        ink: "#3B3A50",
        paper: "#F5F6F4",
        line: "#CFD3D8",
        violet: "#A855F7",
        cyan: "#22D3EE",
        mint: "#2DE29D",
        pink: "#F472B6",
        limepulse: "#E7FF72"
      },
      fontFamily: {
        sans: ["var(--font-geist)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
        inter: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 40px rgba(34, 211, 238, 0.22)",
        violet: "0 0 50px rgba(168, 85, 247, 0.24)",
        mint: "0 0 36px rgba(110, 231, 183, 0.2)"
      },
      backgroundImage: {
        "grid-fine":
          "linear-gradient(rgba(232,240,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(232,240,255,.07) 1px, transparent 1px)",
        "grid-dots": "radial-gradient(circle, rgba(232,240,255,.22) 1px, transparent 1px)"
      },
      clipPath: {
        chamfer: "polygon(12px 0, 100% 0, calc(100% - 12px) 100%, 0 100%)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(-1deg)" },
          "50%": { transform: "translate3d(0, -18px, 0) rotate(1.5deg)" }
        },
        breathe: {
          "0%, 100%": { transform: "scale(1)", filter: "drop-shadow(0 0 24px rgba(110, 231, 183, .24))" },
          "50%": { transform: "scale(1.025)", filter: "drop-shadow(0 0 42px rgba(34, 211, 238, .34))" }
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(420%)" }
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        pulseLine: {
          "0%, 100%": { opacity: ".35", transform: "translateX(-12%)" },
          "50%": { opacity: ".9", transform: "translateX(12%)" }
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" }
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" }
        }
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        breathe: "breathe 5s ease-in-out infinite",
        scan: "scan 4.5s linear infinite",
        marquee: "marquee 26s linear infinite",
        pulseLine: "pulseLine 9s ease-in-out infinite",
        "accordion-down": "accordion-down 0.25s ease-out",
        "accordion-up": "accordion-up 0.25s ease-out"
      }
    }
  },
  plugins: [tailwindcssAnimate]
};

export default config;
