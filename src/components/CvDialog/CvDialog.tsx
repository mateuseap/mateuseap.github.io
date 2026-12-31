import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FiDownload, FiExternalLink, FiX } from 'react-icons/fi';
import { initDialogs } from '@originlabsbr/halora/dialog';
import { CV_DOWNLOAD_URL, CV_PREVIEW_URL, CV_URL } from '../../constants';

export const CV_DIALOG_ID = 'cv';

/**
 * CV viewer on a native <dialog>. Halora handles opening (any element with
 * `data-ha-dialog-open="cv"`), Escape, backdrop click, focus return and the
 * `#cv` deep link. React only mirrors the open state so the PDF iframe is
 * created when the dialog opens and removed when it closes.
 */
function CvDialog() {
  const { t } = useTranslation();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const sync = () => {
      const isOpen = dialog.hasAttribute('open');
      setOpen(isOpen);
      if (isOpen) setLoaded(false);
    };
    const observer = new MutationObserver(sync);
    observer.observe(dialog, { attributes: true, attributeFilter: ['open'] });
    const destroy = initDialogs({ hash: true });
    sync();

    return () => {
      observer.disconnect();
      destroy();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      id={CV_DIALOG_ID}
      className='ha-dialog ha-dialog--lg'
      aria-labelledby='cv-title'
    >
      <div className='ha-dialog__header'>
        <h2 id='cv-title' className='ha-dialog__title'>
          {t('cv.title')}
        </h2>
        <div className='cv-links'>
          <a
            href={CV_URL}
            target='_blank'
            rel='noopener noreferrer'
            className='ha-button ha-button--secondary ha-button--sm'
          >
            <FiExternalLink aria-hidden='true' />
            {t('cv.openDrive')}
          </a>
          <a
            href={CV_DOWNLOAD_URL}
            target='_blank'
            rel='noopener noreferrer'
            className='ha-button ha-button--secondary ha-button--sm'
          >
            <FiDownload aria-hidden='true' />
            {t('cv.download')}
          </a>
          <button
            type='button'
            className='ha-icon-button cv-close'
            data-ha-dialog-close
            aria-label={t('cv.close')}
            title={t('cv.close')}
            autoFocus
            // the build drops the attribute React writes on the server only
            suppressHydrationWarning
          >
            <FiX aria-hidden='true' />
          </button>
        </div>
      </div>
      <div className='ha-dialog__body cv-frame'>
        {open && !loaded && (
          <p className='cv-loading' role='status'>
            <span className='spinner' aria-hidden='true' />
            {t('cv.loading')}
          </p>
        )}
        {open && (
          <iframe
            src={CV_PREVIEW_URL}
            title={t('cv.iframeTitle')}
            loading='lazy'
            onLoad={() => setLoaded(true)}
            allow='fullscreen'
            referrerPolicy='no-referrer'
          />
        )}
      </div>
      <p className='cv-fallback'>{t('cv.fallback')}</p>
    </dialog>
  );
}

export default CvDialog;
