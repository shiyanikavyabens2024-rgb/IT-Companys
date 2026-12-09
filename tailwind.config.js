/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          primary: "#080D1C",
          secondary: "#111A35",
        },
        electric: "#2563EB",
        purpleAccent: "#8B5CF6",
        cyanAccent: "#22D3EE",
        lightGray: "#CBD5E1",
      },
      fontFamily: {
        display: ['"Bahnschrift"', '"Segoe UI Variable Display"', '"Segoe UI"', "sans-serif"],
        sans: ['"Segoe UI Variable Display"', '"Segoe UI"', "system-ui", "sans-serif"],
        mono: ['"Cascadia Code"', '"Consolas"', "monospace"],
      },
      boxShadow: {
        glow: "0 0 36px rgba(37, 99, 235, 0.35), 0 0 64px rgba(139, 92, 246, 0.22)",
        cyan: "0 0 24px rgba(34, 211, 238, 0.3)",
      },
    },
  },
  plugins: [],
};
