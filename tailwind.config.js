/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bacground_light: "#FFFFFF",    
        background_dark: "#F9FAFB",     
        accent: "#b91a1aff",    
        accent_hover: "#7f1414ff",
        accent_border: "#b91a1a26",
        footer: "#2e0909ff",
        normal: "#000"
      },
      fontFamily: {
        heading: ["Merriweather", "serif"],     // headings
        body: ["Inter", "sans-serif"],          // main content
      },
    },
  },
  plugins: [],

}
