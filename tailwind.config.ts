import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Rustic premium palette
        brand: {
          terra: "#A0522D",        // Terra bruciata / Sienna
          "terra-dark": "#8B4513",  // Saddle brown
          "terra-light": "#CD853F", // Peru
          cuoio: "#D2691E",        // Chocolate / leather
          "cuoio-light": "#DEB887", // Burlywood
          denim: "#36454F",        // Charcoal denim
          "denim-light": "#5F6B7A",
          panna: "#FAF0E6",        // Linen / cream
          "panna-dark": "#F5E6D3",
          gold: "#DAA520",         // Goldenrod
          "gold-light": "#F0C75E",
          sage: "#87A96B",         // Sage green
        },
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: "var(--card)",
        "card-foreground": "var(--card-foreground)",
        border: "var(--border)",
        muted: "var(--muted)",
        "muted-foreground": "var(--muted-foreground)",
        accent: "var(--accent)",
        "accent-foreground": "var(--accent-foreground)",
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "hero-pattern": "url('/images/hero-bg.jpg')",
        "leather-texture": "url('/images/leather-texture.png')",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.5s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
