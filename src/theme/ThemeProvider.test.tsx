import { fireEvent, render, screen } from '@testing-library/react';
import '../i18n';
import ThemeToggle from '../components/ThemeToggle/ThemeToggle';
import { ThemeProvider } from './ThemeProvider';

const renderToggle = () =>
  render(
    <ThemeProvider>
      <ThemeToggle />
    </ThemeProvider>,
  );

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});

test('falls back to light and does not persist until a choice is made', () => {
  renderToggle();
  expect(document.documentElement.dataset.theme).toBe('light');
  expect(window.localStorage.getItem('theme')).toBeNull();
  expect(
    screen.getByRole('button', { name: 'Switch to dark theme' }),
  ).toBeInTheDocument();
});

test('toggling updates data-theme, the label and the stored choice', () => {
  renderToggle();
  fireEvent.click(screen.getByRole('button', { name: 'Switch to dark theme' }));
  expect(document.documentElement.dataset.theme).toBe('dark');
  expect(window.localStorage.getItem('theme')).toBe('dark');
  expect(
    screen.getByRole('button', { name: 'Switch to light theme' }),
  ).toBeInTheDocument();
});

test('keeps a stored choice made by an earlier visit', () => {
  window.localStorage.setItem('theme', 'dark');
  renderToggle();
  expect(document.documentElement.dataset.theme).toBe('dark');
  expect(
    screen.getByRole('button', { name: 'Switch to light theme' }),
  ).toBeInTheDocument();
});
