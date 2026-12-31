// Halora, minus the components this page does not use (code, prose, reveal).
import '@originlabsbr/halora/tokens.css';
import '@originlabsbr/halora/base.css';
import '@originlabsbr/halora/components/blocks.css';
import '@originlabsbr/halora/components/button.css';
import '@originlabsbr/halora/components/card.css';
import '@originlabsbr/halora/components/chip.css';
import '@originlabsbr/halora/components/dialog.css';
import '@originlabsbr/halora/components/header.css';
import '@originlabsbr/halora/components/lights.css';
import '@originlabsbr/halora/components/media.css';
import '@originlabsbr/halora/components/toggles.css';
import '@originlabsbr/halora/components/typography.css';
import './index.css';
import './i18n';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { ThemeProvider } from './theme/ThemeProvider';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Could not find the root element');
}
const app = (
  <ThemeProvider>
    <App />
  </ThemeProvider>
);

// The build writes the page at "/" in English (prerender.js): React takes it as
// it is. Another stored language (marked by index.html) or address draws anew.
const { classList } = document.documentElement;
if (
  rootElement.firstElementChild &&
  window.location.pathname === '/' &&
  !classList.contains('translating')
) {
  hydrateRoot(rootElement, app);
} else {
  rootElement.textContent = '';
  createRoot(rootElement).render(app);
  classList.remove('translating');
}
