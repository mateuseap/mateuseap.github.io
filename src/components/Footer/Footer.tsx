import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FiFileText, FiMail } from 'react-icons/fi';
import {
  BLOG_URL,
  CONTACT_EMAIL,
  HALORA_URL,
  SOCIAL_MEDIAS,
} from '../../constants';
import { CV_DIALOG_ID } from '../CvDialog/CvDialog';
import Logo from '../Logo/Logo';

const PHONE_LABEL = '+55 (81) 98438-8381';
const PHONE_HREF = 'tel:+5581984388381';

function Footer() {
  const { t } = useTranslation();
  // The year written by the build may be last year's: draw it again once running.
  const [running, setRunning] = useState(false);
  useEffect(() => setRunning(true), []);

  return (
    <footer id='contact' className='ha-footer ha-anchor'>
      <div className='ha-container'>
        <div className='ha-footer__grid'>
          <div className='footer-cta'>
            <Logo size={40} />
            <p className='ha-lede'>{t('footer.pitch')}</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className='ha-button ha-button--primary'
            >
              <FiMail aria-hidden='true' />
              {t('footer.contact')}
            </a>
          </div>

          <div>
            <h2 className='ha-footer__title'>{t('footer.connect')}</h2>
            <ul className='ha-footer__links'>
              {SOCIAL_MEDIAS.map(({ url, label }) => (
                <li key={url}>
                  <a href={url} target='_blank' rel='noopener noreferrer'>
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <a href={BLOG_URL} target='_blank' rel='noopener noreferrer'>
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className='ha-footer__title'>{t('footer.getInTouch')}</h2>
            <ul className='ha-footer__links'>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </li>
              <li>
                <a href={PHONE_HREF}>{PHONE_LABEL}</a>
              </li>
              <li>
                <button
                  type='button'
                  className='ha-link ha-link--subtle ha-link--plain link-btn'
                  data-ha-dialog-open={CV_DIALOG_ID}
                >
                  <FiFileText aria-hidden='true' size={16} />
                  {t('footer.cv')}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className='ha-footer__bottom footer-bottom'>
          <p>
            &copy;{' '}
            <span key={String(running)} suppressHydrationWarning>
              {new Date().getFullYear()}
            </span>{' '}
            Mateus Elias. {t('footer.rights')}
          </p>
          <a
            href={HALORA_URL}
            target='_blank'
            rel='noopener noreferrer'
            className='ha-link ha-link--subtle ha-link--plain'
          >
            {t('footer.builtWith')}
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
