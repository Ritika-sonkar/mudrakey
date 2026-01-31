import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      /* =========================
         FONTS
      ========================= */
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ["Playfair Display", "serif"],
      },

      /* =========================
         COLORS (LIGHT INDIGO + GOLD)
      ========================= */
      colors: {
        border: "hsl(230 30% 85%)",
        input: "hsl(230 30% 92%)",
        ring: "hsl(230 45% 55%)",

        background: "hsl(0 0% 100%)",
        foreground: "hsl(230 25% 20%)",

        primary: {
          DEFAULT: "hsl(230 45% 55%)",
          foreground: "#ffffff",
        },

        secondary: {
          DEFAULT: "hsl(230 55% 92%)",
          foreground: "hsl(230 25% 20%)",
        },

        muted: {
          DEFAULT: "hsl(230 40% 96%)",
          foreground: "hsl(230 20% 45%)",
        },

        accent: {
          DEFAULT: "hsl(43 65% 85%)",
          foreground: "hsl(230 25% 20%)",
        },

        card: {
          DEFAULT: "#ffffff",
          foreground: "hsl(230 25% 20%)",
        },

        popover: {
          DEFAULT: "#ffffff",
          foreground: "hsl(230 25% 20%)",
        },

        /* ===== BRAND COLORS ===== */

        indigo: {
          DEFAULT: "hsl(230 45% 55%)",
          light: "hsl(230 55% 94%)",
          soft: "hsl(230 55% 97%)",
          dark: "hsl(230 45% 40%)",
        },

        gold: {
          DEFAULT: "hsl(43 65% 55%)",
          light: "hsl(43 65% 90%)",
          soft: "hsl(43 65% 96%)",
        },

        sidebar: {
          DEFAULT: "hsl(230 55% 97%)",
          foreground: "hsl(230 25% 20%)",
          primary: "hsl(230 45% 55%)",
          "primary-foreground": "#ffffff",
          accent: "hsl(43 65% 90%)",
          "accent-foreground": "hsl(230 25% 20%)",
          border: "hsl(230 30% 90%)",
          ring: "hsl(230 45% 55%)",
        },
      },

      /* =========================
         GRADIENT BACKGROUNDS
      ========================= */
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, hsl(230 55% 96%) 0%, #ffffff 45%, hsl(43 65% 95%) 100%)",

        "section-gradient":
          "linear-gradient(180deg, hsl(230 55% 97%) 0%, #ffffff 100%)",

        "card-gradient":
          "linear-gradient(145deg, #ffffff 0%, hsl(230 55% 98%) 100%)",
      },

      /* =========================
         BORDER RADIUS
      ========================= */
      borderRadius: {
        lg: "14px",
        md: "10px",
        sm: "8px",
      },

      /* =========================
         ANIMATIONS
      ========================= */
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-gold": {
          "0%, 100%": { boxShadow: "0 0 0 0 hsl(43 65% 55% / 0.35)" },
          "50%": { boxShadow: "0 0 0 10px hsl(43 65% 55% / 0)" },
        },
      },

      animation: {
        "fade-in": "fade-in 0.6s ease-out",
        "slide-in": "slide-in 0.6s ease-out",
        "pulse-gold": "pulse-gold 2s infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
