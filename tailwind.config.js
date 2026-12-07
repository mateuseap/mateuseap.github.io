/** @type {import('tailwindcss').Config} */
module.exports = {
  // Colors, fonts and the dark variant come from Halora: tokens live in
  // @originlabsbr/halora/css and the preset maps them to utility keys. The preset also
  // disables preflight, so Halora's layered reset is not overridden.
  presets: [require('@originlabsbr/halora/tailwind-preset')],
  darkMode: ['class', '[data-theme="dark"]'],
  content: ['./public/index.html', './src/**/*.{js,jsx,ts,tsx}'],
};
