/** @type {import('tailwindcss').Config} */
export default {
  // Tell Tailwind to look inside these folders for class names.
  // Without this, Tailwind won't generate the CSS for your classes.
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  // "class" strategy means dark mode is activated by adding the "dark" class to <html>.
  // This lets us manually control dark mode with JavaScript (via ThemeContext).
  darkMode: "class",

  theme: {
    extend: {
      // Custom font family so we can use "font-sans" with our preferred fonts.
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      // Custom colors that match our design system.
      colors: {
        primary: "#2563EB",
        success: "#22C55E",
        warning: "#F59E0B",
        danger: "#EF4444",
      },
    },
  },

  plugins: [],
};
