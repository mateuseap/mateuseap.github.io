import { useEffect, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { initTheme } from '@originlabsbr/halora/theme';

// Halora owns the theme contract: data-theme on <html>, stored choice, then
// the system preference, then light, and following the system until the
// visitor chooses. The pre-paint script lives in public/index.html and the
// storage key stays `theme` so saved preferences survive.
const STORAGE_KEY = 'theme';

/**
 * Wires Halora's theme behavior to every `[data-ha-theme-toggle]` button.
 * It re-runs when the language changes so the toggle labels are translated.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const { t, i18n } = useTranslation();
  const toLight = t('header.toggleThemeToLight');
  const toDark = t('header.toggleThemeToDark');

  useEffect(() => {
    const controller = initTheme({
      storageKey: STORAGE_KEY,
      labels: { toLight, toDark },
    });
    return () => controller.destroy();
  }, [toLight, toDark, i18n.language]);

  return <>{children}</>;
}
