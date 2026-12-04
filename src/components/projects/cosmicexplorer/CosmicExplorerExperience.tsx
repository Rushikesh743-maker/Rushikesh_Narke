import { type MouseEvent, useCallback, useState } from 'react';
import '../../../styles/cosmicExplorer.css';
import { getProjectWorldSpec } from '../../../config/projectWorlds';
import type { BreadcrumbItem } from '../../../config/routes';
import {
  COSMIC_EXPLORER_LIVE_URL,
  COSMIC_EXPLORER_REPO_URL,
} from '../../../data/cosmicExplorerExperience';
import type { LibraryProject } from '../../../data/projectLibrary';
import {
  PROJECT_SCREENSHOTS,
  type ProjectScreenshot,
} from '../../../data/projectScreenshots';
import { ProjectExperienceShell } from '../../library/ProjectExperienceShell';
import { ScreenshotLightbox } from '../../library/ScreenshotLightbox';
import { CosmicFactsAndEvents } from './CosmicFactsAndEvents';
import { CosmicSolarSystemHero } from './CosmicSolarSystemHero';

interface CosmicExplorerExperienceProps {
  project: LibraryProject;
  onClose: () => void;
  onNavigate?: (targetPath: string) => void;
  isPrimaryHeading?: boolean;
}

/**
 * Full Project 10 — Cosmic Explorer Orbital Observatory
 * emerging from Volume 10 on the bookshelf.
 */
export default function CosmicExplorerExperience({
  project,
  onClose,
  onNavigate,
  isPrimaryHeading = false,
}: CosmicExplorerExperienceProps) {
  const world = getProjectWorldSpec('cosmic-explorer')!;
  const [activeScreenshot, setActiveScreenshot] = useState<ProjectScreenshot | null>(null);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  const closeScreenshot = useCallback(() => {
    setActiveScreenshot(null);
  }, []);

  const screenshots = (PROJECT_SCREENSHOTS[project.slug] ?? []).filter(
    (shot) => !failedSrcs[shot.src],
  );

  const breadcrumbs: BreadcrumbItem[] = [
    { label: 'Home', path: '/' },
    { label: 'Projects', path: '/projects' },
    { label: project.title, path: `/projects/${project.slug}`, current: true },
  ];

  const handleRouteClick = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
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

  return (
    <>
      <ProjectExperienceShell
        project={project}
        world={world}
        breadcrumbs={breadcrumbs}
        onClose={onClose}
        onNavigate={onNavigate}
        hasNestedModalOpen={Boolean(activeScreenshot)}
      >
        {() => (
          <div className="ce-world">
            <CosmicSolarSystemHero isPrimaryHeading={isPrimaryHeading} />

            <CosmicFactsAndEvents />

            {/* 07. SCREENSHOT GALLERY & 08. CLOSING SCENE */}
            <section
              id="ce-screenshots"
              className="ce-section"
              aria-labelledby="ce-shots-heading"
              data-testid="project-screenshots-section"
            >
              <div className="ce-container">
                <div className="ce-section-head">
                  <span className="ce-eyebrow">05 // OBSERVATORY CAPTURE</span>
                  <h2 id="ce-shots-heading" className="ce-section-title">
                    Cosmic Explorer Interface Capture
                  </h2>
                  <p className="ce-section-desc">
                    Genuine capture from Cosmic Explorer stored in{' '}
                    <code>public/projects/cosmic-explorer/</code>. Click to inspect full-resolution
                    detail in the lightbox.
                  </p>
                </div>

                {screenshots.length > 0 && (
                  <div className="ce-gallery-grid">
                    {screenshots.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        className="ce-gallery-card"
                        onClick={() => setActiveScreenshot(shot)}
                        aria-label={`Inspect Cosmic Explorer screenshot: ${
                          shot.caption ?? `Capture ${idx + 1}`
                        }`}
                      >
                        <div className="ce-gallery-card__frame">
                          <img
                            src={shot.src}
                            alt={shot.alt ?? `Cosmic Explorer screenshot ${idx + 1}`}
                            decoding="async"
                            className="ce-gallery-card__img"
                            onError={() =>
                              setFailedSrcs((prev) => ({ ...prev, [shot.src]: true }))
                            }
                          />
                        </div>
                        {shot.caption && (
                          <span className="ce-gallery-card__caption">{shot.caption}</span>
                        )}
                      </button>
                    ))}
                  </div>
                )}

                <footer id="ce-closing" className="ce-closing">
                  <span className="ce-kicker">COSMIC EXPLORER // ORBITAL OBSERVATORY</span>
                  <h3 className="ce-closing__headline">
                    The universe is vast. Curiosity is where exploration begins.
                  </h3>
                  <p className="ce-closing__sub">
                    Pairing stylized Three.js orbital visualization with local astronomical event
                    calendars and Supabase-backed cosmic facts.
                  </p>

                  <div className="ce-closing__actions">
                    <button
                      type="button"
                      className="ce-btn ce-btn--secondary"
                      onClick={onClose}
                    >
                      &lt;- Return to Project Library Shelf
                    </button>

                    <div className="ce-closing__links">
                      <a
                        href={COSMIC_EXPLORER_REPO_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ce-btn ce-btn--secondary"
                      >
                        GitHub -&gt;
                      </a>
                      <a
                        href={COSMIC_EXPLORER_LIVE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ce-btn ce-btn--primary"
                      >
                        Live Demo -&gt;
                      </a>
                      <a
                        href="/contact"
                        className="ce-btn ce-btn--secondary"
                        onClick={(event) => handleRouteClick(event, '/contact')}
                      >
                        Contact Desk -&gt;
                      </a>
                    </div>
                  </div>
                </footer>
              </div>
            </section>
          </div>
        )}
      </ProjectExperienceShell>

      <ScreenshotLightbox
        projectTitle={project.title}
        screenshot={activeScreenshot}
        onClose={closeScreenshot}
      />
    </>
  );
}
