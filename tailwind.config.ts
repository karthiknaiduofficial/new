import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "bg-primary": "#080808",
        "bg-card": "#111111",
        "bg-alt": "#0D0D0D",
        gold: "#C9A84C",
        "gold-light": "#E8D48B",
        "gold-glow": "#C9A84C18",
        "text-primary": "#F2EDE4",
        "text-muted": "#8A8577",
        "border-subtle": "#1F1E1A",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.03em",
        label: "0.25em",
      },
      maxWidth: {
        "8xl": "88rem",
      },
      animation: {
        "slow-pulse": "slow-pulse 6s ease-in-out infinite",
        "marquee": "marquee 30s linear infinite",
      },
      keyframes: {
        "slow-pulse": {
          "0%, 100%": { opacity: "0.12", transform: "scale(1)" },
          "50%": { opacity: "0.22", transform: "scale(1.04)" },
        },
        "marquee": {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
