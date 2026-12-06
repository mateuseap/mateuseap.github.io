/** @type {import('tailwindcss').Config} */
module.exports = {
  // Colors, fonts and the dark variant come from Halora: tokens live in
  // @originlabsbr/halora/css and the preset maps them to utility keys.
  presets: [require('@originlabsbr/halora/tailwind-preset')],
  darkMode: ['class', '[data-theme="dark"]'],
  content: ['./public/index.html', './src/**/*.{js,jsx,ts,tsx}'],
  corePlugins: {
    // Preflight is unlayered, so it would beat Halora's layered component CSS
    // (for example `button { background-color: transparent }` over
    // `.ha-button--primary`). Halora ships its own reset in `ha-base`.
    preflight: false,
  },
};
