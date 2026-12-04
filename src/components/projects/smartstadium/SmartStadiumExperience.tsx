import { type MouseEvent, useCallback, useState } from 'react';
import '../../../styles/smartStadium.css';
import { getProjectWorldSpec } from '../../../config/projectWorlds';
import type { BreadcrumbItem } from '../../../config/routes';
import type { LibraryProject } from '../../../data/projectLibrary';
import {
  PROJECT_SCREENSHOTS,
  type ProjectScreenshot,
} from '../../../data/projectScreenshots';
import {
  SMARTSTADIUM_LIVE_URL,
  SMARTSTADIUM_REPO_URL,
} from '../../../data/smartStadiumExperience';
import { ProjectExperienceShell } from '../../library/ProjectExperienceShell';
import { ScreenshotLightbox } from '../../library/ScreenshotLightbox';
import { SmartStadiumLiveAndPredict } from './SmartStadiumLiveAndPredict';
import { SmartStadiumOperationsModules } from './SmartStadiumOperationsModules';
import { SmartStadiumRoutingAndEmergency } from './SmartStadiumRoutingAndEmergency';
import { StadiumArenaMapSvg } from './StadiumArenaMapSvg';

interface SmartStadiumExperienceProps {
  project: LibraryProject;
  onClose: () => void;
  onNavigate?: (targetPath: string) => void;
  isPrimaryHeading?: boolean;
}

const CONGESTION_POINTS = [
  {
    id: 'cp-entry',
    title: 'Entry Gate Surges',
    impact: 'Gate 3 (South) absorbs transit spikes (86% load) while Gate 4 (West) stays at 25%.',
  },
  {
    id: 'cp-corridor',
    title: 'Concourse Bottlenecks',
    impact: 'South Corridor buildup spills backward toward bowl staircases if left unrouted.',
  },
  {
    id: 'cp-seating',
    title: 'Seating Bowl Access',
    impact: 'Uneven pre-kickoff arrival delays section ingress across SE & NE quarters.',
  },
  {
    id: 'cp-food',
    title: 'Half-Time Concession Queues',
    impact: 'Pizza Palace hits ~15 min wait while Taco Stand on the South concourse moves in ~5 min.',
  },
  {
    id: 'cp-egress',
    title: 'Post-Match Exit Navigation',
    impact: 'Least-crowded exit allocation spreads departure flow evenly toward open gates.',
  },
] as const;

/**
 * Full Project 05 — SmartStadium AI Operations Command Centre
 * emerging from Volume 05 on the bookshelf.
 */
export default function SmartStadiumExperience({
  project,
  onClose,
  onNavigate,
  isPrimaryHeading = false,
}: SmartStadiumExperienceProps) {
  const world = getProjectWorldSpec('smartstadium-ai')!;
  const [activeCongestionId, setActiveCongestionId] = useState<string>('cp-entry');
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

  const activeCongestion =
    CONGESTION_POINTS.find((c) => c.id === activeCongestionId) ?? CONGESTION_POINTS[0];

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
          <div className="st-command-centre">
            {/* 01. OPENING — ENTER THE STADIUM */}
            <section
              id="st-arena"
              className="st-section st-hero"
              aria-labelledby="library-overlay-title"
            >
              <div className="st-floodlight-beams" aria-hidden="true" />
              <div className="st-container st-hero__layout">
                <div className="st-hero__copy">
                  <div className="st-eyebrow">
                    <span className="st-eyebrow__dot" aria-hidden="true" />
                    <span>PROJECT 05 / VENUE INTELLIGENCE</span>
                  </div>

                  <HeroTitleTag id="library-overlay-title" className="st-hero__title">
                    SMARTSTADIUM AI
                  </HeroTitleTag>

                  <p className="st-hero__lead-bold">
                    An intelligent stadium experience, designed around crowd movement, navigation
                    and matchday operations.
                  </p>

                  <p className="st-hero__subline">
                    Simulate crowd behaviour. Understand congestion. Find smarter routes.
                  </p>

                  <div className="st-metaphor-bar">
                    THE STADIUM IS ALIVE. THE SYSTEM UNDERSTANDS ITS MOVEMENT.
                  </div>

                  <div className="st-hero__actions">
                    <a
                      href={SMARTSTADIUM_LIVE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="st-btn st-btn--green"
                    >
                      <span>Open Live Application</span>
                      <span aria-hidden="true">↗</span>
                    </a>

                    <a
                      href={SMARTSTADIUM_REPO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="st-btn st-btn--ghost"
                    >
                      <span>GitHub Repository</span>
                      <span aria-hidden="true">↗</span>
                    </a>

                    <button
                      type="button"
                      className="st-btn st-btn--ghost"
                      onClick={() => {
                        scrollContainerRef.current
                          ?.querySelector('#st-navigation')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                    >
                      <span>Explore Smart Routing</span>
                      <span aria-hidden="true">↓</span>
                    </button>
                  </div>
                </div>

                {/* Opening Architectural Stadium SVG */}
                <div className="st-hero__arena">
                  <div className="st-hero__arena-bar">
                    <span>MATCHDAY ARENA // 16 SIMULATED ZONES ACTIVE</span>
                    <span className="st-spec-badge">SIMULATED CROWD TELEMETRY</span>
                  </div>
                  <StadiumArenaMapSvg
                    routePathIds={['gate-4', 'corridor-west', 'section-a']}
                    routeColor="#68C5D2"
                    ariaLabel="Opening illuminated SmartStadium AI architectural stadium layout"
                  />
                </div>
              </div>
            </section>

            {/* 02. THE PROBLEM — A STADIUM IN MOTION */}
            <section
              id="st-problem"
              className="st-section"
              aria-labelledby="st-problem-heading"
            >
              <div className="st-container">
                <div className="st-section-head">
                  <span className="st-kicker">02 // A STADIUM IN MOTION</span>
                  <SectionHeadingTag id="st-problem-heading" className="st-section-title">
                    WHERE BOTTLENECKS FORM ACROSS GATES, CORRIDORS &amp; CONCESSIONS
                  </SectionHeadingTag>
                  <p className="st-section-lead">
                    Thousands of simultaneous movements converge at entry plazas, narrow concourses,
                    seating sections, and half-time concessions. Inspect each friction point below.
                  </p>
                </div>

                <div className="st-problem-grid">
                  <div className="st-problem-tabs" role="tablist" aria-label="Congestion points">
                    {CONGESTION_POINTS.map((pt, idx) => {
                      const active = pt.id === activeCongestion.id;
                      return (
                        <button
                          key={pt.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          className={`st-problem-btn ${active ? 'is-active' : ''}`}
                          onClick={() => setActiveCongestionId(pt.id)}
                        >
                          <span>0{idx + 1}</span>
                          <strong>{pt.title}</strong>
                        </button>
                      );
                    })}
                  </div>

                  <div className="st-card st-problem-detail" role="tabpanel" aria-live="polite">
                    <span className="st-micro-label st-micro-label--amber">
                      CONGESTION DYNAMICS // OPERATIONAL CHALLENGE
                    </span>
                    <h3 className="st-card__title">{activeCongestion.title}</h3>
                    <p className="st-card__copy">{activeCongestion.impact}</p>
                    <p className="st-card__note">
                      SmartStadium AI connects zone congestion monitoring with Dijkstra crowd
                      penalties so navigation responds dynamically as queue loads build.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 06 & 07: LIVE STADIUM CROWD INTELLIGENCE & PREDICTIVE VIEW */}
            <SmartStadiumLiveAndPredict HeadingTag={SectionHeadingTag} />

            {/* 08 & 09: DIJKSTRA SMART NAVIGATION & SIMULATED EMERGENCY ROUTING */}
            <SmartStadiumRoutingAndEmergency HeadingTag={SectionHeadingTag} />

            {/* 10, 11, 12 & 13: ALERTS, FOOD QUEUES, VOICE/PREFERENCES & TECH ARCHITECTURE */}
            <SmartStadiumOperationsModules HeadingTag={SectionHeadingTag} />

            {/* 14. ATTACHED GENUINE SCREENSHOT & 15. FINAL MOMENT */}
            <section
              id="st-screenshots"
              className="st-section"
              aria-labelledby="st-shots-heading"
              data-testid="project-screenshots-section"
            >
              <div className="st-container">
                <div className="st-section-head">
                  <span className="st-kicker">11 // LIVE APPLICATION EVIDENCE</span>
                  <SectionHeadingTag id="st-shots-heading" className="st-section-title">
                    INSIDE SMARTSTADIUM AI
                  </SectionHeadingTag>
                  <p className="st-section-lead">
                    Genuine capture from the live SmartStadium AI operations console stored in{' '}
                    <code>public/projects/smartstadium-ai/</code>. Click to inspect full-resolution
                    detail inside the lightbox.
                  </p>
                </div>

                {screenshots.length > 0 && (
                  <div className="st-gallery-grid">
                    {screenshots.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        className={`st-gallery-card ${
                          shot.span === 'wide' ? 'st-gallery-card--wide' : ''
                        }`}
                        onClick={() => setActiveScreenshot(shot)}
                        aria-label={`Inspect SmartStadium AI screenshot: ${
                          shot.caption ?? `Capture ${idx + 1}`
                        }`}
                      >
                        <div className="st-gallery-card__frame">
                          <img
                            src={shot.src}
                            alt={shot.alt ?? `SmartStadium AI screenshot ${idx + 1}`}
                            decoding="async"
                            className="st-gallery-card__img"
                            onError={() =>
                              setFailedSrcs((prev) => ({ ...prev, [shot.src]: true }))
                            }
                          />
                        </div>
                        {shot.caption && (
                          <span className="st-gallery-card__caption">{shot.caption}</span>
                        )}
                      </button>
                    ))}
                  </div>
                )}

                {/* 15. FINAL MOMENT */}
                <footer id="st-closing" className="st-closing-scene">
                  <div className="st-closing-scene__overview">
                    <span className="st-kicker">12 // STADIUM OPERATIONS COMMAND CENTRE</span>
                    <h3 className="st-closing-scene__headline">
                      BETTER MOVEMENT. CLEARER OPERATIONS. A SMARTER STADIUM EXPERIENCE.
                    </h3>
                  </div>

                  <div className="st-closing-scene__actions">
                    <button type="button" className="st-btn st-btn--ghost" onClick={onClose}>
                      ← Return to Project Library Shelf
                    </button>

                    <div className="st-closing-scene__links">
                      <a
                        href={SMARTSTADIUM_REPO_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="st-btn st-btn--ghost"
                      >
                        <span>GitHub Repository</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                      <a
                        href={SMARTSTADIUM_LIVE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="st-btn st-btn--green"
                      >
                        <span>Open Live Application</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                      <a
                        href="/contact"
                        className="st-btn st-btn--ghost"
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
