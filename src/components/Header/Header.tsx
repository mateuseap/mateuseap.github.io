import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { FiArrowUpRight, FiFileText, FiMenu, FiX } from 'react-icons/fi';
import { initHeader } from '@originlabsbr/halora/header';
import { BLOG_URL } from '../../constants';
import { CV_DIALOG_ID } from '../CvDialog/CvDialog';
import Logo from '../Logo/Logo';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import LanguageSwitcher from '../LanguageSwitcher/LanguageSwitcher';

function Header() {
  const { t, i18n } = useTranslation();
  const menuButton = useRef<HTMLButtonElement>(null);

  // Halora toggles `is-scrolled` and wires the phone menu. Re-run when the
  // language changes so the open/close labels are read again.
  useEffect(() => initHeader(), [i18n.language]);

  // The CV dialog opens from the click itself; close the panel first so the
  // dialog does not sit over an open menu.
  const closeMenu = () => {
    if (menuButton.current?.getAttribute('aria-expanded') === 'true') {
      menuButton.current.click();
    }
  };

  return (
    <header className='ha-header ha-header--compact-brand-md'>
      <div className='ha-header__bar'>
        <a
          href='#top'
          className='ha-brand ha-brand--mono'
          aria-label='mateuseap'
        >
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
          <button
            ref={menuButton}
            type='button'
            className='ha-icon-button ha-header__menu-button'
            data-ha-header-menu
            aria-controls='site-menu'
            aria-expanded='false'
            aria-label={t('nav.menuOpen')}
            data-label-close={t('nav.menuClose')}
          >
            <span className='ha-header__menu-open'>
              <FiMenu aria-hidden='true' />
            </span>
            <span className='ha-header__menu-close'>
              <FiX aria-hidden='true' />
            </span>
          </button>
        </div>
      </div>

      <nav
        className='ha-header__panel'
        id='site-menu'
        aria-label={t('nav.menu')}
        hidden
      >
        <ul className='ha-header__panel-links' role='list'>
          <li>
            <a href='#skills'>{t('nav.skills')}</a>
          </li>
          <li>
            <a href='#projects'>{t('nav.projects')}</a>
          </li>
          <li>
            <a href='#contact'>{t('nav.contact')}</a>
          </li>
          <li>
            <a href={BLOG_URL} target='_blank' rel='noopener noreferrer'>
              {t('header.blog')}
            </a>
          </li>
        </ul>
        <div className='ha-header__panel-actions'>
          <button
            type='button'
            className='ha-button ha-button--primary'
            data-ha-dialog-open={CV_DIALOG_ID}
            onClick={closeMenu}
          >
            <FiFileText aria-hidden='true' />
            {t('footer.cv')}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Header;
