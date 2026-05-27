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
        // Brand palette
        primary: "#00C2A8",
        "primary-dark": "#00A892",
        secondary: "#7B61FF",
        "secondary-dark": "#5B43E0",
        accent: "#FFB547",
        "accent-dark": "#F59E0B",
        bg: "#F8FAFC",
        card: "#FFFFFF",
        ink: "#0F172A",
        "ink-light": "#475569",
        muted: "#94A3B8",
        whatsapp: "#25D366",
        // Legacy aliases used through the codebase
        dark: "#0F172A",
        "dark-light": "#475569",
        // Color scales (teal & indigo retuned to brand)
        teal: {
          50: "#E6FBF7",
          100: "#CCF7EF",
          200: "#99EFDF",
          300: "#66E7CF",
          400: "#33DFBF",
          500: "#00C2A8",
          600: "#00A892",
          700: "#008E7C",
        },
        indigo: {
          50: "#EFEBFF",
          100: "#DED7FF",
          200: "#BCB0FF",
          300: "#9A91FF",
          400: "#9682FF",
          500: "#7B61FF",
          600: "#5B43E0",
          700: "#3F2BC0",
        },
        rose: { 50: "#FFF1F2", 100: "#FFE4E6", 200: "#FECDD3", 400: "#FB7185", 500: "#F43F5E", 600: "#E11D48" },
        amber: { 50: "#FFF7E6", 100: "#FFEDC2", 200: "#FFDF94", 400: "#FFC56B", 500: "#FFB547", 600: "#F59E0B" },
        emerald: { 50: "#ECFDF5", 100: "#D1FAE5", 200: "#A7F3D0", 400: "#34D399", 500: "#10B981", 600: "#059669" },
        sky: { 50: "#F0F9FF", 100: "#E0F2FE", 200: "#BAE6FD", 400: "#38BDF8", 500: "#0EA5E9", 600: "#0284C7" },
        violet: { 50: "#F5F3FF", 100: "#EDE9FE", 200: "#DDD6FE", 400: "#A78BFA", 500: "#8B5CF6", 600: "#7C3AED" },
        coral: { 50: "#FFF7ED", 100: "#FFEDD5", 200: "#FED7AA", 400: "#FB923C", 500: "#F97316", 600: "#EA580C" },
        gray: {
          50: "#F8FAFC",
          100: "#F1F5F9",
          200: "#E2E8F0",
          300: "#CBD5E1",
          400: "#94A3B8",
          500: "#64748B",
          600: "#475569",
          700: "#334155",
          800: "#1E293B",
          900: "#0F172A",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ["Poppins", "Inter", "system-ui", "sans-serif"],
        display: ["Poppins", "Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        soft: "0 10px 30px rgba(15, 23, 42, 0.05)",
        medium: "0 16px 40px rgba(15, 23, 42, 0.08)",
        elevated: "0 24px 60px rgba(15, 23, 42, 0.12)",
        glow: "0 0 32px rgba(0, 194, 168, 0.25)",
        "glow-teal": "0 14px 40px rgba(0, 194, 168, 0.28)",
        "glow-rose": "0 14px 40px rgba(244, 63, 94, 0.22)",
        "glow-indigo": "0 14px 40px rgba(123, 97, 255, 0.28)",
        "glow-amber": "0 14px 40px rgba(255, 181, 71, 0.32)",
        "glow-emerald": "0 14px 40px rgba(16, 185, 129, 0.25)",
        "glow-purple": "0 14px 40px rgba(123, 97, 255, 0.28)",
        "glow-whatsapp": "0 14px 40px rgba(37, 211, 102, 0.32)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-brand": "linear-gradient(135deg, #00C2A8 0%, #7B61FF 100%)",
        "gradient-brand-soft":
          "linear-gradient(135deg, rgba(0,194,168,0.10), rgba(123,97,255,0.10))",
        "gradient-warm": "linear-gradient(135deg, #FFB547 0%, #FB7185 100%)",
        "gradient-page": "linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%)",
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        "float-delayed": "float 10s ease-in-out 3s infinite",
        "pulse-soft": "pulse-soft 4s ease-in-out infinite",
        blob: "blob 18s ease-in-out infinite",
        "blob-delayed": "blob 22s ease-in-out 4s infinite",
        "blob-slow": "blob 26s ease-in-out 2s infinite",
        glow: "glow 3.5s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-24px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.75" },
        },
        blob: {
          "0%, 100%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(40px, -40px) scale(1.08)" },
          "66%": { transform: "translate(-30px, 30px) scale(0.95)" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 24px rgba(0,194,168,0.30)" },
          "50%": { boxShadow: "0 0 44px rgba(123,97,255,0.45)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
