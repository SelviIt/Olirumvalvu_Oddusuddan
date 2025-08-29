/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#476E9D", // Primary color
          dark: "#345178", // Darker shade of primary
          light: "#7895B7", // Lighter shade of primary
          background: "#D2E7F9", // For bg color
        },
      },
    },
  },
  plugins: [],
};
