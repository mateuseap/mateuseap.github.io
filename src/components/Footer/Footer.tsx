import { useTranslation } from 'react-i18next';
import { FiFileText, FiMail } from 'react-icons/fi';
import { BLOG_URL, CONTACT_EMAIL, CV_URL, SOCIAL_MEDIAS } from '../../constants';
import Logo from '../Logo/Logo';

const PHONE_LABEL = '+55 (81) 98438-8381';
const PHONE_HREF = 'tel:+5581984388381';

function Footer() {
  const { t } = useTranslation();

  return (
    <footer id='contact' className='footer'>
      <div className='page'>
        <div className='footer-grid'>
          <div className='footer-cta'>
            <Logo size={40} />
            <p className='lede'>{t('footer.pitch')}</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className='btn btn-acc'
              target='_blank'
              rel='noopener noreferrer'
            >
              <FiMail aria-hidden='true' />
              {t('footer.contact')}
            </a>
          </div>

          <div>
            <h2>{t('footer.connect')}</h2>
            <ul className='footer-links'>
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
            <h2>{t('footer.getInTouch')}</h2>
            <ul className='footer-links'>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </li>
              <li>
                <a href={PHONE_HREF}>{PHONE_LABEL}</a>
              </li>
              <li>
                <a href={CV_URL} target='_blank' rel='noopener noreferrer'>
                  <FiFileText
                    aria-hidden='true'
                    size={16}
                    style={{ marginRight: 8 }}
                  />
                  {t('footer.cv')}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className='footer-bottom'>
          &copy; {new Date().getFullYear()} Mateus Elias. {t('footer.rights')}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
