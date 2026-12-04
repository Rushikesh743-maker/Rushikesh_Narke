import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import type { BreadcrumbItem } from '../../config/routes';
import {
  PROJECT_LIBRARY,
  getProjectBySlug,
  type LibraryProject,
} from '../../data/projectLibrary';
import { useReveal } from '../../hooks/useReveal';
import { type NavigateOptions } from '../../hooks/useRouter';
import { ProjectOverlay } from '../library/ProjectOverlay';
import { Breadcrumbs } from '../ui/Breadcrumbs';

const LazyProjectLibraryCanvas = lazy(() => import('../library/ProjectLibraryCanvas'));

function LibraryStagePlaceholder() {
  return (
    <div className="library-stage__loading" aria-live="polite">
      <span>Preparing 3D Project Shelf…</span>
    </div>
  );
}

interface ProjectsSectionProps {
  activeProjectSlug?: string | null;
  isPrimaryHeading?: boolean;
  breadcrumbs?: readonly BreadcrumbItem[];
  onNavigate?: (targetPath: string, options?: NavigateOptions) => void;
}

/**
 * Interactive 3D Project Library featuring 10 technical books arranged on a
 * single continuous wall-mounted shelf. Clicking any volume triggers a physical
 * book-opening animation before revealing its full details over a blurred backdrop.
 * Deep links to `/projects/<slug>` open directly inside the overlay.
 */
export function ProjectsSection({
  activeProjectSlug = null,
  isPrimaryHeading = false,
  breadcrumbs,
  onNavigate,
}: ProjectsSectionProps) {
  const headerReveal = useReveal<HTMLDivElement>();
  const stageReveal = useReveal<HTMLDivElement>();
  const stageRef = useRef<HTMLDivElement>(null);
  const openTimerRef = useRef<number | null>(null);

  const isProjectsRouteInitially =
    typeof window !== 'undefined' &&
    (window.location.hash === '#projects' ||
      window.location.pathname.startsWith('/projects'));

  const [inView, setInView] = useState(isProjectsRouteInitially);
  const [hasEntered, setHasEntered] = useState(isProjectsRouteInitially);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [openingSlug, setOpeningSlug] = useState<string | null>(null);
  const [localOverlaySlug, setLocalOverlaySlug] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const effectiveOverlaySlug = activeProjectSlug ?? localOverlaySlug;

  useEffect(() => {
    if (activeProjectSlug) {
      setHasEntered(true);
      setOpeningSlug(null);
    }
  }, [activeProjectSlug]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const checkNow = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top <= vh + 320 && rect.bottom >= -320) {
        setHasEntered(true);
      }
      setInView(rect.top <= vh + 40 && rect.bottom >= 0);
    };

    checkNow();
    const settleA = window.setTimeout(checkNow, 150);
    const settleB = window.setTimeout(checkNow, 650);
    const pollUntilEntered = window.setInterval(checkNow, 300);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        if (visible) {
          setHasEntered(true);
          setInView(true);
        } else {
          checkNow();
        }
      },
      { rootMargin: '360px 0px' },
    );

    observer.observe(el);
    window.addEventListener('scroll', checkNow, { passive: true });
    document.addEventListener('scroll', checkNow, { passive: true, capture: true });
    window.addEventListener('resize', checkNow, { passive: true });
    window.addEventListener('hashchange', checkNow);
    return () => {
      window.clearTimeout(settleA);
      window.clearTimeout(settleB);
      window.clearInterval(pollUntilEntered);
      observer.disconnect();
      window.removeEventListener('scroll', checkNow);
      document.removeEventListener('scroll', checkNow, { capture: true });
      window.removeEventListener('resize', checkNow);
      window.removeEventListener('hashchange', checkNow);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const handleSelectProject = useCallback(
    (project: LibraryProject) => {
      if (openingSlug || effectiveOverlaySlug) return;
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
      setHoveredSlug(null);
      setOpeningSlug(project.slug);

      const delay = reducedMotion ? 60 : 420;
      openTimerRef.current = window.setTimeout(() => {
        if (onNavigate) {
          onNavigate(`/projects/${project.slug}`, { scroll: 'preserve' });
        } else {
          setLocalOverlaySlug(project.slug);
        }
      }, delay);
    },
    [openingSlug, effectiveOverlaySlug, reducedMotion, onNavigate],
  );

  const handleCloseOverlay = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    setLocalOverlaySlug(null);
    setOpeningSlug(null);
    setHoveredSlug(null);

    if (onNavigate && activeProjectSlug) {
      onNavigate('/projects', { scroll: 'preserve' });
    }
  }, [onNavigate, activeProjectSlug]);

  const overlayProject = effectiveOverlaySlug
    ? getProjectBySlug(effectiveOverlaySlug) ?? null
    : null;

  const HeadingTag = isPrimaryHeading && !overlayProject ? 'h1' : 'h2';

  return (
    <section id="projects" className="section library-section" aria-labelledby="projects-heading">
      <div className="container">
        {isPrimaryHeading && !overlayProject && breadcrumbs && onNavigate && (
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} variant="section" />
        )}

        <div
          ref={headerReveal.ref}
          className={`section-header reveal ${headerReveal.revealed ? 'is-visible' : ''}`}
        >
          <span className="section-index">02 / Project Library</span>
          <div>
            <HeadingTag id="projects-heading" className="section-title">
              Ten volumes on the shelf
            </HeadingTag>
            <p className="section-lead">
              A quiet wall archive housing ten builds across security, AI, mobility, healthcare,
              and developer platforms. Hover to pull any spine forward or click to open its volume.
            </p>
          </div>
        </div>

        <div
          ref={stageReveal.ref}
          className={`library-stage-wrap reveal ${stageReveal.revealed ? 'is-visible' : ''}`}
        >
          <div
            className={`library-stage-frame ${overlayProject ? 'is-blurred' : ''}`}
            ref={stageRef}
          >
            <div
              className="library-stage"
              data-hovered-book={hoveredSlug ? 'true' : 'false'}
            >
              {hasEntered ? (
                <Suspense fallback={<LibraryStagePlaceholder />}>
                  <LazyProjectLibraryCanvas
                    inView={inView}
                    hoveredSlug={hoveredSlug}
                    openingSlug={openingSlug}
                    reducedMotion={reducedMotion}
                    onHoverChange={setHoveredSlug}
                    onSelectProject={handleSelectProject}
                  />
                </Suspense>
              ) : (
                <LibraryStagePlaceholder />
              )}
            </div>

            {/* Visually hidden keyboard-accessible book triggers synced to the 3D spines */}
            <div className="sr-only" role="region" aria-label="Shelf volume keyboard controls">
              {PROJECT_LIBRARY.map((project) => (
                <button
                  key={project.slug}
                  type="button"
                  data-library-book={project.slug}
                  onFocus={() => setHoveredSlug(project.slug)}
                  onBlur={() =>
                    setHoveredSlug((prev) => (prev === project.slug ? null : prev))
                  }
                  onClick={() => handleSelectProject(project)}
                >
                  Open {project.title} — {project.category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ProjectOverlay
        project={overlayProject}
        onClose={handleCloseOverlay}
        onNavigate={onNavigate}
        isPrimaryHeading={Boolean(activeProjectSlug)}
      />
    </section>
  );
}
