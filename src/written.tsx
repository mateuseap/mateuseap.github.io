// The page as it is before any script runs, and llms.txt, for who reads without running them.
// Only prerender.js and the tests use this.
import { renderToString } from 'react-dom/server';
import './i18n';
import en from './i18n/locales/en.json';
import { BLOG_URL, PROJECTS, SOCIAL_MEDIAS } from './constants';
import Home from './pages/Home/Home';
import { ThemeProvider } from './theme/ThemeProvider';

// BrowserRouter adds no element, so this is the same markup App draws at "/".
// React writes `autofocus` on the server but never on the client; dropping it
// keeps the CV dialog focusing what it focuses today.
export const written = () =>
  renderToString(
    <ThemeProvider>
      <Home />
    </ThemeProvider>,
  ).replace(/ autofocus=""/gi, '');

const projects = () =>
  PROJECTS.map(({ id, name, deployedAppUrl, githubRepoUrl }) => {
    const items: Record<string, string> = en.projects.items;
    const [url, code] = [deployedAppUrl, githubRepoUrl].filter(Boolean);
    return `- ${url ? `[${name}](${url})` : name}: ${items[id]}${code ? ` ([code](${code}))` : ''}`;
  }).join('\n');

export const llms = () => `# Mateus Elias

> ${en.hero.role}. ${en.hero.bio}

- ${en.hero.education}
- ${en.hero.location}

## ${en.projects.title}

${projects()}

## ${en.footer.connect}

${SOCIAL_MEDIAS.map(({ label, url }) => `- [${label}](${url})`).join('\n')}
- [Blog](${BLOG_URL})
`;
