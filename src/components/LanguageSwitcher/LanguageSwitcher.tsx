import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES } from '../../i18n';

function LanguageSwitcher() {
  const { i18n, t } = useTranslation();

  const activeCode =
    SUPPORTED_LANGUAGES.find(lang => lang.code === i18n.language)?.code ??
    SUPPORTED_LANGUAGES.find(lang => i18n.language?.startsWith(lang.code))
      ?.code ??
    'en';

  const changeLanguage = (code: string) => {
    if (code !== activeCode) {
      i18n.changeLanguage(code);
    }
  };

  return (
    <div
      role='group'
      aria-label={t('header.changeLanguage')}
      className='ha-segmented'
    >
      {SUPPORTED_LANGUAGES.map(lang => (
        <button
          key={lang.code}
          type='button'
          className='ha-segmented__item'
          onClick={() => changeLanguage(lang.code)}
          aria-pressed={lang.code === activeCode}
          aria-label={`${lang.short} ${lang.label}`}
          title={lang.label}
        >
          {lang.short}
        </button>
      ))}
    </div>
  );
}

export default LanguageSwitcher;
