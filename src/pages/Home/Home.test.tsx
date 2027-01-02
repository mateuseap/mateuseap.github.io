import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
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
  expect(ids.slice(0, 9)).toEqual([
    'capoaberto',
    'licitacao',
    'bemcasado',
    'chesskernel',
    'pixelhub',
    'rabisco',
    'recifeEntregas',
    'radiola',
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

test('shows Halora as the second project with its links and a footer credit', () => {
  const { container } = renderHome();
  const card = screen
    .getByRole('heading', { name: 'Halora' })
    .closest('article') as HTMLElement;
  expect(
    within(card).getByRole('link', { name: 'Code Halora' }),
  ).toHaveAttribute('href', 'https://github.com/originlabsbr/halora');
  expect(
    within(card).getByRole('link', { name: 'Visit Halora' }),
  ).toHaveAttribute('href', 'https://designsystem.lab.mateuseap.com');
  expect(within(card).getByText('Design tokens')).toBeInTheDocument();
  expect(card.querySelector('img')).toHaveAttribute(
    'src',
    expect.stringContaining('halora-icon'),
  );
  const credit = within(
    container.querySelector('footer') as HTMLElement,
  ).getByRole('link', { name: 'Built with Halora' });
  expect(credit).toHaveAttribute(
    'href',
    'https://designsystem.lab.mateuseap.com',
  );
});

test('loads the CV iframe only after opening the dialog', async () => {
  const { container } = renderHome();
  expect(container.querySelector('iframe')).toBeNull();

  fireEvent.click(screen.getAllByRole('button', { name: 'View my CV' })[0]);
  await waitFor(() => expect(container.querySelector('iframe')).not.toBeNull());
  const frame = container.querySelector('iframe') as HTMLIFrameElement;
  expect(frame).toHaveAttribute('src', CV_PREVIEW_URL);
  expect(frame).toHaveAttribute('title', 'Mateus Elias CV (PDF preview)');
  expect(window.location.hash).toBe('#cv');
  expect(screen.getByRole('link', { name: /^Download$/ })).toHaveAttribute(
    'href',
    expect.stringContaining('export=download'),
  );

  fireEvent.click(screen.getByRole('button', { name: 'Close CV viewer' }));
  await waitFor(() => expect(container.querySelector('iframe')).toBeNull());
  expect(window.location.hash).toBe('');
});

test('opens the CV dialog from the #cv deep link', async () => {
  window.history.replaceState(null, '', '/#cv');
  const { container } = renderHome();
  await waitFor(() => expect(container.querySelector('iframe')).not.toBeNull());
});

test('lists every nav link and the CV action in the phone menu', () => {
  renderHome();
  const menu = document.getElementById('site-menu') as HTMLElement;
  expect(menu).toHaveAttribute('hidden');
  const hrefs = within(menu)
    .getAllByRole('link', { hidden: true })
    .map(a => a.getAttribute('href'));
  expect(hrefs).toEqual([
    '#skills',
    '#projects',
    '#contact',
    expect.stringContaining('blog'),
  ]);
  expect(
    within(menu).getByRole('button', { name: 'View my CV', hidden: true }),
  ).toBeInTheDocument();
});

test('opens the phone menu and closes it when the CV action opens the dialog', async () => {
  const { container } = renderHome();
  const toggle = screen.getByRole('button', { name: 'Open menu' });
  const menu = document.getElementById('site-menu') as HTMLElement;
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  expect(toggle).toHaveAccessibleName('Close menu');
  expect(menu).not.toHaveAttribute('hidden');

  fireEvent.click(within(menu).getByRole('button', { name: 'View my CV' }));
  await waitFor(() => expect(container.querySelector('iframe')).not.toBeNull());
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(menu).toHaveAttribute('hidden');
});

test('scrolls to the section named in the URL hash on load', () => {
  const scrollIntoView = jest.fn();
  Element.prototype.scrollIntoView = scrollIntoView;
  window.history.replaceState(null, '', '/#projects');
  const { container } = renderHome();
  expect(scrollIntoView).toHaveBeenCalledTimes(1);
  expect(scrollIntoView.mock.instances[0]).toBe(
    container.querySelector('#projects'),
  );
});
