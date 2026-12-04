import { type MouseEvent, useCallback, useState } from 'react';
import '../../../styles/mediSphere.css';
import { getProjectWorldSpec } from '../../../config/projectWorlds';
import type { BreadcrumbItem } from '../../../config/routes';
import {
  MEDISPHERE_LIVE_URL,
  MEDISPHERE_REPO_URL,
} from '../../../data/mediSphereExperience';
import type { LibraryProject } from '../../../data/projectLibrary';
import {
  PROJECT_SCREENSHOTS,
  type ProjectScreenshot,
} from '../../../data/projectScreenshots';
import { ProjectExperienceShell } from '../../library/ProjectExperienceShell';
import { ScreenshotLightbox } from '../../library/ScreenshotLightbox';
import { MediSphereFourRoles } from './MediSphereFourRoles';
import { MediSphereHeroAndGap } from './MediSphereHeroAndGap';
import { MediSphereJourneyAndProto } from './MediSphereJourneyAndProto';

interface MediSphereExperienceProps {
  project: LibraryProject;
  onClose: () => void;
  onNavigate?: (targetPath: string) => void;
  isPrimaryHeading?: boolean;
}

/**
 * Full Project 07 — MediSphere Clinical Care Coordination Experience
 * emerging from Volume 07 on the bookshelf.
 */
export default function MediSphereExperience({
  project,
  onClose,
  onNavigate,
  isPrimaryHeading = false,
}: MediSphereExperienceProps) {
  const world = getProjectWorldSpec('medisphere')!;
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
          <div className="ms-world">
            <MediSphereHeroAndGap isPrimaryHeading={isPrimaryHeading} />

            <MediSphereFourRoles />

            <MediSphereJourneyAndProto />

            {/* 07 // PROJECT SCREENSHOTS */}
            <section
              id="ms-screenshots"
              className="ms-section"
              aria-labelledby="ms-shots-heading"
              data-testid="project-screenshots-section"
            >
              <div className="ms-container">
                <div className="ms-section-header">
                  <span className="ms-eyebrow">07 // INTERFACE CAPTURE</span>
                  <h2 id="ms-shots-heading" className="ms-section-title">
                    MediSphere Overview Capture
                  </h2>
                  <p className="ms-section-desc">
                    Genuine capture from MediSphere stored in{' '}
                    <code>public/projects/medisphere/</code>. Click to open full-resolution
                    inspection in the lightbox.
                  </p>
                </div>

                {screenshots.length > 0 && (
                  <div className="ms-gallery-grid">
                    {screenshots.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        className={`ms-gallery-card ${
                          shot.span === 'wide' ? 'ms-gallery-card--wide' : ''
                        }`}
                        onClick={() => setActiveScreenshot(shot)}
                        aria-label={`Inspect MediSphere screenshot: ${
                          shot.caption ?? `Capture ${idx + 1}`
                        }`}
                      >
                        <div className="ms-gallery-card__frame">
                          <img
                            src={shot.src}
                            alt={shot.alt ?? `MediSphere interface capture ${idx + 1}`}
                            decoding="async"
                            className="ms-gallery-card__img"
                            onError={() =>
                              setFailedSrcs((prev) => ({ ...prev, [shot.src]: true }))
                            }
                          />
                        </div>
                        {shot.caption && (
                          <span className="ms-gallery-card__caption">{shot.caption}</span>
                        )}
                      </button>
                    ))}
                  </div>
                )}

                {/* 08 // CLOSING SCENE */}
                <footer id="ms-closing" className="ms-closing-scene">
                  <div className="ms-closing-loop-banner">
                    <span className="ms-badge ms-badge--teal">ONE PATIENT. CONNECTED CARE.</span>
                    <span>PATIENT REQUEST -&gt; RECEPTION QUEUE -&gt; DOCTOR NOTES -&gt; LAB REPORT</span>
                  </div>

                  <div className="ms-closing-copy">
                    <span className="ms-closing-brand">MediSphere</span>
                    <h3 className="ms-closing-headline">
                      Connected workflows. More coordinated care.
                    </h3>
                    <p className="ms-closing-sub">
                      MediSphere brings scheduling, focused clinical documentation, and laboratory
                      status tracking into a single calm interface prototype.
                    </p>
                  </div>

                  <div className="ms-closing-actions">
                    <button
                      type="button"
                      className="ms-btn ms-btn--secondary"
                      onClick={onClose}
                    >
                      &lt;- Return to Project Library Shelf
                    </button>

                    <div className="ms-closing-links">
                      <a
                        href={MEDISPHERE_REPO_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ms-btn ms-btn--secondary"
                      >
                        <span>GitHub Repository</span>
                        <span aria-hidden="true">-&gt;</span>
                      </a>
                      <a
                        href={MEDISPHERE_LIVE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ms-btn ms-btn--primary"
                      >
                        <span>Live Demo</span>
                        <span aria-hidden="true">-&gt;</span>
                      </a>
                      <a
                        href="/contact"
                        className="ms-btn ms-btn--secondary"
                        onClick={(event) => handleRouteClick(event, '/contact')}
                      >
                        <span>Contact Desk</span>
                        <span aria-hidden="true">-&gt;</span>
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
