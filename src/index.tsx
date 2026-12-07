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
import { createRoot } from 'react-dom/client';
import App from './App';
import { ThemeProvider } from './theme/ThemeProvider';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Could not find the root element');
}
const root = createRoot(rootElement);

root.render(
  <ThemeProvider>
    <App />
  </ThemeProvider>,
);
