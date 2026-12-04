import { type MouseEvent, useCallback, useState } from 'react';
import '../../../styles/sunosahi.css';
import { getProjectWorldSpec } from '../../../config/projectWorlds';
import type { BreadcrumbItem } from '../../../config/routes';
import type { LibraryProject } from '../../../data/projectLibrary';
import {
  PROJECT_SCREENSHOTS,
  type ProjectScreenshot,
} from '../../../data/projectScreenshots';
import {
  SUNOSAHI_DRIFT_STAGES,
  SUNOSAHI_PIPELINE_FLOW,
  SUNOSAHI_REPO_URL,
  SUNOSAHI_TECH_STACK,
} from '../../../data/sunosahiExperience';
import { ProjectExperienceShell } from '../../library/ProjectExperienceShell';
import { ScreenshotLightbox } from '../../library/ScreenshotLightbox';
import { SunoSahiChainAndMemory } from './SunoSahiChainAndMemory';
import { SunoSahiFamilyAccessibilityGraph } from './SunoSahiFamilyAccessibilityGraph';
import { SunoSahiMeaningChecksum } from './SunoSahiMeaningChecksum';
import { SunoSahiWaveHero } from './SunoSahiWaveHero';

interface SunoSahiExperienceProps {
  project: LibraryProject;
  onClose: () => void;
  onNavigate?: (targetPath: string) => void;
  isPrimaryHeading?: boolean;
}

/**
 * Full Project 03 — SunoSahi Conversation Memory Archive emerging from
 * Volume 03 on the bookshelf.
 */
export default function SunoSahiExperience({
  project,
  onClose,
  onNavigate,
  isPrimaryHeading = false,
}: SunoSahiExperienceProps) {
  const world = getProjectWorldSpec('sunosahi')!;
  const [activeDriftId, setActiveDriftId] = useState<string>('doctor');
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

  const activeDriftStage =
    SUNOSAHI_DRIFT_STAGES.find((d) => d.id === activeDriftId) ?? SUNOSAHI_DRIFT_STAGES[0];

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
          <div className="ss-archive">
            {/* 01. OPENING — A VOICE BECOMES MEANING */}
            <section
              id="ss-opening"
              className="ss-section ss-hero"
              aria-labelledby="library-overlay-title"
            >
              <div className="ss-container ss-hero__layout">
                <div className="ss-hero__header">
                  <div className="ss-eyebrow">
                    <span className="ss-eyebrow__dot" aria-hidden="true" />
                    <span>PROJECT 03 / COMMUNICATION INTELLIGENCE</span>
                  </div>

                  <HeroTitleTag id="library-overlay-title" className="ss-hero__title">
                    SUNOSAHI
                  </HeroTitleTag>

                  <p className="ss-hero__subtitle">
                    MULTILINGUAL CONVERSATION INTELLIGENCE PLATFORM
                  </p>

                  <blockquote className="ss-hero__manifesto">
                    &ldquo;Don&apos;t just hear the words. Understand whether the meaning
                    survived.&rdquo;
                  </blockquote>

                  <p className="ss-hero__lead">
                    SunoSahi transforms important spoken conversations into understandable,
                    traceable, and accessible information — helping people preserve what was
                    actually communicated.
                  </p>

                  <div className="ss-hero__journey" aria-label="Meaning pipeline overview">
                    <span>VOICE</span>
                    <span aria-hidden="true">→</span>
                    <span>TRANSCRIPTION</span>
                    <span aria-hidden="true">→</span>
                    <span>UNDERSTANDING</span>
                    <span aria-hidden="true">→</span>
                    <span>MEANING VERIFICATION</span>
                    <span aria-hidden="true">→</span>
                    <span>MEMORY</span>
                    <span aria-hidden="true">→</span>
                    <span>SHARING</span>
                  </div>

                  <div className="ss-hero__actions">
                    <a
                      href={SUNOSAHI_REPO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ss-btn ss-btn--teal"
                    >
                      <span>GitHub Repository</span>
                      <span aria-hidden="true">↗</span>
                    </a>

                    <button
                      type="button"
                      className="ss-btn ss-btn--ghost"
                      onClick={() => {
                        scrollContainerRef.current
                          ?.querySelector('#ss-checksum')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                    >
                      <span>Explore Meaning Checksum</span>
                      <span aria-hidden="true">↓</span>
                    </button>
                  </div>
                </div>

                {/* Living Waveform-to-Memory Visual Centerpiece */}
                <div className="ss-hero__visual">
                  <SunoSahiWaveHero />
                </div>
              </div>
            </section>

            {/* 02. THE PROBLEM — WHEN MEANING GETS LOST */}
            <section
              id="ss-problem"
              className="ss-section"
              aria-labelledby="ss-problem-heading"
            >
              <div className="ss-container">
                <div className="ss-section-head">
                  <span className="ss-kicker">02 // WHEN MEANING GETS LOST IN RELAY</span>
                  <SectionHeadingTag id="ss-problem-heading" className="ss-section-title">
                    WORDS CARRY CRITICAL DETAILS. EACH RELAY CAN SHIFT OR SILENTLY DROP THEM.
                  </SectionHeadingTag>
                  <p className="ss-section-lead">
                    SunoSahi supports clinical handovers as well as other high-stakes conversations
                    (legal, financial, family). It surfaces drift transparently for human review —
                    never acting as an autonomous medical diagnostic system.
                  </p>
                </div>

                <div className="ss-drift-rail" role="tablist" aria-label="Communication drift stages">
                  {SUNOSAHI_DRIFT_STAGES.map((stage) => {
                    const active = stage.id === activeDriftStage.id;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        className={`ss-drift-step ss-drift-step--${stage.tone} ${
                          active ? 'is-active' : ''
                        }`}
                        onClick={() => setActiveDriftId(stage.id)}
                      >
                        <span className="ss-drift-step__num">{stage.step}</span>
                        <strong className="ss-drift-step__role">{stage.role}</strong>
                        <span className="ss-drift-step__state">{stage.stateLabel}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="ss-drift-panel" role="tabpanel" aria-live="polite">
                  <div className="ss-drift-panel__head">
                    <div>
                      <span className="ss-micro-label ss-micro-label--amber">
                        ILLUSTRATIVE COMMUNICATION RELAY // {activeDriftStage.channel}
                      </span>
                      <h3 className="ss-drift-panel__title">{activeDriftStage.role}</h3>
                    </div>
                    <span className={`ss-status-badge ss-status-badge--${activeDriftStage.tone}`}>
                      {activeDriftStage.stateLabel}
                    </span>
                  </div>

                  <blockquote className="ss-drift-quote">
                    &ldquo;{activeDriftStage.utterance}&rdquo;
                  </blockquote>

                  <div className="ss-attr-grid">
                    {activeDriftStage.attributeStates.map((item) => (
                      <div
                        key={item.attribute}
                        className={`ss-attr-cell ss-attr-cell--${item.status.toLowerCase()}`}
                      >
                        <div className="ss-attr-cell__top">
                          <span>{item.attribute}</span>
                          <span
                            className={`ss-status-badge ss-status-badge--${item.status.toLowerCase()}`}
                          >
                            {item.status}
                          </span>
                        </div>
                        <p>{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* 05 & 06: VOICE INBOX & THE MEANING CHECKSUM */}
            <SunoSahiMeaningChecksum HeadingTag={SectionHeadingTag} />

            {/* 07, 08 & 09: MEANING CHAIN, CONVERSATION MEMORY & ASK SUNOSAHI */}
            <SunoSahiChainAndMemory HeadingTag={SectionHeadingTag} />

            {/* 10, 11 & 12: FAMILY CONNECT, ACCESSIBLE VIEWER & INTELLIGENCE GRAPH */}
            <SunoSahiFamilyAccessibilityGraph HeadingTag={SectionHeadingTag} />

            {/* 13. THE TECHNOLOGY BEHIND IT */}
            <section id="ss-stack" className="ss-section" aria-labelledby="ss-stack-heading">
              <div className="ss-container">
                <div className="ss-section-head">
                  <span className="ss-kicker">10 // VERIFIED ARCHITECTURE &amp; PIPELINE</span>
                  <SectionHeadingTag id="ss-stack-heading" className="ss-section-title">
                    FROM SPOKEN AUDIO TO FILE-BACKED EVIDENCE ARCHITECTURE
                  </SectionHeadingTag>
                  <p className="ss-section-lead">
                    Implemented with React 18, TypeScript, Vite, Tailwind CSS, Node.js, Express,
                    Gnani Prisma Speech-to-Text API, and file-backed JSON storage in the current
                    repository — without unimplemented external database claims.
                  </p>
                </div>

                {/* Connected Architectural Flow */}
                <div className="ss-arch-flow">
                  {SUNOSAHI_PIPELINE_FLOW.map((layer, index) => (
                    <div key={layer.step} className="ss-arch-layer">
                      <div className="ss-arch-layer__badge">{layer.step}</div>
                      <div className="ss-arch-layer__body">
                        <h4>{layer.title}</h4>
                        <p>{layer.detail}</p>
                      </div>
                      {index < SUNOSAHI_PIPELINE_FLOW.length - 1 && (
                        <span className="ss-arch-layer__arrow" aria-hidden="true">
                          ↓
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                {/* Technology Layers */}
                <div className="ss-stack-grid">
                  {SUNOSAHI_TECH_STACK.map((group) => (
                    <article key={group.id} className="ss-stack-card">
                      <span className="ss-stack-card__layer">{group.layer}</span>
                      <ul className="ss-stack-pills">
                        {group.items.map((tech) => (
                          <li key={tech} className="ss-spec-pill">
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* 14. SCREENSHOTS — REAL PRODUCT EVIDENCE */}
            <section
              id="ss-screenshots"
              className="ss-section"
              aria-labelledby="ss-shots-heading"
              data-testid="project-screenshots-section"
            >
              <div className="ss-container">
                <div className="ss-section-head">
                  <span className="ss-kicker">11 // REAL PRODUCT EVIDENCE</span>
                  <SectionHeadingTag id="ss-shots-heading" className="ss-section-title">
                    INSIDE SUNOSAHI
                  </SectionHeadingTag>
                  <p className="ss-section-lead">
                    Genuine SunoSahi application interface capture stored in{' '}
                    <code>public/projects/sunosahi/</code>. Click to inspect full-resolution detail
                    in the lightbox.
                  </p>
                </div>

                {screenshots.length > 0 ? (
                  <div className="ss-gallery-grid">
                    {screenshots.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        className={`ss-gallery-card ${
                          shot.span === 'wide' ? 'ss-gallery-card--wide' : ''
                        }`}
                        onClick={() => setActiveScreenshot(shot)}
                        aria-label={`Inspect SunoSahi screenshot: ${
                          shot.caption ?? `Capture ${idx + 1}`
                        }`}
                      >
                        <div className="ss-gallery-card__frame">
                          <img
                            src={shot.src}
                            alt={shot.alt ?? `SunoSahi application screenshot ${idx + 1}`}
                            decoding="async"
                            className="ss-gallery-card__img"
                            onError={() =>
                              setFailedSrcs((prev) => ({ ...prev, [shot.src]: true }))
                            }
                          />
                        </div>
                        {shot.caption && (
                          <span className="ss-gallery-card__caption">{shot.caption}</span>
                        )}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="ss-card">
                    <p>
                      Screenshots placed in <code>public/projects/sunosahi/</code> will appear
                      here automatically inside the lightbox gallery.
                    </p>
                  </div>
                )}

                {/* 15. THE FINAL MOMENT */}
                <footer id="ss-closing" className="ss-closing-scene">
                  <div className="ss-closing-scene__copy">
                    <span className="ss-kicker">12 // CONVERSATION MEMORY PRESERVED</span>
                    <h3 className="ss-closing-scene__statement">
                      &ldquo;Every conversation carries meaning. SunoSahi helps preserve it.&rdquo;
                    </h3>
                    <p className="ss-closing-scene__sub">
                      From spoken words to accessible, traceable understanding.
                    </p>
                    <div className="ss-closing-journey" aria-label="Summary communication journey">
                      <span>VOICE</span>
                      <span aria-hidden="true">→</span>
                      <span>MEANING</span>
                      <span aria-hidden="true">→</span>
                      <span>MEMORY</span>
                      <span aria-hidden="true">→</span>
                      <span>UNDERSTANDING</span>
                    </div>
                  </div>

                  <div className="ss-closing-scene__actions">
                    <button type="button" className="ss-btn ss-btn--ghost" onClick={onClose}>
                      ← Return to Project Library Shelf
                    </button>
                    <a
                      href={SUNOSAHI_REPO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ss-btn ss-btn--teal"
                    >
                      <span>GitHub Repository</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <a
                      href="/contact"
                      className="ss-btn ss-btn--ghost"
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
