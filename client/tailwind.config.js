/** @type {import('tailwindcss').Config} */


module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}", "./public/index.html"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Nunito Sans', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
};

