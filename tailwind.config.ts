import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "./constants/**/*.{ts,tsx}",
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
      colors: {
        // Deep Space Dark Theme
        background: "#05050A",
        surface: "#0A0A12",
        surfaceLight: "#12121A",
        border: "rgba(255, 255, 255, 0.08)",
        
        primary: {
          DEFAULT: "#00F0FF",
          dark: "#00B8FF",
          glow: "rgba(0, 240, 255, 0.5)",
        },
        secondary: {
          DEFAULT: "#7000FF",
          dark: "#5000CC",
          glow: "rgba(112, 0, 255, 0.5)",
        },
        accent: {
          DEFAULT: "#FF0055",
          glow: "rgba(255, 0, 85, 0.5)",
        },
        fill: {
          1: "rgba(255, 255, 255, 0.03)",
        },
        bankGradient: "#00F0FF",
        indigo: {
          500: "#6172F3",
          700: "#3538CD",
        },
        success: {
          25: "#F6FEF9",
          50: "#ECFDF3",
          100: "#D1FADF",
          600: "#00F0FF", // Neon Cyan Success
          700: "#027A48",
          900: "#054F31",
        },
        pink: {
          25: "#FEF6FB",
          100: "#FCE7F6",
          500: "#EE46BC",
          600: "#DD2590",
          700: "#C11574",
          900: "#851651",
        },
        blue: {
          25: "#F5FAFF",
          100: "#D1E9FF",
          500: "#2E90FA",
          600: "#1570EF",
          700: "#175CD3",
          900: "#194185",
        },
        sky: {
          1: "#0A0A12",
        },
        black: {
          1: "#000000",
          2: "#121212",
        },
        gray: {
          25: "#05050A",
          200: "rgba(255, 255, 255, 0.1)",
          300: "rgba(255, 255, 255, 0.2)",
          500: "rgba(255, 255, 255, 0.5)",
          600: "rgba(255, 255, 255, 0.6)",
          700: "rgba(255, 255, 255, 0.8)",
          900: "#FFFFFF",
        },
      },
      backgroundImage: {
        "bank-gradient": "linear-gradient(135deg, #00F0FF 0%, #7000FF 100%)",
        "gradient-mesh": "radial-gradient(circle at 50% -20%, #7000ff33, transparent 50%), radial-gradient(circle at 80% 50%, #00f0ff22, transparent 50%)",
        "bank-green-gradient": "linear-gradient(90deg, #01797A 0%, #489399 100%)",
      },
      boxShadow: {
        form: "0px 1px 2px 0px rgba(0, 0, 0, 0.5)",
        chart: "0 0 40px -10px rgba(0, 240, 255, 0.2)",
        profile: "0 0 30px -5px rgba(112, 0, 255, 0.3)",
        creditCard: "0 20px 40px -15px rgba(0, 0, 0, 0.5), 0 0 20px -5px rgba(0, 240, 255, 0.2)",
      },
      fontFamily: {
        inter: "var(--font-inter)",
        "ibm-plex-serif": "var(--font-ibm-plex-serif)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        }
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "float": "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      fontSize: {
        '10': ['10px', '14px'],
        '14': ['14px', '20px'],
        '16': ['16px', '24px'],
        '18': ['18px', '22px'],
        '20': ['20px', '24px'],
        '24': ['24px', '30px'],
        '26': ['26px', '32px'],
        '30': ['30px', '38px'],
        '36': ['36px', '44px'],
        '12': ['12px', '16px'],
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;

export default config;
