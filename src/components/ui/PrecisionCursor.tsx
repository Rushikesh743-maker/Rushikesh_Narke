import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

type CursorContext = 'default' | 'book' | 'certificate' | 'button' | 'external' | 'input';

const CONTEXT_LABELS: Record<CursorContext, string> = {
  default: '',
  book: 'OPEN',
  certificate: 'VIEW',
  button: 'CLICK',
  external: '↗',
  input: '',
};

const MAGNETIC_SELECTOR =
  '.btn, .theme-toggle, .navbar__toggle, .library-overlay__close, .cred-lightbox__close, .pw-topbar__close, .pw-lightbox__close, [data-magnetic]';

const BUTTON_CONTROL_SELECTOR =
  'button:not(:disabled), [role="button"], summary, a[href], .blueprint-module, .vault-exhibit';

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function canRunPrecisionCursor(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  const hasFinePointer = window.matchMedia(FINE_POINTER_QUERY).matches;
  const prefersReducedMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;
  return hasFinePointer && !prefersReducedMotion;
}

function isExternalAnchor(anchor: HTMLAnchorElement): boolean {
  const href = anchor.getAttribute('href') ?? '';
  if (!href || href.startsWith('#')) {
    return false;
  }
  if (href.startsWith('mailto:') || href.startsWith('tel:')) {
    return true;
  }
  if (anchor.target === '_blank') {
    return true;
  }
  if (href.startsWith('http://') || href.startsWith('https://')) {
    try {
      return new URL(href, window.location.origin).origin !== window.location.origin;
    } catch {
      return true;
    }
  }
  return false;
}

function resolveCursorContext(target: EventTarget | null): CursorContext {
  if (!(target instanceof Element)) {
    return 'default';
  }

  if (target.closest('input, textarea, select, [contenteditable="true"]')) {
    return 'input';
  }

  const explicit = target.closest<HTMLElement>('[data-cursor]');
  if (explicit) {
    const val = explicit.dataset.cursor;
    if (val === 'book' || val === 'certificate' || val === 'button' || val === 'external') {
      return val;
    }
    if (val === 'none') {
      return 'default';
    }
  }

  if (target.closest('.library-stage[data-hovered-book="true"], [data-library-book]')) {
    return 'book';
  }

  if (target.closest('.cred-frame:not(.cred-frame--reserved)')) {
    return 'certificate';
  }

  const anchor = target.closest<HTMLAnchorElement>('a[href]');
  if (anchor && isExternalAnchor(anchor)) {
    return 'external';
  }

  if (target.closest(BUTTON_CONTROL_SELECTOR)) {
    return 'button';
  }

  return 'default';
}

function resetMagneticElement(el: HTMLElement | null) {
  if (!el) return;
  el.style.removeProperty('translate');
}

/**
 * Custom two-layer Graphite + Platinum precision cursor driven by requestAnimationFrame.
 * Automatically disables itself on coarse/touch pointers and respects prefers-reduced-motion.
 */
export function PrecisionCursor() {
  const [enabled, setEnabled] = useState<boolean>(canRunPrecisionCursor);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const fineMq = window.matchMedia(FINE_POINTER_QUERY);
    const motionMq = window.matchMedia(REDUCED_MOTION_QUERY);

    const syncCapability = () => {
      setEnabled(fineMq.matches && !motionMq.matches);
    };

    syncCapability();
    fineMq.addEventListener('change', syncCapability);
    motionMq.addEventListener('change', syncCapability);

    return () => {
      fineMq.removeEventListener('change', syncCapability);
      motionMq.removeEventListener('change', syncCapability);
    };
  }, []);

  useEffect(() => {
    const htmlEl = document.documentElement;
    if (!enabled) {
      htmlEl.classList.remove('has-precision-cursor');
      return;
    }

    htmlEl.classList.add('has-precision-cursor');

    let pointerX = window.innerWidth * 0.5;
    let pointerY = window.innerHeight * 0.5;
    let ringX = pointerX;
    let ringY = pointerY;
    let isVisible = false;
    let isPressed = false;
    let currentContext: CursorContext = 'default';
    let lastTarget: EventTarget | null = null;
    let magneticTarget: HTMLElement | null = null;
    let rafId = 0;
    let lastFrameTime = performance.now();

    const applyVisibility = (next: boolean) => {
      if (isVisible === next) return;
      isVisible = next;
      rootRef.current?.setAttribute('data-visible', next ? 'true' : 'false');
    };

    const applyPressed = (next: boolean) => {
      if (isPressed === next) return;
      isPressed = next;
      rootRef.current?.setAttribute('data-pressed', next ? 'true' : 'false');
    };

    const applyContext = (next: CursorContext) => {
      if (currentContext === next) return;
      currentContext = next;
      const root = rootRef.current;
      const labelEl = labelRef.current;
      if (!root || !labelEl) return;

      root.setAttribute('data-context', next);
      const labelText = CONTEXT_LABELS[next];
      labelEl.textContent = labelText;
      root.setAttribute('data-has-label', labelText.length > 0 ? 'true' : 'false');
    };

    const updateMagnetic = (target: EventTarget | null, clientX: number, clientY: number) => {
      const nextEl =
        target instanceof Element ? target.closest<HTMLElement>(MAGNETIC_SELECTOR) : null;

      if (magneticTarget && magneticTarget !== nextEl) {
        resetMagneticElement(magneticTarget);
      }

      if (!nextEl) {
        magneticTarget = null;
        return;
      }

      magneticTarget = nextEl;
      const rect = nextEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const normX = ((clientX - (rect.left + rect.width * 0.5)) / (rect.width * 0.5)) || 0;
      const normY = ((clientY - (rect.top + rect.height * 0.5)) / (rect.height * 0.5)) || 0;
      const clampedX = Math.max(-1, Math.min(1, normX));
      const clampedY = Math.max(-1, Math.min(1, normY));
      const maxShift = 3.2;

      nextEl.style.translate = `${(clampedX * maxShift).toFixed(2)}px ${(
        clampedY * maxShift
      ).toFixed(2)}px`;
    };

    const handlePointerMove = (event: MouseEvent) => {
      const wasHidden = !isVisible;
      pointerX = event.clientX;
      pointerY = event.clientY;
      lastTarget = event.target;

      if (wasHidden) {
        ringX = pointerX;
        ringY = pointerY;
        applyVisibility(true);
      }

      applyContext(resolveCursorContext(event.target));
      updateMagnetic(event.target, pointerX, pointerY);
    };

    const handleMouseDown = (event: MouseEvent) => {
      if (event.button !== 0) return;
      applyPressed(true);
    };

    const handleMouseUp = () => {
      applyPressed(false);
    };

    const handleMouseLeave = (event: MouseEvent) => {
      if (event.relatedTarget === null) {
        applyVisibility(false);
        applyPressed(false);
        resetMagneticElement(magneticTarget);
        magneticTarget = null;
      }
    };

    const handleWindowBlur = () => {
      applyVisibility(false);
      applyPressed(false);
      resetMagneticElement(magneticTarget);
      magneticTarget = null;
    };

    // Keep 3D Project Library book hover state synced even while pointer is stationary.
    const libraryStage = document.querySelector('.library-stage');
    const stageObserver = libraryStage
      ? new MutationObserver(() => {
          if (isVisible) {
            applyContext(resolveCursorContext(lastTarget));
          }
        })
      : null;

    if (libraryStage && stageObserver) {
      stageObserver.observe(libraryStage, {
        attributes: true,
        attributeFilter: ['data-hovered-book'],
      });
    }

    const tick = (now: number) => {
      const dt = Math.min(48, Math.max(4, now - lastFrameTime));
      lastFrameTime = now;

      // Frame-rate independent exponential smoothing for the outer ring.
      const followRate = 1 - Math.exp(-0.0185 * dt);
      ringX += (pointerX - ringX) * followRate;
      ringY += (pointerY - ringY) * followRate;

      if (Math.abs(pointerX - ringX) < 0.05) ringX = pointerX;
      if (Math.abs(pointerY - ringY) < 0.05) ringY = pointerY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pointerX.toFixed(2)}px, ${pointerY.toFixed(2)}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;
      }
      if (labelRef.current) {
        labelRef.current.style.transform = `translate3d(${(ringX + 18).toFixed(2)}px, ${(
          ringY + 18
        ).toFixed(2)}px, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('blur', handleWindowBlur);

    rafId = window.requestAnimationFrame(tick);

    return () => {
      htmlEl.classList.remove('has-precision-cursor');
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('blur', handleWindowBlur);
      stageObserver?.disconnect();
      resetMagneticElement(magneticTarget);
    };
  }, [enabled]);

  if (!enabled || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div
      ref={rootRef}
      className="precision-cursor"
      data-visible="false"
      data-pressed="false"
      data-context="default"
      data-has-label="false"
      aria-hidden="true"
    >
      <div ref={ringRef} className="precision-cursor__ring">
        <span className="precision-cursor__ring-circle" />
      </div>
      <div ref={dotRef} className="precision-cursor__dot">
        <span className="precision-cursor__dot-core" />
      </div>
      <div ref={labelRef} className="precision-cursor__label" />
    </div>,
    document.body,
  );
}
