/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"], // Escanea todo lo que esté en src
  theme: {
    extend: {
      colors: {
        'veterinaria-teal': '#0d9488',
        'veterinaria-dark': '#0f172a',
      },
    },
  },
  plugins: [],
}