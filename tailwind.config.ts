import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0A5CF5",
          light: "#4D85FF",
          dark: "#053BA3"
        },
        accent: "#45E5D4",
        slate: {
          950: "#0B1826"
        }
      },
      backgroundImage: {
        "grid-radial":
          "radial-gradient(circle at center, rgba(69,229,212,0.6), transparent 55%), linear-gradient(135deg, rgba(13,37,63,0.6) 0%, rgba(7,24,43,0.9) 100%)",
        "signal-lines":
          "linear-gradient(120deg, rgba(69,229,212,0.2) 0%, rgba(10,92,245,0.05) 60%), radial-gradient(circle at 80% 20%, rgba(77,133,255,0.25), transparent 55%)"
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 40px rgba(69,229,212,0.35)"
      }
    }
  },
  plugins: []
};

export default config;
