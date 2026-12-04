import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import type { BreadcrumbItem } from '../../config/routes';
import type { ProjectWorldSpec } from '../../config/projectWorlds';
import type { LibraryProject } from '../../data/projectLibrary';
import { Breadcrumbs } from '../ui/Breadcrumbs';

interface ProjectExperienceShellProps {
  project: LibraryProject;
  world: ProjectWorldSpec;
  breadcrumbs: readonly BreadcrumbItem[];
  onClose: () => void;
  onNavigate?: (targetPath: string) => void;
  hasNestedModalOpen?: boolean;
  children: (scrollContainerRef: React.RefObject<HTMLDivElement | null>) => ReactNode;
}

/**
 * Reusable project-world container supporting bespoke per-project themes,
 * layered initialization animations, active section tracking nav, persistent
 * close/back controls, and zero Previous/Next project hopping.
 */
export function ProjectExperienceShell({
  project,
  world,
  breadcrumbs,
  onClose,
  onNavigate,
  hasNestedModalOpen = false,
  children,
}: ProjectExperienceShellProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [activeSectionId, setActiveSectionId] = useState<string>(
    world.sections[0]?.id ?? '',
  );
  const [phaseReady, setPhaseReady] = useState(false);

  // Body scroll lock, Escape handling, and layered reveal sequence
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const rafId = window.requestAnimationFrame(() => {
      setPhaseReady(true);
      closeBtnRef.current?.focus({ preventScroll: true });
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !hasNestedModalOpen) {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [hasNestedModalOpen, onClose]);

  // Observe sections inside the scrollable world viewport to update section nav state
  useEffect(() => {
    const root = scrollContainerRef.current;
    if (!root || world.sections.length === 0) return;

    const sectionElements = world.sections
      .map((s) => root.querySelector<HTMLElement>(`#${s.id}`))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the most prominent visible section closest to upper viewport third
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      {
        root,
        rootMargin: '-18% 0px -56% 0px',
        threshold: [0.05, 0.25],
      },
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [world.sections, phaseReady]);

  const scrollToSection = (sectionId: string) => {
    const root = scrollContainerRef.current;
    const target = root?.querySelector<HTMLElement>(`#${sectionId}`);
    if (!target || !root) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    target.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
    setActiveSectionId(sectionId);
  };

  return createPortal(
    <div
      className={`pw-backdrop pw-backdrop--${world.openingStyle} ${
        phaseReady ? 'is-ready' : ''
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="library-overlay-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className={`pw-world pw-world--${world.slug} pw-world--theme-${world.themeId} ${
          phaseReady ? 'is-entered' : ''
        }`}
        style={
          {
            '--pw-accent': world.accentHex,
            '--pw-secondary': world.secondaryHex,
          } as CSSProperties
        }
        onClick={(event) => event.stopPropagation()}
      >
        {/* Subtle technical backdrop layer */}
        <div className="pw-world__grid" aria-hidden="true" />
        {world.openingStyle === 'security-init' && (
          <div className="pw-world__scan-sweep" aria-hidden="true" />
        )}
        {world.openingStyle === 'automotive-studio' && (
          <div className="pw-world__studio-sweep" aria-hidden="true" />
        )}
        {world.openingStyle === 'conversation-archive' && (
          <div className="pw-world__voice-ripple" aria-hidden="true" />
        )}
        {world.openingStyle === 'command-grid' && (
          <div className="pw-world__dossier-reveal" aria-hidden="true" />
        )}
        {world.openingStyle === 'stadium-floodlight' && (
          <div className="pw-world__floodlight-sweep" aria-hidden="true" />
        )}
        {world.openingStyle === 'humanitarian-beacon' && (
          <div className="pw-world__beacon-pulse" aria-hidden="true" />
        )}
        {world.openingStyle === 'clinical-flow' && (
          <div className="pw-world__clinical-sweep" aria-hidden="true" />
        )}
        {world.openingStyle === 'career-launch' && (
          <div className="pw-world__career-arc" aria-hidden="true" />
        )}
        {world.openingStyle === 'vitality-pulse' && (
          <div className="pw-world__vitality-pulse" aria-hidden="true" />
        )}
        {world.openingStyle === 'orbital-observatory' && (
          <div className="pw-world__orbital-horizon" aria-hidden="true" />
        )}

        {/* Persistent Top Utility Header (Close / Back to Shelf + Section Index) */}
        <header className="pw-topbar">
          <div className="pw-topbar__left">
            <span className="pw-topbar__vol">VOL. {project.book.volume} / 10</span>
            <span className="pw-topbar__divider" aria-hidden="true">
              /
            </span>
            {onNavigate ? (
              <Breadcrumbs
                items={breadcrumbs}
                onNavigate={onNavigate}
                variant="overlay"
              />
            ) : (
              <span className="pw-topbar__cat">{project.title}</span>
            )}
          </div>

          {world.sections.length > 0 && (
            <nav
              className="pw-section-nav"
              aria-label={`${project.title} sections`}
            >
              {world.sections.map((sec) => {
                const isActive = activeSectionId === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    className={`pw-section-nav__btn ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => scrollToSection(sec.id)}
                  >
                    {sec.label}
                  </button>
                );
              })}
            </nav>
          )}

          <button
            ref={closeBtnRef}
            type="button"
            className="pw-topbar__close"
            aria-label={`Close ${project.title} and return to Project Library shelf`}
            onClick={onClose}
          >
            <span className="pw-topbar__close-label">BACK TO SHELF</span>
            <span aria-hidden="true">✕</span>
          </button>
        </header>

        {/* Scrollable Immersive World Content */}
        <div className="pw-scroll" ref={scrollContainerRef}>
          {children(scrollContainerRef)}
        </div>
      </div>
    </div>,
    document.body,
  );
}
