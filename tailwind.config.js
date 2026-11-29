/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "#050505",
        panel: "#121214",
        main: "#FAFAFA",
        muted: "#8B8B93",
        "accent-primary": "#8B5CF6",
        "accent-secondary": "#EC4899",
      },
      boxShadow: {
        neu: "8px 8px 0px rgba(139, 92, 246, 0.2), -1px -1px 0px rgba(255,255,255,0.05)",
        "neu-inset": "inset 4px 4px 8px rgba(0,0,0,0.5), inset -1px -1px 0px rgba(255,255,255,0.05)",
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        space: ["Space Grotesk", "sans-serif"],
      },
    },
  },
  plugins: [],
}