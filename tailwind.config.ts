import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{md,mdx}",
    "./config/**/*.{js,ts}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#090A0F",
          charcoal: "#13151E",
          red: "#E50914",
          bright: "#FF3030",
          deep: "#8B0000",
          coral: "#F97316",
          white: "#FFFFFF",
          offwhite: "#F8F9FC",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "-apple-system", "sans-serif"],
        display: ["var(--font-poppins)", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-poppins)", "system-ui", "-apple-system", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-light":
          "radial-gradient(circle at 12% 18%, rgba(229, 9, 20, 0.08), transparent 42%), radial-gradient(circle at 86% 15%, rgba(99, 102, 241, 0.09), transparent 44%), radial-gradient(circle at 75% 82%, rgba(249, 115, 22, 0.08), transparent 42%), linear-gradient(180deg, #FFFFFF 0%, #F8F9FC 100%)",
        "hero-dark":
          "radial-gradient(circle at 15% 20%, rgba(229, 9, 20, 0.22), transparent 45%), radial-gradient(circle at 85% 20%, rgba(99, 102, 241, 0.14), transparent 45%), linear-gradient(135deg, #090A0F 0%, #11131C 55%, #1E0E14 100%)",
        "cta-crimson":
          "radial-gradient(circle at 85% 20%, rgba(249, 115, 22, 0.22), transparent 45%), linear-gradient(125deg, #11131C 0%, #1B1421 45%, #5C0B16 82%, #C8101C 100%)",
      },
      boxShadow: {
        "red-glow": "0 10px 30px -8px rgba(229, 9, 20, 0.35)",
        "card-dark": "0 18px 45px -18px rgba(0, 0, 0, 0.65)",
        "card-light": "0 16px 38px -18px rgba(15, 23, 42, 0.1)",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.04)" },
        },
      },
      animation: {
        "pulse-glow": "pulse-glow 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
