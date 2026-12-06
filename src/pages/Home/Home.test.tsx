import { fireEvent, render, screen, within } from '@testing-library/react';
import { CV_PREVIEW_URL, PROJECTS } from '../../constants';
import { ThemeProvider } from '../../theme/ThemeProvider';
import Home from './Home';

const renderHome = () => render(<Home />, { wrapper: ThemeProvider });

const GITHUB_PROFILE = 'https://github.com/mateuseap';

beforeEach(() => {
  window.history.replaceState(null, '', '/');
});

test('links to the GitHub profile exactly once in the hero', () => {
  const { container } = renderHome();
  const hero = container.querySelector('#top') as HTMLElement;
  const links = within(hero)
    .getAllByRole('link')
    .filter(a => a.getAttribute('href')?.replace(/\/$/, '') === GITHUB_PROFILE);
  expect(links).toHaveLength(1);
});

test('places Skills above Projects', () => {
  const { container } = renderHome();
  const skills = container.querySelector('#skills') as HTMLElement;
  const projects = container.querySelector('#projects') as HTMLElement;
  expect(
    skills.compareDocumentPosition(projects) & Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
});

test('restores the removed projects and labels the hiring challenges', () => {
  renderHome();
  const ids = PROJECTS.map(p => p.id);
  expect(ids.slice(0, 6)).toEqual([
    'homelab',
    'chesskernel',
    'capoaberto',
    'gabarito',
    'pixelhub',
    'mixtape',
  ]);
  ['oncase', 'festalab', '2048', 'chess'].forEach(id =>
    expect(ids).toContain(id),
  );
  expect(
    screen.getByRole('heading', { name: 'Oncase Full Stack Challenge' }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: 'FestaLab Challenge' }),
  ).toBeInTheDocument();
  expect(screen.getAllByText('Technical challenge')).toHaveLength(2);
  const frog = PROJECTS.find(p => p.id === 'frogNinja');
  expect(frog?.deployedAppUrl).toBe(
    'https://beta.simmer.io/@Meap018/frog-ninja',
  );
});

test('loads the CV iframe only after opening the dialog', () => {
  const { container } = renderHome();
  expect(container.querySelector('iframe')).toBeNull();

  fireEvent.click(screen.getAllByRole('button', { name: 'View my CV' })[0]);
  const frame = container.querySelector('iframe') as HTMLIFrameElement;
  expect(frame).toHaveAttribute('src', CV_PREVIEW_URL);
  expect(frame).toHaveAttribute('title', 'Mateus Elias CV (PDF preview)');
  expect(window.location.hash).toBe('#cv');
  expect(screen.getByRole('link', { name: /^Download$/ })).toHaveAttribute(
    'href',
    expect.stringContaining('export=download'),
  );

  fireEvent.keyDown(document, { key: 'Escape' });
  expect(container.querySelector('iframe')).toBeNull();
  expect(window.location.hash).toBe('');
});

test('opens the CV dialog from the #cv deep link', () => {
  window.history.replaceState(null, '', '/#cv');
  const { container } = renderHome();
  expect(container.querySelector('iframe')).not.toBeNull();
});
