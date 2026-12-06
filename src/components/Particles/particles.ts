import type { Theme } from '../../theme/ThemeProvider';

export interface Particle {
  /** Position in world space, -1..1 on each axis, centered on the viewport. */
  x: number;
  y: number;
  /** Depth: 1 is far away, values near MIN_Z are close to the viewer. */
  z: number;
  /** Base radius in CSS pixels at depth 1. */
  size: number;
  /** Index into the palette of the current theme. */
  tone: number;
  /** Per-particle alpha multiplier. */
  alpha: number;
}

export interface Palette {
  /** rgb triplets. Index 0 is the main tone, the rest are warm accents. */
  tones: ReadonlyArray<readonly [number, number, number]>;
  /** Maximum alpha for a particle. */
  maxAlpha: number;
}

export const MIN_Z = 0.12;
export const MAX_PARTICLES = 160;
export const MIN_PARTICLES = 24;
/** One particle per this many square CSS pixels. */
export const AREA_PER_PARTICLE = 9000;
/** Depth units travelled per second. Very slow: a full trip takes ~100 s. */
export const DRIFT_SPEED = 0.009;

export const PALETTES: Record<Theme, Palette> = {
  dark: {
    tones: [
      [250, 250, 250],
      [255, 140, 66],
      [255, 77, 0],
    ],
    maxAlpha: 0.75,
  },
  light: {
    tones: [
      [68, 64, 60],
      [194, 65, 12],
    ],
    maxAlpha: 0.5,
  },
};

/** Particle count scales with viewport area and is clamped. */
export function particleCount(width: number, height: number): number {
  if (!(width > 0) || !(height > 0)) return 0;
  const raw = Math.round((width * height) / AREA_PER_PARTICLE);
  return Math.min(MAX_PARTICLES, Math.max(MIN_PARTICLES, raw));
}

/** Pick a tone: mostly the main one, a few warm accents. */
function pickTone(palette: Palette, rand: () => number): number {
  const r = rand();
  if (palette.tones.length === 1 || r < 0.86) return 0;
  return 1 + Math.floor(rand() * (palette.tones.length - 1));
}

export function createParticle(
  palette: Palette,
  rand: () => number = Math.random,
  z = MIN_Z + rand() * (1 - MIN_Z),
): Particle {
  return {
    x: rand() * 2 - 1,
    y: rand() * 2 - 1,
    z,
    size: 0.8 + rand() * 1.1,
    tone: pickTone(palette, rand),
    alpha: 0.45 + rand() * 0.55,
  };
}

export function createField(
  count: number,
  palette: Palette,
  rand: () => number = Math.random,
): Particle[] {
  return Array.from({ length: count }, () => createParticle(palette, rand));
}

/** Re-roll tones when the theme (and so the palette) changes. */
export function retone(
  field: Particle[],
  palette: Palette,
  rand: () => number = Math.random,
): void {
  for (const p of field) p.tone = pickTone(palette, rand);
}

/** Grow or shrink the field to the target count, keeping existing particles. */
export function resizeField(
  field: Particle[],
  count: number,
  palette: Palette,
  rand: () => number = Math.random,
): Particle[] {
  if (field.length > count) return field.slice(0, count);
  while (field.length < count) field.push(createParticle(palette, rand));
  return field;
}

/** Move particles toward the viewer; recycle the ones that get too close. */
export function advance(
  field: Particle[],
  dt: number,
  palette: Palette,
  rand: () => number = Math.random,
): void {
  for (const p of field) {
    p.z -= DRIFT_SPEED * dt;
    if (p.z <= MIN_Z) {
      p.x = rand() * 2 - 1;
      p.y = rand() * 2 - 1;
      p.z = 1;
      p.tone = pickTone(palette, rand);
    }
  }
}

/** Fade in when far, fade out when close, so recycling is never visible. */
export function depthFade(z: number): number {
  const farIn = Math.min(1, (1 - z) / 0.1);
  const nearOut = Math.min(1, (z - MIN_Z) / 0.18);
  return Math.max(0, Math.min(farIn, nearOut));
}
