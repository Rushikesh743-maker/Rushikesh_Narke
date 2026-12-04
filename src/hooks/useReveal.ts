import { useEffect, useRef, useState } from 'react';

/**
 * Lightweight scroll-entrance trigger that respects reduced-motion preferences
 * and combines IntersectionObserver with a passive scroll bounds check so
 * instant anchor jumps never leave visible sections hidden.
 */
export function useReveal<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [revealed, setRevealed] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el || revealed) return;

    const checkVisible = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 60 && rect.bottom >= -20) {
        setRevealed(true);
        return true;
      }
      return false;
    };

    if (checkVisible()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.01,
        rootMargin: '60px 0px -10px 0px',
      }
    );

    observer.observe(el);
    window.addEventListener('scroll', checkVisible, { passive: true });
    document.addEventListener('scroll', checkVisible, { passive: true, capture: true });
    window.addEventListener('resize', checkVisible, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', checkVisible);
      document.removeEventListener('scroll', checkVisible, { capture: true });
      window.removeEventListener('resize', checkVisible);
    };
  }, [revealed]);

  return { ref, revealed };
}
