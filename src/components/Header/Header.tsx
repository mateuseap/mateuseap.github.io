import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FiArrowUpRight } from 'react-icons/fi';
import clsx from 'clsx';
import { BLOG_URL } from '../../constants';
import Logo from '../Logo/Logo';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import LanguageSwitcher from '../LanguageSwitcher/LanguageSwitcher';

function Header() {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={clsx('topbar', scrolled && 'is-scrolled')}>
      <div className='topbar-inner'>
        <a href='#top' className='brand' aria-label='mateuseap'>
          <Logo size={30} />
          <span>mateuseap</span>
        </a>

        <nav aria-label={t('nav.label')} className='nav-links'>
          <a href='#skills'>{t('nav.skills')}</a>
          <a href='#projects'>{t('nav.projects')}</a>
          <a href='#contact'>{t('nav.contact')}</a>
          <a href={BLOG_URL} target='_blank' rel='noopener noreferrer'>
            {t('header.blog')}
            <FiArrowUpRight size={14} aria-hidden='true' />
          </a>
        </nav>

        <div className='topbar-tools'>
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

export default Header;
