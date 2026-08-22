/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1b1b64",
        paper: "#f8f7f4",
        line: "#e2e0da",
        accent: "#c9b6ff",
        lemon: "#ffd93d",
      },
      fontFamily: {
        display: ["Archivo Variable", "Archivo", "Impact", "sans-serif"],
        body: ["Inter Tight Variable", "Inter Tight", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(.65,.02,.16,1)",
      },
    },
  },
  plugins: [],
};
