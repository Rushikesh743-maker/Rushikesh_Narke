import { type MouseEvent, useCallback, useState } from 'react';
import '../../../styles/reliefLink.css';
import { getProjectWorldSpec } from '../../../config/projectWorlds';
import type { BreadcrumbItem } from '../../../config/routes';
import type { LibraryProject } from '../../../data/projectLibrary';
import {
  PROJECT_SCREENSHOTS,
  type ProjectScreenshot,
} from '../../../data/projectScreenshots';
import {
  RELIEFLINK_LIVE_URL,
  RELIEFLINK_REPO_URL,
} from '../../../data/reliefLinkExperience';
import { ProjectExperienceShell } from '../../library/ProjectExperienceShell';
import { ScreenshotLightbox } from '../../library/ScreenshotLightbox';
import { ReliefLinkIntelAndArch } from './ReliefLinkIntelAndArch';
import { ReliefLinkNetworkHero } from './ReliefLinkNetworkHero';
import { ReliefLinkSimulationLab } from './ReliefLinkSimulationLab';
import { ReliefLinkSosAndNgo } from './ReliefLinkSosAndNgo';

interface ReliefLinkExperienceProps {
  project: LibraryProject;
  onClose: () => void;
  onNavigate?: (targetPath: string) => void;
  isPrimaryHeading?: boolean;
}

const GAP_TRANSFORMATION_STEPS = [
  {
    id: 'need',
    step: '01',
    title: 'NEED',
    fragmented: 'Unclear voice call drops before communicating exact medical aid needed.',
    connected: 'Citizen triggers One-Tap SOS or structured Medical/Rescue/Food category.',
  },
  {
    id: 'request',
    step: '02',
    title: 'REQUEST',
    fragmented: 'Location described verbally without coordinate reference or offline safety.',
    connected: 'Request attaches coordinate context & queues safely in browser localStorage if offline.',
  },
  {
    id: 'coordination',
    step: '03',
    title: 'COORDINATION',
    fragmented: 'Responders work off scattered spreadsheets without mutual visibility.',
    connected: 'Seeded NGO Operations Map links prioritized requests directly to active units.',
  },
  {
    id: 'response',
    step: '04',
    title: 'RESPONSE',
    fragmented: 'Requester never learns whether help is dispatched or already in progress.',
    connected: 'Shared lifecycle state advances transparently from PENDING through COMPLETED.',
  },
] as const;

/**
 * Full Project 06 — ReliefLink Humanitarian Response Network
 * emerging from Volume 06 on the bookshelf.
 */
export default function ReliefLinkExperience({
  project,
  onClose,
  onNavigate,
  isPrimaryHeading = false,
}: ReliefLinkExperienceProps) {
  const world = getProjectWorldSpec('relieflink')!;
  const [gapView, setGapView] = useState<'connected' | 'fragmented'>('connected');
  const [activeScreenshot, setActiveScreenshot] = useState<ProjectScreenshot | null>(null);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  const closeScreenshot = useCallback(() => {
    setActiveScreenshot(null);
  }, []);

  const screenshots = (PROJECT_SCREENSHOTS[project.slug] ?? []).filter(
    (s) => !failedSrcs[s.src],
  );

  const breadcrumbs: BreadcrumbItem[] = [
    { label: 'Home', path: '/' },
    { label: 'Projects', path: '/projects' },
    { label: project.title, path: `/projects/${project.slug}`, current: true },
  ];

  const HeroTitleTag = isPrimaryHeading ? 'h1' : 'h2';
  const SectionHeadingTag = isPrimaryHeading ? 'h2' : 'h3';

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
        {(scrollContainerRef) => (
          <div className="rl-response-world">
            {/* 04. OPENING EXPERIENCE — A NETWORK OF HELP */}
            <section
              id="rl-network"
              className="rl-section rl-hero"
              aria-labelledby="library-overlay-title"
            >
              <div className="rl-container rl-hero__layout">
                <div className="rl-hero__copy">
                  <div className="rl-eyebrow">
                    <span className="rl-eyebrow__dot" aria-hidden="true" />
                    <span>PROJECT 06 / HUMANITARIAN RESPONSE TECHNOLOGY</span>
                  </div>

                  <HeroTitleTag id="library-overlay-title" className="rl-hero__title">
                    RELIEFLINK
                  </HeroTitleTag>

                  <p className="rl-hero__headline">When seconds matter, we close the gap.</p>

                  <p className="rl-hero__lead">
                    ReliefLink explores how emergency assistance requests, geographic context, and
                    NGO coordination can come together in one response network.
                  </p>

                  <div className="rl-metaphor-bar">
                    WHEN HELP IS NEEDED, EVERY CONNECTION MATTERS.
                  </div>

                  <div className="rl-hero__actions">
                    <a
                      href={RELIEFLINK_LIVE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rl-btn rl-btn--teal"
                    >
                      <span>Live Demo</span>
                      <span aria-hidden="true">↗</span>
                    </a>

                    <a
                      href={RELIEFLINK_REPO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rl-btn rl-btn--ghost"
                    >
                      <span>GitHub Repository</span>
                      <span aria-hidden="true">↗</span>
                    </a>

                    <button
                      type="button"
                      className="rl-btn rl-btn--ghost"
                      onClick={() => {
                        scrollContainerRef.current
                          ?.querySelector('#rl-sos')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                    >
                      <span>Try SOS Demo</span>
                      <span aria-hidden="true">↓</span>
                    </button>
                  </div>
                </div>

                <div className="rl-hero__visual">
                  <ReliefLinkNetworkHero />
                </div>
              </div>
            </section>

            {/* 05. THE PROBLEM — HELP SHOULD NOT GET LOST */}
            <section
              id="rl-problem"
              className="rl-section"
              aria-labelledby="rl-problem-heading"
            >
              <div className="rl-container">
                <div className="rl-section-head">
                  <span className="rl-kicker">02 // CLOSING THE COORDINATION GAP</span>
                  <SectionHeadingTag id="rl-problem-heading" className="rl-section-title">
                    HELP SHOULD NOT GET LOST BETWEEN NEED &amp; RESPONSE
                  </SectionHeadingTag>
                  <p className="rl-section-lead">
                    Switch below between ad-hoc fragmented communication and ReliefLink&apos;s
                    structured flow: <code>NEED → REQUEST → COORDINATION → RESPONSE</code>.
                  </p>
                </div>

                <div className="rl-gap-controls" role="tablist" aria-label="Compare fragmented vs connected flow">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={gapView === 'fragmented'}
                    className={`rl-chip ${gapView === 'fragmented' ? 'is-active' : ''}`}
                    onClick={() => setGapView('fragmented')}
                  >
                    Before: Fragmented Handoffs
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={gapView === 'connected'}
                    className={`rl-chip ${gapView === 'connected' ? 'is-active' : ''}`}
                    onClick={() => setGapView('connected')}
                  >
                    With ReliefLink Network
                  </button>
                </div>

                <div className={`rl-gap-grid is-${gapView}`}>
                  {GAP_TRANSFORMATION_STEPS.map((item) => (
                    <article key={item.id} className="rl-card rl-gap-card">
                      <div className="rl-gap-card__head">
                        <span className="rl-micro-label rl-micro-label--teal">{item.step}</span>
                        <strong>{item.title}</strong>
                      </div>
                      <p className="rl-card__copy">
                        {gapView === 'fragmented' ? item.fragmented : item.connected}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* 06 & 07. THE SOS EXPERIENCE & NGO OPERATIONS RESPONSE MAP */}
            <ReliefLinkSosAndNgo HeadingTag={SectionHeadingTag} />

            {/* 08. DISASTER SIMULATION — RESPONSE UNDER PRESSURE */}
            <ReliefLinkSimulationLab HeadingTag={SectionHeadingTag} />

            {/* 09, 10 & 11. PRIORITY/MATCHING, OFFLINE RESILIENCE & SYSTEM ARCHITECTURE */}
            <ReliefLinkIntelAndArch HeadingTag={SectionHeadingTag} />

            {/* 12. SCREENSHOT GALLERY & 13. CLOSING EXPERIENCE */}
            <section
              id="rl-screenshots"
              className="rl-section"
              aria-labelledby="rl-shots-heading"
              data-testid="project-screenshots-section"
            >
              <div className="rl-container">
                <div className="rl-section-head">
                  <span className="rl-kicker">09 // GENUINE APPLICATION CAPTURE</span>
                  <SectionHeadingTag id="rl-shots-heading" className="rl-section-title">
                    PROJECT SCREENSHOTS
                  </SectionHeadingTag>
                  <p className="rl-section-lead">
                    Genuine capture from ReliefLink stored in{' '}
                    <code>public/projects/relieflink/</code>. Click to open full-resolution
                    inspection in the lightbox.
                  </p>
                </div>

                {screenshots.length > 0 && (
                  <div className="rl-gallery-grid">
                    {screenshots.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        className={`rl-gallery-card ${
                          shot.span === 'wide' ? 'rl-gallery-card--wide' : ''
                        }`}
                        onClick={() => setActiveScreenshot(shot)}
                        aria-label={`Inspect ReliefLink screenshot: ${
                          shot.caption ?? `Capture ${idx + 1}`
                        }`}
                      >
                        <div className="rl-gallery-card__frame">
                          <img
                            src={shot.src}
                            alt={shot.alt ?? `ReliefLink application screenshot ${idx + 1}`}
                            decoding="async"
                            className="rl-gallery-card__img"
                            onError={() =>
                              setFailedSrcs((prev) => ({ ...prev, [shot.src]: true }))
                            }
                          />
                        </div>
                        {shot.caption && (
                          <span className="rl-gallery-card__caption">{shot.caption}</span>
                        )}
                      </button>
                    ))}
                  </div>
                )}

                {/* 13. CLOSING EXPERIENCE */}
                <footer id="rl-closing" className="rl-closing-scene">
                  <div className="rl-closing-resolved-banner">
                    <span className="rl-status-pill rl-status-pill--resolved">
                      ILLUSTRATIVE RESOLVED WORKFLOW
                    </span>
                    <span>
                      REQUEST PING → ASSIGNED UNIT → IN PROGRESS → REACHED HELP (RESOLVED)
                    </span>
                  </div>

                  <div className="rl-closing-scene__copy">
                    <h3 className="rl-closing-scene__headline">
                      Technology matters most when it helps people reach help.
                    </h3>
                    <p className="rl-closing-scene__sub">
                      ReliefLink explores a more connected approach to emergency assistance,
                      geographic coordination, and humanitarian response planning.
                    </p>
                  </div>

                  <div className="rl-closing-scene__actions">
                    <button type="button" className="rl-btn rl-btn--ghost" onClick={onClose}>
                      ← Return to Project Library Shelf
                    </button>

                    <div className="rl-closing-scene__links">
                      <a
                        href={RELIEFLINK_REPO_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rl-btn rl-btn--ghost"
                      >
                        <span>GitHub Repository</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                      <a
                        href={RELIEFLINK_LIVE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rl-btn rl-btn--teal"
                      >
                        <span>Live Demo</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                      <a
                        href="/contact"
                        className="rl-btn rl-btn--ghost"
                        onClick={(event) => handleRouteClick(event, '/contact')}
                      >
                        <span>Contact Desk</span>
                        <span aria-hidden="true">→</span>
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
