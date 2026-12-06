import { render } from '@testing-library/react';
import { ThemeProvider } from '../../theme/ThemeProvider';
import Particles from './Particles';
import {
  MAX_PARTICLES,
  MIN_PARTICLES,
  MIN_Z,
  PALETTES,
  advance,
  createField,
  depthFade,
  particleCount,
} from './particles';

test('particle count scales with viewport area and stays clamped', () => {
  const mobile = particleCount(390, 844);
  const desktop = particleCount(1440, 900);
  expect(mobile).toBeLessThan(desktop);
  expect(mobile).toBeGreaterThanOrEqual(MIN_PARTICLES);
  expect(particleCount(7680, 4320)).toBe(MAX_PARTICLES);
  expect(particleCount(0, 0)).toBe(0);
});

test('particles drift toward the viewer and are recycled before reaching it', () => {
  let n = 0;
  const rand = () => (n++ % 10) / 10;
  const field = createField(20, PALETTES.dark, rand);
  for (let i = 0; i < 5000; i += 1) advance(field, 1, PALETTES.dark, rand);
  expect(field.every(p => p.z > MIN_Z && p.z <= 1)).toBe(true);
});

test('depth fade is invisible at both ends of the trip', () => {
  expect(depthFade(1)).toBe(0);
  expect(depthFade(MIN_Z)).toBe(0);
  expect(depthFade(0.5)).toBe(1);
});

test('palettes keep particles subtle in both themes', () => {
  expect(PALETTES.dark.maxAlpha).toBeLessThanOrEqual(0.75);
  expect(PALETTES.light.maxAlpha).toBeLessThanOrEqual(0.5);
});

test('renders an aria-hidden canvas without starting animation synchronously', () => {
  const raf = jest.spyOn(window, 'requestAnimationFrame');
  const { container } = render(<Particles />, { wrapper: ThemeProvider });
  const canvas = container.querySelector('canvas') as HTMLCanvasElement;
  expect(canvas).toHaveAttribute('aria-hidden', 'true');
  expect(raf).not.toHaveBeenCalled();
  raf.mockRestore();
});
