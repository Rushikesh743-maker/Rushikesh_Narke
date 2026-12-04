import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { ProjectScreenshot } from '../../data/projectScreenshots';

interface ScreenshotLightboxProps {
  projectTitle: string;
  screenshot: ProjectScreenshot | null;
  onClose: () => void;
}

/**
 * Reusable full-screen sharp screenshot inspector over a darkened/blurred backdrop.
 * Preserves original image aspect ratio, closes on backdrop click, Close button, or
 * Escape key, and intentionally omits Previous/Next gallery stepping controls.
 */
export function ScreenshotLightbox({
  projectTitle,
  screenshot,
  onClose,
}: ScreenshotLightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!screenshot) return;

    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    }, 20);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown, { capture: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown, { capture: true });
    };
  }, [screenshot, onClose]);

  if (!screenshot) return null;

  return createPortal(
    <div
      className="pw-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${projectTitle} screenshot viewer`}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="pw-lightbox__panel" onClick={(event) => event.stopPropagation()}>
        <div className="pw-lightbox__bar">
          <div className="pw-lightbox__title-group">
            <span className="pw-lightbox__kicker">{projectTitle} // VERIFIED CAPTURE</span>
            {screenshot.caption && (
              <span className="pw-lightbox__caption">{screenshot.caption}</span>
            )}
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="pw-lightbox__close"
            aria-label="Close screenshot viewer"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div className="pw-lightbox__stage">
          <img
            src={screenshot.src}
            alt={screenshot.alt ?? `${projectTitle} interface screenshot`}
            decoding="async"
            className="pw-lightbox__img"
          />
        </div>
      </div>
    </div>,
    document.body,
  );
}
