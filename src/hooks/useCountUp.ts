import { useEffect, useState } from 'react';

/**
 * Counts cleanly from 0 to `target` using requestAnimationFrame once `active`
 * becomes true, settling deterministically via timer fallback and immediately
 * when prefers-reduced-motion is active.
 */
export function useCountUp(target: number, active: boolean, durationMs = 850): number {
  const [value, setValue] = useState<number>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return target;
      }
    }
    return 0;
  });

  useEffect(() => {
    if (!active) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / durationMs, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(eased * target));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setValue(target);
      }
    };

    rafId = requestAnimationFrame(step);
    const settleTimer = window.setTimeout(() => {
      setValue(target);
    }, durationMs + 120);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
    };
  }, [active, durationMs, target]);

  return value;
}
