import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          100: "#fdf5e6",
          200: "#f3e5ab",
          300: "#dada8b",
          400: "#d4af37",
          500: "#aa8c2c",
          600: "#806921",
        },
        celestial: {
          900: "#091321",
          800: "#0d1b2a",
          700: "#1b263b",
        }
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'serif'],
      },
      backgroundImage: {
        'vintage-pattern': "url('/images/vintage-pattern.png')",
        'shiva-top': "url('/images/shiva-header.png')",
      }
    },
  },
  plugins: [],
} satisfies Config;
