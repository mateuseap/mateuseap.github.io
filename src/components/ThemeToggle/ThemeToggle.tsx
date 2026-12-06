import { useTranslation } from 'react-i18next';
import { FiMoon, FiSun } from 'react-icons/fi';
import { useTheme } from '../../theme/ThemeProvider';

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useTranslation();
  const isDark = theme === 'dark';
  const label = t(
    isDark ? 'header.toggleThemeToLight' : 'header.toggleThemeToDark',
  );

  return (
    <button
      type='button'
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className='icon-btn'
    >
      {isDark ? (
        <FiSun aria-hidden='true' size={18} />
      ) : (
        <FiMoon aria-hidden='true' size={18} />
      )}
    </button>
  );
}

export default ThemeToggle;
