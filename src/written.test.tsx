import { act } from '@testing-library/react';
import { hydrateRoot } from 'react-dom/client';
import { CONTACT_EMAIL, PROJECTS } from './constants';
import Home from './pages/Home/Home';
import { ThemeProvider } from './theme/ThemeProvider';
import { llms, written } from './written';

test('the written page is taken over by React without errors', async () => {
  const root = document.createElement('div');
  root.innerHTML = written();
  document.body.append(root);
  expect(root.textContent).toContain('ChessKernel');
  const heading = root.querySelector('h1');
  const errors = jest.spyOn(console, 'error');
  await act(async () => {
    hydrateRoot(
      root,
      <ThemeProvider>
        <Home />
      </ThemeProvider>,
    );
  });
  expect(root.querySelector('h1')).toBe(heading);
  expect(errors).not.toHaveBeenCalled();
});

test('llms.txt lists every project and no e-mail or phone', () => {
  const text = llms();
  PROJECTS.forEach(({ name }) => expect(text).toContain(`- [${name}](https://`));
  expect(text).not.toContain(CONTACT_EMAIL);
  expect(text).not.toMatch(/undefined|mailto:|tel:/);
});
