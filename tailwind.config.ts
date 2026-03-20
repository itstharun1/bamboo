import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        forest: "#0f3d2e",
        bamboo: "#4CAF50",
        cream: "#f5f5dc",
        gold: "#e8c67a",
        ink: "#081611"
      },
      boxShadow: {
        panel: "0 30px 80px -28px rgba(2, 12, 9, 0.5)",
        glow: "0 0 0 1px rgba(255, 235, 180, 0.14), 0 24px 80px -36px rgba(232, 198, 122, 0.45)",
        soft: "0 16px 40px -24px rgba(2, 12, 9, 0.55)"
      },
      backgroundImage: {
        ambiance:
          "radial-gradient(circle at 20% 20%, rgba(232, 198, 122, 0.18), transparent 28%), radial-gradient(circle at 85% 12%, rgba(76, 175, 80, 0.18), transparent 24%), linear-gradient(140deg, rgba(10, 32, 25, 0.98), rgba(15, 61, 46, 0.92) 48%, rgba(5, 22, 17, 0.96))",
        glow:
          "linear-gradient(135deg, rgba(255,255,255,0.16), rgba(255,255,255,0.04))",
        gold:
          "linear-gradient(135deg, rgba(247, 215, 137, 0.92), rgba(232, 198, 122, 0.55), rgba(255, 245, 219, 0.12))"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" }
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0px, 0px, 0px)" },
          "50%": { transform: "translate3d(16px, -18px, 0px)" }
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.28", transform: "scale(1)" },
          "50%": { opacity: "0.56", transform: "scale(1.08)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" }
        }
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        drift: "drift 12s ease-in-out infinite",
        "pulse-soft": "pulseSoft 6s ease-in-out infinite",
        shimmer: "shimmer 8s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
