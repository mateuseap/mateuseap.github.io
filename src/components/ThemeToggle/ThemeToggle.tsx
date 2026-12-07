import { FiMoon, FiSun } from 'react-icons/fi';

// Halora handles the click, the aria-label and the title (see ThemeProvider).
// CSS shows the sun in dark mode and the moon in light mode.
function ThemeToggle() {
  return (
    <button
      type='button'
      data-ha-theme-toggle
      className='ha-icon-button ha-icon-button--sm ha-theme-toggle'
    >
      <span className='ha-theme-toggle__sun'>
        <FiSun aria-hidden='true' size={18} />
      </span>
      <span className='ha-theme-toggle__moon'>
        <FiMoon aria-hidden='true' size={18} />
      </span>
    </button>
  );
}

export default ThemeToggle;
