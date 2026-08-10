import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    fontFamily: {
      sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
    },
    fontWeight: {
      light: "300",
      bold: "700",
    },
    colors: {
      ink: "#0A0A0A",
      paper: "#FFFFFF",
      grey: "#8A8F98",
      accent: "#0066FF",
    },
    spacing: {
      0: "0rem",
      1: "0.5rem",
      2: "1rem",
      3: "1.5rem",
      4: "2rem",
      5: "2.5rem",
      6: "3rem",
      7: "3.5rem",
      8: "4rem",
      9: "4.5rem",
      10: "5rem",
      11: "5.5rem",
      12: "6rem",
      14: "7rem",
      16: "8rem",
      20: "10rem",
      24: "12rem",
      28: "14rem",
      32: "16rem",
      36: "18rem",
      40: "20rem",
    },
  },
  plugins: [],
};

export default config;
