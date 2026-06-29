/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        beast: {
          red: "#E31E24",
          "red-dark": "#C2161B",
          black: "#0D0D0D",
          ink: "#1A1A1A",
          gray: "#6B6B6B",
          line: "#E5E5E5",
          off: "#FAFAFA",
        },
      },
      fontFamily: {
        display: ["'Anton'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.2em",
      },
    },
  },
  plugins: [],
};
