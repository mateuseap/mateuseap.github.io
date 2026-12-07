import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FiArrowUpRight } from 'react-icons/fi';
import { initHeader } from '@originlabsbr/halora/header';
import { BLOG_URL } from '../../constants';
import Logo from '../Logo/Logo';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import LanguageSwitcher from '../LanguageSwitcher/LanguageSwitcher';

function Header() {
  const { t } = useTranslation();

  // Halora toggles `is-scrolled`: transparent bar at the top, glass pill after.
  useEffect(() => initHeader(), []);

  return (
    <header className='ha-header ha-header--compact-brand-md'>
      <div className='ha-header__bar'>
        <a href='#top' className='ha-brand ha-brand--mono' aria-label='mateuseap'>
          <Logo size={30} />
          <span className='ha-brand__name'>mateuseap</span>
        </a>

        <nav aria-label={t('nav.label')} className='ha-header__nav'>
          <a href='#skills'>{t('nav.skills')}</a>
          <a href='#projects'>{t('nav.projects')}</a>
          <a href='#contact'>{t('nav.contact')}</a>
          <a href={BLOG_URL} target='_blank' rel='noopener noreferrer'>
            {t('header.blog')}
            <FiArrowUpRight size={14} aria-hidden='true' />
          </a>
        </nav>

        <div className='ha-header__actions'>
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

export default Header;
