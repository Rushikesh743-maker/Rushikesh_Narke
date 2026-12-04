import { lazy, Suspense, type CSSProperties, type MouseEvent, useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { BreadcrumbItem } from '../../config/routes';
import { type LibraryProject } from '../../data/projectLibrary';
import {
  PROJECT_SCREENSHOTS,
  type ProjectScreenshot,
} from '../../data/projectScreenshots';
import { Breadcrumbs } from '../ui/Breadcrumbs';
import '../../styles/projectWorlds.css';

const LazyPhantomXExperience = lazy(() => import('../projects/phantom-x/PhantomXExperience'));
const LazyAutoValueExperience = lazy(() => import('../projects/autovalue/AutoValueExperience'));
const LazySunoSahiExperience = lazy(() => import('../projects/sunosahi/SunoSahiExperience'));
const LazyNexusExperience = lazy(() => import('../projects/nexus/NexusExperience'));
const LazySmartStadiumExperience = lazy(
  () => import('../projects/smartstadium/SmartStadiumExperience'),
);
const LazyReliefLinkExperience = lazy(
  () => import('../projects/relieflink/ReliefLinkExperience'),
);
const LazyMediSphereExperience = lazy(
  () => import('../projects/medisphere/MediSphereExperience'),
);
const LazySkillConnectExperience = lazy(
  () => import('../projects/skillconnect/SkillConnectExperience'),
);
const LazyHeartSightExperience = lazy(
  () => import('../projects/heartsight/HeartSightExperience'),
);
const LazyCosmicExplorerExperience = lazy(
  () => import('../projects/cosmicexplorer/CosmicExplorerExperience'),
);

interface ProjectOverlayProps {
  project: LibraryProject | null;
  onClose: () => void;
  onNavigate?: (targetPath: string) => void;
  isPrimaryHeading?: boolean;
}

const VERIFIED_LABELS: Record<LibraryProject['verifiedLevel'], string> = {
  verified: 'Verified Repository Brief',
  partial: 'Verified Summary',
  'pending-source': 'Pending Repository Source',
};

/**
 * Refined Graphite + Platinum project detail overlay opened directly from
 * the 3D wall shelf over a blurred background. Houses curated engineering brief,
 * PHANTOM-X interactive architecture tabs, and an expandable Project Screenshots gallery.
 */
export function ProjectOverlay({
  project,
  onClose,
  onNavigate,
  isPrimaryHeading = false,
}: ProjectOverlayProps) {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [activeScreenshot, setActiveScreenshot] = useState<ProjectScreenshot | null>(null);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const shotCloseBtnRef = useRef<HTMLButtonElement | null>(null);
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setActiveStageIndex(0);
    setActiveScreenshot(null);
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [project?.slug]);

  const closeScreenshot = useCallback(() => {
    setActiveScreenshot(null);
  }, []);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      if (activeScreenshot) {
        shotCloseBtnRef.current?.focus({ preventScroll: true });
      } else {
        closeButtonRef.current?.focus({ preventScroll: true });
      }
    }, 24);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (activeScreenshot) {
          closeScreenshot();
        } else {
          onClose();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, activeScreenshot, closeScreenshot, onClose]);

  if (!project) return null;

  if (project.slug === 'phantom-x') {
    return (
      <Suspense fallback={<div className="pw-backdrop is-ready" aria-hidden="true" />}>
        <LazyPhantomXExperience
          project={project}
          onClose={onClose}
          onNavigate={onNavigate}
          isPrimaryHeading={isPrimaryHeading}
        />
      </Suspense>
    );
  }

  if (project.slug === 'autovalue') {
    return (
      <Suspense fallback={<div className="pw-backdrop is-ready" aria-hidden="true" />}>
        <LazyAutoValueExperience
          project={project}
          onClose={onClose}
          onNavigate={onNavigate}
          isPrimaryHeading={isPrimaryHeading}
        />
      </Suspense>
    );
  }

  if (project.slug === 'sunosahi') {
    return (
      <Suspense fallback={<div className="pw-backdrop is-ready" aria-hidden="true" />}>
        <LazySunoSahiExperience
          project={project}
          onClose={onClose}
          onNavigate={onNavigate}
          isPrimaryHeading={isPrimaryHeading}
        />
      </Suspense>
    );
  }

  if (project.slug === 'nexus') {
    return (
      <Suspense fallback={<div className="pw-backdrop is-ready" aria-hidden="true" />}>
        <LazyNexusExperience
          project={project}
          onClose={onClose}
          onNavigate={onNavigate}
          isPrimaryHeading={isPrimaryHeading}
        />
      </Suspense>
    );
  }

  if (project.slug === 'smartstadium-ai') {
    return (
      <Suspense fallback={<div className="pw-backdrop is-ready" aria-hidden="true" />}>
        <LazySmartStadiumExperience
          project={project}
          onClose={onClose}
          onNavigate={onNavigate}
          isPrimaryHeading={isPrimaryHeading}
        />
      </Suspense>
    );
  }

  if (project.slug === 'relieflink') {
    return (
      <Suspense fallback={<div className="pw-backdrop is-ready" aria-hidden="true" />}>
        <LazyReliefLinkExperience
          project={project}
          onClose={onClose}
          onNavigate={onNavigate}
          isPrimaryHeading={isPrimaryHeading}
        />
      </Suspense>
    );
  }

  if (project.slug === 'medisphere') {
    return (
      <Suspense fallback={<div className="pw-backdrop is-ready" aria-hidden="true" />}>
        <LazyMediSphereExperience
          project={project}
          onClose={onClose}
          onNavigate={onNavigate}
          isPrimaryHeading={isPrimaryHeading}
        />
      </Suspense>
    );
  }

  if (project.slug === 'skillconnect') {
    return (
      <Suspense fallback={<div className="pw-backdrop is-ready" aria-hidden="true" />}>
        <LazySkillConnectExperience
          project={project}
          onClose={onClose}
          onNavigate={onNavigate}
          isPrimaryHeading={isPrimaryHeading}
        />
      </Suspense>
    );
  }

  if (project.slug === 'heartsight') {
    return (
      <Suspense fallback={<div className="pw-backdrop is-ready" aria-hidden="true" />}>
        <LazyHeartSightExperience
          project={project}
          onClose={onClose}
          onNavigate={onNavigate}
          isPrimaryHeading={isPrimaryHeading}
        />
      </Suspense>
    );
  }

  if (project.slug === 'cosmic-explorer') {
    return (
      <Suspense fallback={<div className="pw-backdrop is-ready" aria-hidden="true" />}>
        <LazyCosmicExplorerExperience
          project={project}
          onClose={onClose}
          onNavigate={onNavigate}
          isPrimaryHeading={isPrimaryHeading}
        />
      </Suspense>
    );
  }

  const rawScreenshots = PROJECT_SCREENSHOTS[project.slug] ?? [];
  const validScreenshots = rawScreenshots.filter((shot) => !failedSrcs[shot.src]);
  const activeStage = project.architecture?.[activeStageIndex];

  const breadcrumbs: BreadcrumbItem[] = [
    { label: 'Home', path: '/' },
    { label: 'Projects', path: '/projects' },
    { label: project.title, path: `/projects/${project.slug}`, current: true },
  ];

  const handleOverlayNavigate = (targetPath: string) => {
    if (onNavigate) {
      onNavigate(targetPath);
    }
  };

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (
      !onNavigate ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  const OverlayTitleTag = isPrimaryHeading ? 'h1' : 'h2';
  const OverlaySubTag = isPrimaryHeading ? 'h2' : 'h3';

  return (
    <>
      {createPortal(
        <div
          className="library-overlay"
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
            className="library-overlay__panel"
            style={{ '--book-accent': project.book.accentColor } as CSSProperties}
            onClick={(event) => event.stopPropagation()}
          >
            {/* Top Accent Spine Rule */}
            <div
              className="library-overlay__accent-bar"
              style={{ backgroundColor: project.book.accentColor }}
              aria-hidden="true"
            />

            {/* Fixed Top Header Bar */}
            <div className="library-overlay__header">
              <div className="library-overlay__header-meta">
                <span className="library-overlay__vol">
                  VOL. {project.book.volume} / 10
                </span>
                <span className="library-overlay__cat">{project.category}</span>
                <span
                  className={`library-overlay__status library-overlay__status--${project.verifiedLevel}`}
                >
                  {VERIFIED_LABELS[project.verifiedLevel]}
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                className="library-overlay__close"
                aria-label="Close project details"
                onClick={onClose}
              >
                ✕
              </button>
            </div>

            {/* Scrollable Editorial Folio Body */}
            <div className="library-overlay__scroll" ref={scrollBodyRef}>
              <div className="library-overlay__hero">
                {onNavigate && (
                  <Breadcrumbs
                    items={breadcrumbs}
                    onNavigate={handleOverlayNavigate}
                    variant="overlay"
                  />
                )}
                <OverlayTitleTag id="library-overlay-title" className="library-overlay__title">
                  {project.title}
                </OverlayTitleTag>
                <p className="library-overlay__tagline">{project.tagline}</p>
                <p className="library-overlay__overview">{project.overview}</p>

                {/* Verified External & Contextual Internal Links */}
                <div className="library-overlay__links" aria-label="Project external and portfolio links">
                  <a
                    href={project.githubProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="library-overlay__link library-overlay__link--primary"
                  >
                    GitHub Profile ↗
                  </a>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="library-overlay__link"
                    >
                      Repository ↗
                    </a>
                  )}

                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="library-overlay__link"
                    >
                      Live Demo ↗
                    </a>
                  )}

                  <a
                    href="/skills"
                    className="library-overlay__link"
                    onClick={(event) => handleLinkClick(event, '/skills')}
                  >
                    Technical Blueprint →
                  </a>

                  <a
                    href="/contact"
                    className="library-overlay__link"
                    onClick={(event) => handleLinkClick(event, '/contact')}
                  >
                    Discuss Build →
                  </a>
                </div>
              </div>

              {(project.problemStatement || project.solution) && (
                <div className="library-overlay__split">
                  {project.problemStatement && (
                    <section className="library-overlay__block">
                      <span className="library-overlay__block-kicker">PROBLEM CONTEXT</span>
                      <OverlaySubTag className="library-overlay__block-title">Why it exists</OverlaySubTag>
                      <p className="library-overlay__block-copy">{project.problemStatement}</p>
                    </section>
                  )}

                  {project.solution && (
                    <section className="library-overlay__block">
                      <span className="library-overlay__block-kicker">SOLUTION</span>
                      <OverlaySubTag className="library-overlay__block-title">Engineering approach</OverlaySubTag>
                      <p className="library-overlay__block-copy">{project.solution}</p>
                    </section>
                  )}
                </div>
              )}

              {project.keyFeatures.length > 0 && (
                <section className="library-overlay__section">
                  <span className="library-overlay__block-kicker">CAPABILITIES</span>
                  <OverlaySubTag className="library-overlay__block-title">Key Features</OverlaySubTag>
                  <ul className="library-overlay__features">
                    {project.keyFeatures.map((feature, idx) => (
                      <li key={feature} className="library-overlay__feature-item">
                        <span className="library-overlay__feature-num">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {project.architecture && project.architecture.length > 0 && (
                <section className="library-overlay__section">
                  <span className="library-overlay__block-kicker">SYSTEM FLOW</span>
                  <OverlaySubTag className="library-overlay__block-title">
                    Architecture &amp; Pipeline
                  </OverlaySubTag>
                  <div
                    className="library-overlay__arch-tabs"
                    role="tablist"
                    aria-label="Architecture stages"
                  >
                    {project.architecture.map((stage, index) => {
                      const selected = index === activeStageIndex;
                      return (
                        <button
                          key={stage.step}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          className={`library-overlay__arch-tab ${
                            selected ? 'is-active' : ''
                          }`}
                          onClick={() => setActiveStageIndex(index)}
                        >
                          <span className="library-overlay__arch-step">{stage.step}</span>
                          <span className="library-overlay__arch-name">{stage.title}</span>
                        </button>
                      );
                    })}
                  </div>

                  {activeStage && (
                    <div className="library-overlay__arch-panel" role="tabpanel">
                      <span className="library-overlay__arch-panel-head">
                        {activeStage.step} · {activeStage.title}
                      </span>
                      <p className="library-overlay__arch-panel-detail">
                        {activeStage.detail}
                      </p>
                    </div>
                  )}
                </section>
              )}

              {project.technologies.length > 0 && (
                <section className="library-overlay__section">
                  <span className="library-overlay__block-kicker">STACK</span>
                  <OverlaySubTag className="library-overlay__block-title">Technologies Used</OverlaySubTag>
                  <ul className="library-overlay__tech-list">
                    {project.technologies.map((tech) => (
                      <li key={tech} className="library-overlay__tech-pill">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Dedicated Project Screenshots Gallery */}
              <section
                className="library-overlay__section"
                aria-labelledby="library-screenshots-heading"
                data-testid="project-screenshots-section"
              >
                <span className="library-overlay__block-kicker">PROJECT SCREENSHOTS</span>
                <OverlaySubTag
                  id="library-screenshots-heading"
                  className="library-overlay__block-title"
                >
                  Visual Documentation
                </OverlaySubTag>

                {validScreenshots.length > 0 ? (
                  <div className="library-shots__grid">
                    {validScreenshots.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        className="library-shots__card"
                        onClick={() => setActiveScreenshot(shot)}
                        aria-label={`Inspect ${project.title} screenshot ${idx + 1}${
                          shot.caption ? `: ${shot.caption}` : ''
                        }`}
                      >
                        <div className="library-shots__frame">
                          <img
                            src={shot.src}
                            alt={shot.alt ?? `${project.title} project interface screenshot ${idx + 1}`}
                            loading="lazy"
                            decoding="async"
                            className="library-shots__img"
                            onError={() =>
                              setFailedSrcs((prev) => ({ ...prev, [shot.src]: true }))
                            }
                          />
                        </div>
                        {shot.caption && (
                          <span className="library-shots__caption">{shot.caption}</span>
                        )}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="library-shots__empty">
                    <span className="library-shots__empty-title">
                      Screenshots coming soon
                    </span>
                    <span className="library-shots__empty-path">
                      Place real screenshots in{' '}
                      <code>public/projects/{project.slug}/</code> and add them to{' '}
                      <code>src/data/projectScreenshots.ts</code>.
                    </span>
                  </div>
                )}
              </section>

              {(project.contribution || project.challengesAndLearning) && (
                <div className="library-overlay__split">
                  {project.contribution && (
                    <section className="library-overlay__block">
                      <span className="library-overlay__block-kicker">CONTRIBUTION</span>
                      <OverlaySubTag className="library-overlay__block-title">Role &amp; Focus</OverlaySubTag>
                      <p className="library-overlay__block-copy">{project.contribution}</p>
                    </section>
                  )}

                  {project.challengesAndLearning && (
                    <section className="library-overlay__block">
                      <span className="library-overlay__block-kicker">NOTES</span>
                      <OverlaySubTag className="library-overlay__block-title">Engineering Focus</OverlaySubTag>
                      <p className="library-overlay__block-copy">
                        {project.challengesAndLearning}
                      </p>
                    </section>
                  )}
                </div>
              )}

              {(project.verificationNotice || project.scopeNote) && (
                <aside className="library-overlay__notice" aria-label="Archive record note">
                  <span className="library-overlay__notice-label">ARCHIVE RECORD</span>
                  <p className="library-overlay__notice-copy">
                    {project.verificationNotice ?? project.scopeNote}
                  </p>
                </aside>
              )}
            </div>
          </div>
        </div>,
        document.body,
      )}

      {/* Enlarged Screenshot Lightbox */}
      {activeScreenshot &&
        createPortal(
          <div
            className="library-shot-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} screenshot preview`}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                closeScreenshot();
              }
            }}
          >
            <div
              className="library-shot-lightbox__panel"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="library-shot-lightbox__bar">
                <span className="library-shot-lightbox__title">
                  {project.title}
                  {activeScreenshot.caption ? ` — ${activeScreenshot.caption}` : ''}
                </span>
                <button
                  ref={shotCloseBtnRef}
                  type="button"
                  className="library-shot-lightbox__close"
                  aria-label="Close screenshot preview"
                  onClick={closeScreenshot}
                >
                  ✕
                </button>
              </div>
              <div className="library-shot-lightbox__stage">
                <img
                  src={activeScreenshot.src}
                  alt={activeScreenshot.alt ?? `${project.title} enlarged screenshot`}
                  decoding="async"
                  className="library-shot-lightbox__img"
                />
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
