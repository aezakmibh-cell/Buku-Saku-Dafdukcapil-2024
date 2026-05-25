import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palette terinspirasi dokumen resmi pemerintah Indonesia: merah marun + emas + krem
        ink: {
          50: "#FAF8F4",
          100: "#F2EDE3",
          200: "#E5DBC8",
          300: "#C9B894",
          400: "#9C8866",
          500: "#6E5F44",
          600: "#4A3F2D",
          700: "#322B1F",
          800: "#1F1A12",
          900: "#0F0C08",
        },
        marun: {
          50: "#FDF4F4",
          100: "#FBE6E6",
          200: "#F4C5C5",
          300: "#E89999",
          400: "#D86A6A",
          500: "#B53F3F",
          600: "#8B1A1A",
          700: "#6F1414",
          800: "#5A1010",
          900: "#3E0B0B",
        },
        gold: {
          50: "#FBF7EC",
          100: "#F4EBCC",
          200: "#E8D294",
          300: "#D7B65A",
          400: "#C8A35C",
          500: "#A78440",
          600: "#85692F",
          700: "#5F4B20",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-plex-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: "none",
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;
