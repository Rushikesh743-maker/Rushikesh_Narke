import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import type { BreadcrumbItem } from '../../config/routes';
import { useThemeContext } from '../../context/ThemeContext';
import type { DeskViewportMode } from '../contact/ConnectionDeskScene';
import { Breadcrumbs } from '../ui/Breadcrumbs';

const LazyConnectionDeskCanvas = lazy(() => import('../contact/ConnectionDeskCanvas'));

function resolveViewportMode(width: number): DeskViewportMode {
  if (width < 640) return 'mobile';
  if (width < 1024) return 'tablet';
  return 'desktop';
}

function ConnectionDeskPlaceholder({
  isPrimaryHeading,
}: {
  isPrimaryHeading: boolean;
}) {
  return (
    <div className="desk-stage__loading" aria-live="polite">
      {isPrimaryHeading && (
        <h1 className="sr-only">Contact Rushikesh Ashruba Narke — The Connection Desk</h1>
      )}
      <span>Preparing 3D Connection Desk…</span>
    </div>
  );
}

interface ContactSectionProps {
  isPrimaryHeading?: boolean;
  breadcrumbs?: readonly BreadcrumbItem[];
  onNavigate?: (targetPath: string) => void;
}

/**
 * 07 / THE CONNECTION DESK
 * Fully interactive 3D laptop contact scene. All contact information, email
 * controls, and social profiles live exclusively inside the laptop screen.
 */
export function ContactSection({
  isPrimaryHeading = false,
  breadcrumbs,
  onNavigate,
}: ContactSectionProps) {
  const { theme } = useThemeContext();
  const sectionRef = useRef<HTMLElement>(null);

  const isContactRouteInitially =
    typeof window !== 'undefined' &&
    (window.location.hash === '#contact' || window.location.pathname === '/contact');

  const [inView, setInView] = useState(isContactRouteInitially);
  const [hasEntered, setHasEntered] = useState(isContactRouteInitially);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [viewportMode, setViewportMode] = useState<DeskViewportMode>(() =>
    typeof window !== 'undefined' ? resolveViewportMode(window.innerWidth) : 'desktop',
  );

  useEffect(() => {
    if (isPrimaryHeading) {
      setHasEntered(true);
    }
  }, [isPrimaryHeading]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReducedMotion(mq.matches);
    syncMotion();
    mq.addEventListener('change', syncMotion);
    return () => mq.removeEventListener('change', syncMotion);
  }, []);

  useEffect(() => {
    const onResize = () => {
      setViewportMode(resolveViewportMode(window.innerWidth));
    };
    onResize();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const checkVisibleNow = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const nearViewport = rect.top <= vh + 360 && rect.bottom >= -360;
      const activelyInView = rect.top <= vh + 60 && rect.bottom >= -20;
      if (nearViewport) {
        setHasEntered(true);
      }
      setInView(activelyInView);
    };

    checkVisibleNow();
    const settleA = window.setTimeout(checkVisibleNow, 150);
    const settleB = window.setTimeout(checkVisibleNow, 650);
    const pollUntilEntered = window.setInterval(() => {
      checkVisibleNow();
    }, 300);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHasEntered(true);
            setInView(true);
          } else {
            checkVisibleNow();
          }
        }
      },
      { rootMargin: '360px 0px 360px 0px' },
    );

    observer.observe(el);
    window.addEventListener('scroll', checkVisibleNow, { passive: true });
    document.addEventListener('scroll', checkVisibleNow, { passive: true, capture: true });
    window.addEventListener('resize', checkVisibleNow, { passive: true });
    window.addEventListener('hashchange', checkVisibleNow);

    return () => {
      window.clearTimeout(settleA);
      window.clearTimeout(settleB);
      window.clearInterval(pollUntilEntered);
      observer.disconnect();
      window.removeEventListener('scroll', checkVisibleNow);
      document.removeEventListener('scroll', checkVisibleNow, { capture: true });
      window.removeEventListener('resize', checkVisibleNow);
      window.removeEventListener('hashchange', checkVisibleNow);
    };
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section desk-section"
      aria-labelledby="contact-heading"
    >
      {isPrimaryHeading && breadcrumbs && onNavigate && (
        <div className="container desk-breadcrumbs-wrap">
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} variant="section" />
        </div>
      )}

      <div className="desk-stage" data-viewport-mode={viewportMode}>
        {hasEntered ? (
          <Suspense
            fallback={<ConnectionDeskPlaceholder isPrimaryHeading={isPrimaryHeading} />}
          >
            <LazyConnectionDeskCanvas
              theme={theme}
              inView={inView}
              viewportMode={viewportMode}
              reducedMotion={reducedMotion}
              isPrimaryHeading={isPrimaryHeading}
            />
          </Suspense>
        ) : (
          <ConnectionDeskPlaceholder isPrimaryHeading={isPrimaryHeading} />
        )}
      </div>
    </section>
  );
}
