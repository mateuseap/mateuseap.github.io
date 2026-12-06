import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useTranslation } from 'react-i18next';
import { FiDownload, FiExternalLink, FiX } from 'react-icons/fi';
import { CV_DOWNLOAD_URL, CV_PREVIEW_URL, CV_URL } from '../../constants';

const CV_HASH = '#cv';

interface CvContextValue {
  openCv: () => void;
}

const CvContext = createContext<CvContextValue>({ openCv: () => undefined });

export const useCv = () => useContext(CvContext);

function CvDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useTranslation();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setLoaded(false);
      // jsdom and very old browsers lack showModal; fall back to a plain open.
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    } else if (!open && dialog.open) {
      if (typeof dialog.close === 'function') dialog.close();
      else dialog.removeAttribute('open');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <dialog
      ref={dialogRef}
      className='cv-dialog'
      aria-labelledby='cv-title'
      onCancel={event => {
        event.preventDefault();
        onClose();
      }}
      onClose={() => open && onClose()}
      onClick={event => {
        // A click on the backdrop targets the dialog element itself.
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <div className='cv-panel'>
        <div className='cv-head'>
          <h2 id='cv-title'>{t('cv.title')}</h2>
          <div className='cv-links'>
            <a
              href={CV_URL}
              target='_blank'
              rel='noopener noreferrer'
              className='btn btn-glass btn-sm'
            >
              <FiExternalLink aria-hidden='true' />
              {t('cv.openDrive')}
            </a>
            <a
              href={CV_DOWNLOAD_URL}
              target='_blank'
              rel='noopener noreferrer'
              className='btn btn-glass btn-sm'
            >
              <FiDownload aria-hidden='true' />
              {t('cv.download')}
            </a>
            <button
              type='button'
              className='icon-btn cv-close'
              onClick={onClose}
              aria-label={t('cv.close')}
              title={t('cv.close')}
              autoFocus
            >
              <FiX aria-hidden='true' />
            </button>
          </div>
        </div>
        <div className='cv-frame'>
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
      </div>
    </dialog>
  );
}

export function CvProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  const openCv = useCallback(() => {
    setOpen(true);
    if (window.location.hash !== CV_HASH) {
      window.history.replaceState(null, '', CV_HASH);
    }
  }, []);

  const closeCv = useCallback(() => {
    setOpen(false);
    if (window.location.hash === CV_HASH) {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search,
      );
    }
  }, []);

  // Deep link: /#cv opens the viewer, also when the hash changes later.
  useEffect(() => {
    const sync = () => {
      if (window.location.hash === CV_HASH) setOpen(true);
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  const value = useMemo(() => ({ openCv }), [openCv]);

  return (
    <CvContext.Provider value={value}>
      {children}
      <CvDialog open={open} onClose={closeCv} />
    </CvContext.Provider>
  );
}
