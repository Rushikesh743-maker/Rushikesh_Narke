import { type MouseEvent, useCallback, useState } from 'react';
import '../../../styles/nexus.css';
import { getProjectWorldSpec } from '../../../config/projectWorlds';
import type { BreadcrumbItem } from '../../../config/routes';
import {
  NEXUS_ACCOUNTABILITY_CONTROLS,
  NEXUS_ARCHITECTURE_TIERS,
  NEXUS_FRAGMENT_ITEMS,
  NEXUS_PIPELINE_STAGES,
  NEXUS_REPO_URL,
  NEXUS_SCREENSHOT_SLOTS,
} from '../../../data/nexusExperience';
import type { LibraryProject } from '../../../data/projectLibrary';
import {
  PROJECT_SCREENSHOTS,
  type ProjectScreenshot,
} from '../../../data/projectScreenshots';
import { ProjectExperienceShell } from '../../library/ProjectExperienceShell';
import { ScreenshotLightbox } from '../../library/ScreenshotLightbox';
import { NexusCaseWallHero } from './NexusCaseWallHero';
import { NexusConnectionEngine } from './NexusConnectionEngine';
import { NexusIntelligenceEngines } from './NexusIntelligenceEngines';
import { NexusProvenanceCopilot } from './NexusProvenanceCopilot';

interface NexusExperienceProps {
  project: LibraryProject;
  onClose: () => void;
  onNavigate?: (targetPath: string) => void;
  isPrimaryHeading?: boolean;
}

type FragmentPhase = 'fragmented' | 'verified' | 'context';

/**
 * Full Project 04 — NEXUS Investigative Intelligence Command Room
 * emerging from Volume 04 on the bookshelf.
 */
export default function NexusExperience({
  project,
  onClose,
  onNavigate,
  isPrimaryHeading = false,
}: NexusExperienceProps) {
  const world = getProjectWorldSpec('nexus')!;
  const [fragmentPhase, setFragmentPhase] = useState<FragmentPhase>('verified');
  const [activePipelineId, setActivePipelineId] = useState<string>('review');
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

  const activePipelineStage =
    NEXUS_PIPELINE_STAGES.find((s) => s.id === activePipelineId) ?? NEXUS_PIPELINE_STAGES[0];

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
          <div className="nx-command-room">
            {/* 01. OPENING SCENE — THE CASE WALL */}
            <section
              id="nx-wall"
              className="nx-section nx-hero"
              aria-labelledby="library-overlay-title"
            >
              <div className="nx-container nx-hero__layout">
                <div className="nx-hero__copy">
                  <div className="nx-eyebrow">
                    <span className="nx-eyebrow__dot" aria-hidden="true" />
                    <span>PROJECT 04 / INVESTIGATIVE INTELLIGENCE</span>
                  </div>

                  <HeroTitleTag id="library-overlay-title" className="nx-hero__title">
                    NEXUS
                  </HeroTitleTag>

                  <p className="nx-hero__subtitle">
                    INVESTIGATION &amp; NETWORK INTELLIGENCE PLATFORM
                  </p>

                  <p className="nx-hero__statement">
                    Turn fragmented case information into structured evidence, connected
                    intelligence, and explainable investigative insights.
                  </p>

                  <div className="nx-disclosure-badge">
                    ALL DEMONSTRATION CASES AND RECORDS ARE SYNTHETIC.
                  </div>

                  <div className="nx-hero__actions">
                    <a
                      href={NEXUS_REPO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nx-btn nx-btn--cyan"
                    >
                      <span>GitHub Repository</span>
                      <span aria-hidden="true">↗</span>
                    </a>

                    <button
                      type="button"
                      className="nx-btn nx-btn--ghost"
                      onClick={() => {
                        scrollContainerRef.current
                          ?.querySelector('#nx-network')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                    >
                      <span>Explore Connection Engine</span>
                      <span aria-hidden="true">↓</span>
                    </button>
                  </div>
                </div>

                <div className="nx-hero__wall">
                  <NexusCaseWallHero />
                </div>
              </div>
            </section>

            {/* 02. THE PROBLEM — FRAGMENTS WITHOUT CONNECTIONS */}
            <section
              id="nx-problem"
              className="nx-section"
              aria-labelledby="nx-problem-heading"
            >
              <div className="nx-container">
                <div className="nx-section-head">
                  <span className="nx-kicker">02 // FRAGMENTS WITHOUT CONNECTIONS</span>
                  <SectionHeadingTag id="nx-problem-heading" className="nx-section-title">
                    FROM DISCONNECTED CASE ARTIFACTS TO EXPLAINABLE EVIDENCE STRUCTURE
                  </SectionHeadingTag>
                  <p className="nx-section-lead">
                    NEXUS organizes and analyzes confirmed case records across documents, people,
                    vehicles, locations, and timelines—supporting investigators without claiming to
                    automatically solve cases or determine guilt.
                  </p>
                </div>

                <div className="nx-phase-bar" role="tablist" aria-label="Fragment convergence states">
                  {(
                    [
                      ['fragmented', '01 // FRAGMENTED RECORDS'],
                      ['verified', '02 // VERIFIED CONNECTIONS'],
                      ['context', '03 // INVESTIGATIVE CONTEXT'],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={fragmentPhase === id}
                      className={`nx-chip ${fragmentPhase === id ? 'is-active' : ''}`}
                      onClick={() => setFragmentPhase(id)}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className={`nx-fragment-field is-${fragmentPhase}`}>
                  {NEXUS_FRAGMENT_ITEMS.map((item) => (
                    <article key={item.id} className="nx-fragment-card">
                      <span className="nx-micro-label nx-micro-label--amber">
                        {item.label.toUpperCase()}
                      </span>
                      <strong className="nx-fragment-card__value">
                        {fragmentPhase === 'fragmented' ? item.raw : item.context}
                      </strong>
                      <span className="nx-fragment-card__tag">
                        {fragmentPhase === 'fragmented'
                          ? 'Unlinked Raw Artifact'
                          : fragmentPhase === 'verified'
                          ? 'Reviewed & Source-Bound'
                          : 'Ready for NetworkX & Timeline'}
                      </span>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* 03. THE INVESTIGATION PIPELINE */}
            <section
              id="nx-pipeline"
              className="nx-section"
              aria-labelledby="nx-pipeline-heading"
            >
              <div className="nx-container">
                <div className="nx-section-head">
                  <span className="nx-kicker">03 // INVESTIGATION PIPELINE (7 STAGES)</span>
                  <SectionHeadingTag id="nx-pipeline-heading" className="nx-section-title">
                    HUMAN-GATED PROGRESSION FROM CASE INTAKE TO CONFIRMED INTELLIGENCE
                  </SectionHeadingTag>
                  <p className="nx-section-lead">
                    Select any stage below to examine its responsibilities across the 17-tab case
                    workspace. No artificial live percentages or fake processing meters.
                  </p>
                </div>

                <div
                  className="nx-pipeline-rail"
                  role="tablist"
                  aria-label="NEXUS seven-stage pipeline"
                >
                  {NEXUS_PIPELINE_STAGES.map((stage) => {
                    const active = stage.id === activePipelineStage.id;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        className={`nx-pipe-node ${active ? 'is-active' : ''}`}
                        onClick={() => setActivePipelineId(stage.id)}
                      >
                        <span className="nx-pipe-node__step">{stage.step}</span>
                        <strong className="nx-pipe-node__title">{stage.title}</strong>
                        <span className="nx-pipe-node__sum">{stage.summary}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="nx-card nx-pipe-detail" role="tabpanel" aria-live="polite">
                  <div className="nx-pipe-detail__head">
                    <div>
                      <span className="nx-micro-label nx-micro-label--cyan">
                        STAGE {activePipelineStage.step} // {activePipelineStage.title}
                      </span>
                      <h3 className="nx-card__title">{activePipelineStage.summary}</h3>
                    </div>
                    <span className="nx-spec-badge">{activePipelineStage.artifacts}</span>
                  </div>
                  <p className="nx-card__copy">{activePipelineStage.details}</p>
                </div>
              </div>
            </section>

            {/* 04. NETWORK INTELLIGENCE — CONNECTION ENGINE */}
            <NexusConnectionEngine HeadingTag={SectionHeadingTag} />

            {/* 05 & 06. CONTRADICTIONS, HYPOTHESES, IMPACT, GAPS & TIMELINE/GEO */}
            <NexusIntelligenceEngines HeadingTag={SectionHeadingTag} />

            {/* 07 & 08. DOCUMENT PROVENANCE & MULTILINGUAL COPILOT */}
            <NexusProvenanceCopilot HeadingTag={SectionHeadingTag} />

            {/* 09 & 10. ACCOUNTABILITY & VERIFIED TECHNOLOGY ARCHITECTURE */}
            <section id="nx-stack" className="nx-section" aria-labelledby="nx-stack-heading">
              <div className="nx-container">
                <div className="nx-section-head">
                  <span className="nx-kicker">09 // GOVERNANCE &amp; TECHNOLOGY ARCHITECTURE</span>
                  <SectionHeadingTag id="nx-stack-heading" className="nx-section-title">
                    BUILT TO SUPPORT INVESTIGATOR JUDGMENT — NOT REPLACE IT
                  </SectionHeadingTag>
                  <p className="nx-section-lead">
                    NetworkX executes graph analysis cleanly in-process without needing an external
                    graph database. Deterministic analytical engines and explicit review gates anchor
                    every output to verified storage, with zero police database, CCTV, or
                    autonomous investigation claims.
                  </p>
                </div>

                <div className="nx-guardrails">
                  {NEXUS_ACCOUNTABILITY_CONTROLS.map((ctrl) => (
                    <span key={ctrl} className="nx-guardrail-pill">
                      {ctrl}
                    </span>
                  ))}
                </div>

                <div className="nx-arch-grid">
                  {NEXUS_ARCHITECTURE_TIERS.map((tier) => (
                    <article key={tier.id} className="nx-card">
                      <span className="nx-micro-label nx-micro-label--cyan">{tier.layer}</span>
                      <p className="nx-card__copy">{tier.summary}</p>
                      <ul className="nx-tech-list">
                        {tier.items.map((tech) => (
                          <li key={tech} className="nx-spec-badge">
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* 11. SCREENSHOTS & 12. CLOSING SCENE */}
            <section
              id="nx-screenshots"
              className="nx-section"
              aria-labelledby="nx-shots-heading"
              data-testid="project-screenshots-section"
            >
              <div className="nx-container">
                <div className="nx-section-head">
                  <span className="nx-kicker">10 // GENUINE PRODUCT EVIDENCE</span>
                  <SectionHeadingTag id="nx-shots-heading" className="nx-section-title">
                    PROJECT SCREENSHOTS
                  </SectionHeadingTag>
                  <p className="nx-section-lead">
                    Genuine NEXUS interface capture stored in <code>public/projects/nexus/</code>.
                    Click to inspect the full-resolution view inside the lightbox.
                  </p>
                </div>

                {screenshots.length > 0 ? (
                  <div className="nx-gallery-grid">
                    {screenshots.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        className={`nx-gallery-card ${
                          shot.span === 'wide' ? 'nx-gallery-card--wide' : ''
                        }`}
                        onClick={() => setActiveScreenshot(shot)}
                        aria-label={`Inspect NEXUS screenshot: ${
                          shot.caption ?? `Capture ${idx + 1}`
                        }`}
                      >
                        <div className="nx-gallery-card__frame">
                          <img
                            src={shot.src}
                            alt={shot.alt ?? `NEXUS application screenshot ${idx + 1}`}
                            decoding="async"
                            className="nx-gallery-card__img"
                            onError={() =>
                              setFailedSrcs((prev) => ({ ...prev, [shot.src]: true }))
                            }
                          />
                        </div>
                        {shot.caption && (
                          <span className="nx-gallery-card__caption">{shot.caption}</span>
                        )}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="nx-slots-panel">
                    <div className="nx-slots-panel__head">
                      <span className="nx-micro-label nx-micro-label--amber">
                        AWAITING GENUINE CAPTURES // public/projects/nexus/
                      </span>
                      <span className="nx-spec-badge">8 DESIGNATED WORKSPACE SLOTS READY</span>
                    </div>
                    <div className="nx-slot-grid">
                      {NEXUS_SCREENSHOT_SLOTS.map((slot, idx) => (
                        <div key={slot} className="nx-slot-item">
                          <span>0{idx + 1}</span>
                          <strong>{slot}</strong>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* CLOSING SCENE — FROM EVIDENCE TO UNDERSTANDING */}
                <footer id="nx-closing" className="nx-closing-scene">
                  <div className="nx-closing-scene__copy">
                    <span className="nx-kicker">11 // FROM EVIDENCE TO UNDERSTANDING</span>
                    <h3 className="nx-closing-scene__headline">
                      Every connection deserves context.
                    </h3>
                    <p className="nx-closing-scene__sub">
                      NEXUS brings documents, confirmed relationships, and analytical evidence into
                      one structured investigation workspace.
                    </p>
                  </div>

                  <div className="nx-closing-scene__actions">
                    <button type="button" className="nx-btn nx-btn--ghost" onClick={onClose}>
                      ← Return to Project Library Shelf
                    </button>
                    <a
                      href={NEXUS_REPO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nx-btn nx-btn--cyan"
                    >
                      <span>GitHub Repository</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <a
                      href="/contact"
                      className="nx-btn nx-btn--ghost"
                      onClick={(event) => handleRouteClick(event, '/contact')}
                    >
                      <span>Contact Desk</span>
                      <span aria-hidden="true">→</span>
                    </a>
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
