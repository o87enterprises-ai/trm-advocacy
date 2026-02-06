/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        trm: {
          primary: "#1E3A28",    // Dark Forest
          secondary: "#5A7D5E",  // Sage
          accent: "#D4AF37",     // Gold
          background: "#F5F5F5", // Light Gray
          text: "#1C1C1C",       // Off-black
          border: "#8A9B8F",     // Muted Sage
          success: "#2E7D32",
          error: "#C62828",
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        sans: ['Inter', 'sans-serif'],
        accent: ['Sacramento', 'cursive'],
      },
      boxShadow: {
        'trm-card': '0 2px 8px rgba(0,0,0,0.08)',
        'trm-hover': '0 4px 12px rgba(0,0,0,0.12)',
      },
      borderRadius: {
        'trm': '4px',
      }
    },
  },
  plugins: [],
}