import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./hooks/**/*.{js,ts,jsx,tsx,mdx}", "./utils/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#020617",
          900: "#07111f",
          800: "#0b172a"
        },
        plasma: {
          cyan: "#22d3ee",
          blue: "#3b82f6",
          purple: "#a855f7",
          magenta: "#d946ef"
        }
      },
      boxShadow: {
        glow: "0 0 32px rgba(34, 211, 238, 0.32)",
        violet: "0 0 42px rgba(168, 85, 247, 0.28)"
      },
      backgroundImage: {
        "radial-grid": "radial-gradient(circle at top left, rgba(34,211,238,.2), transparent 24rem), radial-gradient(circle at top right, rgba(168,85,247,.22), transparent 28rem)",
        "hud-line": "linear-gradient(90deg, transparent, rgba(34,211,238,.65), transparent)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
