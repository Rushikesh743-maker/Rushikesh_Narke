import { type MouseEvent, useCallback, useState } from 'react';
import '../../../styles/skillConnect.css';
import { getProjectWorldSpec } from '../../../config/projectWorlds';
import type { BreadcrumbItem } from '../../../config/routes';
import type { LibraryProject } from '../../../data/projectLibrary';
import {
  PROJECT_SCREENSHOTS,
  type ProjectScreenshot,
} from '../../../data/projectScreenshots';
import {
  SKILLCONNECT_LIVE_URL,
  SKILLCONNECT_REPO_URL,
} from '../../../data/skillConnectExperience';
import { ProjectExperienceShell } from '../../library/ProjectExperienceShell';
import { ScreenshotLightbox } from '../../library/ScreenshotLightbox';
import { SkillConnectHeroAndExplorer } from './SkillConnectHeroAndExplorer';
import { SkillConnectHubAndAi } from './SkillConnectHubAndAi';
import { SkillConnectResumeAndDash } from './SkillConnectResumeAndDash';

interface SkillConnectExperienceProps {
  project: LibraryProject;
  onClose: () => void;
  onNavigate?: (targetPath: string) => void;
  isPrimaryHeading?: boolean;
}

/**
 * Full Project 08 — SkillConnect Career Launch Studio
 * emerging from Volume 08 on the bookshelf.
 */
export default function SkillConnectExperience({
  project,
  onClose,
  onNavigate,
  isPrimaryHeading = false,
}: SkillConnectExperienceProps) {
  const world = getProjectWorldSpec('skillconnect')!;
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
          <div className="sc-world">
            <SkillConnectHeroAndExplorer isPrimaryHeading={isPrimaryHeading} />

            <SkillConnectHubAndAi />

            <SkillConnectResumeAndDash />

            {/* 10. SCREENSHOT GALLERY & 11. CLOSING MOMENT */}
            <section
              id="sc-screenshots"
              className="sc-section sc-section--navy"
              aria-labelledby="sc-shots-heading"
              data-testid="project-screenshots-section"
            >
              <div className="sc-container">
                <div className="sc-section-head">
                  <span className="sc-eyebrow">08 // STUDIO CAPTURE</span>
                  <h2 id="sc-shots-heading" className="sc-section-title">
                    SkillConnect Capture
                  </h2>
                  <p className="sc-section-desc">
                    Genuine capture from SkillConnect stored in{' '}
                    <code>public/projects/skillconnect/</code>. Click to inspect full-resolution
                    detail in the lightbox.
                  </p>
                </div>

                {screenshots.length > 0 && (
                  <div className="sc-gallery-grid">
                    {screenshots.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        className="sc-gallery-card"
                        onClick={() => setActiveScreenshot(shot)}
                        aria-label={`Inspect SkillConnect screenshot: ${
                          shot.caption ?? `Capture ${idx + 1}`
                        }`}
                      >
                        <div className="sc-gallery-card__frame">
                          <img
                            src={shot.src}
                            alt={shot.alt ?? `SkillConnect screenshot ${idx + 1}`}
                            decoding="async"
                            className="sc-gallery-card__img"
                            onError={() =>
                              setFailedSrcs((prev) => ({ ...prev, [shot.src]: true }))
                            }
                          />
                        </div>
                        {shot.caption && (
                          <span className="sc-gallery-card__caption">{shot.caption}</span>
                        )}
                      </button>
                    ))}
                  </div>
                )}

                <footer id="sc-closing" className="sc-closing">
                  <span className="sc-kicker">SKILLCONNECT // THE CAREER LAUNCH STUDIO</span>
                  <h3 className="sc-closing__headline">
                    DISCOVER YOUR STRENGTHS. BUILD YOUR FUTURE.
                  </h3>
                  <p className="sc-closing__sub">
                    Co-developed with Madhura Gawade, Utkarsha Belure, and Pranav Salunke to unify
                    student stream discovery, curated skill study, and structured resume assembly.
                  </p>

                  <div className="sc-closing__actions">
                    <button
                      type="button"
                      className="sc-btn sc-btn--secondary"
                      onClick={onClose}
                    >
                      &lt;- Return to Project Library Shelf
                    </button>

                    <div className="sc-closing__links">
                      <a
                        href={SKILLCONNECT_REPO_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sc-btn sc-btn--secondary"
                      >
                        GitHub -&gt;
                      </a>
                      <a
                        href={SKILLCONNECT_LIVE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sc-btn sc-btn--primary"
                      >
                        Live Demo -&gt;
                      </a>
                      <a
                        href="/contact"
                        className="sc-btn sc-btn--secondary"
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
