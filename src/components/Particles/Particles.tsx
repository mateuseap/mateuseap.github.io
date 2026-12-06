import { useEffect, useRef } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import {
  PALETTES,
  advance,
  createField,
  depthFade,
  particleCount,
  resizeField,
  retone,
  type Particle,
} from './particles';

const MAX_DPR = 2;
const FRAME_MS = 1000 / 30;
const START_DELAY_MS = 400;
const RESIZE_DEBOUNCE_MS = 150;
/** How far the field shifts with scroll and pointer, in CSS pixels. */
const SCROLL_PARALLAX = 0.06;
const POINTER_PARALLAX = 14;

/**
 * Drifting depth field behind the page. Decorative only: aria-hidden,
 * pointer-events none, painted after first paint, paused when the tab is
 * hidden, and a static frame under prefers-reduced-motion.
 */
function Particles() {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef(theme);
  const redrawRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    themeRef.current = theme;
    redrawRef.current?.();
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return undefined;

    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let reduced = motionQuery?.matches ?? false;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let field: Particle[] = [];
    let raf = 0;
    let last = 0;
    let started = false;
    let disposed = false;
    let scrollY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let lastTheme = themeRef.current;

    const draw = () => {
      const palette = PALETTES[themeRef.current];
      if (lastTheme !== themeRef.current) {
        lastTheme = themeRef.current;
        retone(field, palette);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2 + smoothX * POINTER_PARALLAX;
      const cy = height / 2 + smoothY * POINTER_PARALLAX;
      for (const p of field) {
        const fade = depthFade(p.z);
        if (fade <= 0) continue;
        const near = 1 / p.z;
        // Nearer particles also move more with scroll and pointer.
        const x = cx + p.x * (width / 2) * near;
        let y =
          cy + p.y * (height / 2) * near - scrollY * SCROLL_PARALLAX * near;
        if (x < -4 || x > width + 4) continue;
        // Wrap vertically so scroll parallax never empties the field.
        y = ((((y + 8) % (height + 16)) + height + 16) % (height + 16)) - 8;
        // Quieter behind the central text column.
        const dx = (x - width / 2) / (width * 0.38);
        const dy = (y - height * 0.42) / (height * 0.55);
        const calm = Math.min(1, 0.2 + 0.8 * (dx * dx + dy * dy));
        const r = Math.min(2.6, p.size * (0.75 + near * 0.3));
        const [cr, cg, cb] = palette.tones[p.tone] ?? palette.tones[0];
        ctx.fillStyle = `rgba(${cr},${cg},${cb},${(
          palette.maxAlpha *
          p.alpha *
          fade *
          calm
        ).toFixed(3)})`;
        if (r < 0.9) {
          ctx.fillRect(x - r, y - r, r * 2, r * 2);
        } else {
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };
    redrawRef.current = () => {
      if (started && (reduced || document.hidden)) draw();
    };

    const frame = (now: number) => {
      raf = 0;
      if (disposed || reduced || document.hidden) return;
      raf = requestAnimationFrame(frame);
      const elapsed = now - last;
      if (elapsed < FRAME_MS) return;
      last = now;
      smoothX += (pointerX - smoothX) * 0.06;
      smoothY += (pointerY - smoothY) * 0.06;
      advance(field, Math.min(elapsed, 100) / 1000, PALETTES[themeRef.current]);
      draw();
    };

    const play = () => {
      if (!started || disposed || reduced || document.hidden || raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const measure = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      const palette = PALETTES[themeRef.current];
      const count = particleCount(width, height);
      field = field.length
        ? resizeField(field, count, palette)
        : createField(count, palette);
      draw();
    };

    let resizeTimer = 0;
    const observer =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(() => {
            window.clearTimeout(resizeTimer);
            resizeTimer = window.setTimeout(measure, RESIZE_DEBOUNCE_MS);
          });

    const onVisibility = () => (document.hidden ? stop() : play());
    const onScroll = () => {
      scrollY = window.scrollY;
      if (reduced) draw();
    };
    const onPointer = (e: PointerEvent) => {
      pointerX = e.clientX / window.innerWidth - 0.5;
      pointerY = e.clientY / window.innerHeight - 0.5;
    };
    const onMotionChange = (e: MediaQueryListEvent) => {
      reduced = e.matches;
      if (reduced) {
        stop();
        smoothX = smoothY = 0;
        draw();
      } else {
        play();
      }
    };

    const begin = () => {
      if (disposed) return;
      started = true;
      measure();
      observer?.observe(canvas);
      document.addEventListener('visibilitychange', onVisibility);
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('pointermove', onPointer, { passive: true });
      motionQuery?.addEventListener?.('change', onMotionChange);
      play();
    };

    // Start after first paint so the field never competes with LCP.
    let idleId = 0;
    let timeoutId = 0;
    const schedule = () => {
      timeoutId = window.setTimeout(() => {
        if ('requestIdleCallback' in window) {
          idleId = window.requestIdleCallback(begin, { timeout: 1500 });
        } else {
          begin();
        }
      }, START_DELAY_MS);
    };
    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });

    return () => {
      disposed = true;
      stop();
      window.clearTimeout(timeoutId);
      window.clearTimeout(resizeTimer);
      if (idleId && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }
      window.removeEventListener('load', schedule);
      observer?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointer);
      motionQuery?.removeEventListener?.('change', onMotionChange);
      redrawRef.current = null;
    };
  }, []);

  return <canvas ref={canvasRef} className='particles' aria-hidden='true' />;
}

export default Particles;
