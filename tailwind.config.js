/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Space Grotesk",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      colors: {
        paper: "#f7f6f2",
        paperdeep: "#edede5",
        ink: "#12120f",
        inksoft: "#54544c",
        inkmute: "#8d8d84",
        hair: "#d9d7ce",
      },
      letterSpacing: {
        wider2: "0.2em",
      },
    },
  },
  plugins: [],
};