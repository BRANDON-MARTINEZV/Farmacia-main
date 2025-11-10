/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: 'class',
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
 
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#6EE7B7',  // verde claro
          DEFAULT: '#10B981', // verde principal (farmacia)
          dark: '#047857',    // verde oscuro
        },
        secondary: {
          light: '#D1FAE5',
          DEFAULT: '#A7F3D0',
          dark: '#6EE7B7',
        },
        neutral: {
          light: '#F9FAFB',
          DEFAULT: '#F3F4F6',
          dark: '#111827',
        },
      },
    },
  },
  plugins: [],
};
