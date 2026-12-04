import { type MouseEvent, useCallback, useState } from 'react';
import '../../../styles/heartSight.css';
import { getProjectWorldSpec } from '../../../config/projectWorlds';
import type { BreadcrumbItem } from '../../../config/routes';
import {
  HEARTSIGHT_LIVE_URL,
  HEARTSIGHT_REPO_URL,
} from '../../../data/heartSightExperience';
import type { LibraryProject } from '../../../data/projectLibrary';
import {
  PROJECT_SCREENSHOTS,
  type ProjectScreenshot,
} from '../../../data/projectScreenshots';
import { ProjectExperienceShell } from '../../library/ProjectExperienceShell';
import { ScreenshotLightbox } from '../../library/ScreenshotLightbox';
import { HeartSightHeroAndPipeline } from './HeartSightHeroAndPipeline';
import { HeartSightMetricsAndBodyMap } from './HeartSightMetricsAndBodyMap';
import { HeartSightToolkitAndArch } from './HeartSightToolkitAndArch';

interface HeartSightExperienceProps {
  project: LibraryProject;
  onClose: () => void;
  onNavigate?: (targetPath: string) => void;
  isPrimaryHeading?: boolean;
}

/**
 * Full Project 09 — HeartSight Human Vitality Studio
 * emerging from Volume 09 on the bookshelf.
 */
export default function HeartSightExperience({
  project,
  onClose,
  onNavigate,
  isPrimaryHeading = false,
}: HeartSightExperienceProps) {
  const world = getProjectWorldSpec('heartsight')!;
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
          <div className="hs-world">
            <HeartSightHeroAndPipeline isPrimaryHeading={isPrimaryHeading} />

            <HeartSightMetricsAndBodyMap />

            <HeartSightToolkitAndArch />

            {/* 09. SCREENSHOT GALLERY & 10. CLOSING COMPOSITION */}
            <section
              id="hs-screenshots"
              className="hs-section hs-section--surface"
              aria-labelledby="hs-shots-heading"
              data-testid="project-screenshots-section"
            >
              <div className="hs-container">
                <div className="hs-section-head">
                  <span className="hs-eyebrow">08 // INTERFACE CAPTURE</span>
                  <h2 id="hs-shots-heading" className="hs-section-title">
                    HeartSight Interface Capture
                  </h2>
                  <p className="hs-section-desc">
                    Genuine capture from HeartSight stored in{' '}
                    <code>public/projects/heartsight/</code>. Click to open full-resolution
                    inspection in the lightbox.
                  </p>
                </div>

                {screenshots.length > 0 && (
                  <div className="hs-gallery-grid">
                    {screenshots.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        className="hs-gallery-card"
                        onClick={() => setActiveScreenshot(shot)}
                        aria-label={`Inspect HeartSight screenshot: ${
                          shot.caption ?? `Capture ${idx + 1}`
                        }`}
                      >
                        <div className="hs-gallery-card__frame">
                          <img
                            src={shot.src}
                            alt={shot.alt ?? `HeartSight screenshot ${idx + 1}`}
                            decoding="async"
                            className="hs-gallery-card__img"
                            onError={() =>
                              setFailedSrcs((prev) => ({ ...prev, [shot.src]: true }))
                            }
                          />
                        </div>
                        {shot.caption && (
                          <span className="hs-gallery-card__caption">{shot.caption}</span>
                        )}
                      </button>
                    ))}
                  </div>
                )}

                <footer id="hs-closing" className="hs-closing">
                  <svg
                    viewBox="0 0 360 38"
                    className="hs-closing__wave"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 20 L124 20 L138 14 L150 20 L160 28 L174 4 L188 34 L200 20 L216 14 L228 20 L356 20"
                      fill="none"
                      stroke="#E98279"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  <span className="hs-kicker">HEARTSIGHT // THE HUMAN VITALITY STUDIO</span>
                  <h3 className="hs-closing__headline">
                    Technology that helps us pay attention to what matters.
                  </h3>
                  <p className="hs-closing__sub">
                    Experimental browser signal awareness paired with rule-based body guidance and
                    local session visibility—built to help individuals reflect on everyday
                    wellbeing.
                  </p>

                  <div className="hs-closing__actions">
                    <button
                      type="button"
                      className="hs-btn hs-btn--secondary"
                      onClick={onClose}
                    >
                      &lt;- Return to Project Library Shelf
                    </button>

                    <div className="hs-closing__links">
                      <a
                        href={HEARTSIGHT_REPO_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hs-btn hs-btn--secondary"
                      >
                        GitHub -&gt;
                      </a>
                      <a
                        href={HEARTSIGHT_LIVE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hs-btn hs-btn--primary"
                      >
                        Live Application -&gt;
                      </a>
                      <a
                        href="/contact"
                        className="hs-btn hs-btn--secondary"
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
