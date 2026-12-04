import { type MouseEvent, useCallback, useState } from 'react';
import '../../../styles/autoValue.css';
import { getProjectWorldSpec } from '../../../config/projectWorlds';
import type { BreadcrumbItem } from '../../../config/routes';
import {
  AUTOVALUE_LIVE_URL,
  AUTOVALUE_PIPELINE_STAGES,
  AUTOVALUE_PRICING_CHALLENGES,
  AUTOVALUE_REPO_URL,
  AUTOVALUE_STACK_GROUPS,
} from '../../../data/autoValueExperience';
import type { LibraryProject } from '../../../data/projectLibrary';
import {
  PROJECT_SCREENSHOTS,
  type ProjectScreenshot,
} from '../../../data/projectScreenshots';
import { ProjectExperienceShell } from '../../library/ProjectExperienceShell';
import { ScreenshotLightbox } from '../../library/ScreenshotLightbox';
import { AutoValueForecastLifecycle } from './AutoValueForecastLifecycle';
import { AutoValueValuationVisuals } from './AutoValueValuationVisuals';
import { HeroVehicleSilhouette } from './VehicleSilhouetteSvg';

interface AutoValueExperienceProps {
  project: LibraryProject;
  onClose: () => void;
  onNavigate?: (targetPath: string) => void;
  isPrimaryHeading?: boolean;
}

const HERO_CALLOUT_COPY: Record<string, { label: string; detail: string }> = {
  identity: {
    label: 'VEHICLE IDENTITY & TRIM',
    detail:
      'Normalizes brand, model, manufacturing cohort, and trim variant prior to encoding.',
  },
  mileage: {
    label: 'ODOMETER & USAGE PROFILE',
    detail:
      'Evaluates recorded kilometres relative to vehicle age within the target segment.',
  },
  powertrain: {
    label: 'ENGINE DISPLACEMENT & SPEC',
    detail:
      'Accounts for engine cc, fuel type, and transmission attributes during valuation.',
  },
  market: {
    label: 'LOCALIZED MARKET DISPERSION',
    detail:
      'Anchors predictions against observed comparable asking prices in matching regional markets.',
  },
};

/**
 * Full Project 02 — AutoValue Automotive Intelligence Studio emerging from
 * Volume 02 on the bookshelf.
 */
export default function AutoValueExperience({
  project,
  onClose,
  onNavigate,
  isPrimaryHeading = false,
}: AutoValueExperienceProps) {
  const world = getProjectWorldSpec('autovalue')!;
  const [heroCallout, setHeroCallout] = useState<string>('identity');
  const [problemIndex, setProblemIndex] = useState<number>(0);
  const [activeStageId, setActiveStageId] = useState<string>(
    AUTOVALUE_PIPELINE_STAGES[4].id,
  );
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

  const activeCalloutInfo = HERO_CALLOUT_COPY[heroCallout] ?? HERO_CALLOUT_COPY.identity;
  const activeChallenge = AUTOVALUE_PRICING_CHALLENGES[problemIndex];
  const activePipelineStage =
    AUTOVALUE_PIPELINE_STAGES.find((s) => s.id === activeStageId) ??
    AUTOVALUE_PIPELINE_STAGES[0];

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
          <div className="av-studio">
            {/* 01. CINEMATIC VALUATION STUDIO HERO */}
            <section
              id="av-studio"
              className="av-section av-hero"
              aria-labelledby="library-overlay-title"
            >
              <div className="av-container av-hero__layout">
                <div className="av-hero__header">
                  <div className="av-eyebrow">
                    <span className="av-eyebrow__dot" aria-hidden="true" />
                    <span>PROJECT 02 / AUTOMOTIVE MARKET INTELLIGENCE</span>
                  </div>

                  <HeroTitleTag id="library-overlay-title" className="av-hero__title">
                    AUTOVALUE
                  </HeroTitleTag>

                  <p className="av-hero__subtitle">
                    AI-POWERED USED-CAR VALUATION &amp; MARKET INTELLIGENCE
                  </p>

                  <p className="av-hero__lead">
                    Understand what a vehicle is worth through machine learning, comparable
                    market evidence, and explainable automotive intelligence.
                  </p>

                  <div className="av-hero__actions">
                    <a
                      href={AUTOVALUE_LIVE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="av-btn av-btn--amber"
                    >
                      <span>Open Live Application</span>
                      <span aria-hidden="true">↗</span>
                    </a>

                    <a
                      href={AUTOVALUE_REPO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="av-btn av-btn--ghost"
                    >
                      <span>GitHub Repository</span>
                      <span aria-hidden="true">↗</span>
                    </a>

                    <button
                      type="button"
                      className="av-btn av-btn--ghost"
                      onClick={() => {
                        scrollContainerRef.current
                          ?.querySelector('#av-engine')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                    >
                      <span>Explore Valuation Engine</span>
                      <span aria-hidden="true">↓</span>
                    </button>
                  </div>
                </div>

                {/* Vehicle Turntable Visual Centerpiece */}
                <div className="av-hero__turntable">
                  <div className="av-turntable-head">
                    <span>STUDIO INSPECTION BAY</span>
                    <span className="av-tag av-tag--cyan">INTERACTIVE TELEMETRY CALLOUTS</span>
                  </div>

                  <HeroVehicleSilhouette
                    activeCallout={heroCallout}
                    onSelectCallout={setHeroCallout}
                  />

                  <div className="av-turntable-readout" role="status" aria-live="polite">
                    <div>
                      <span className="av-micro-label av-micro-label--amber">
                        {activeCalloutInfo.label}
                      </span>
                      <p>{activeCalloutInfo.detail}</p>
                    </div>
                    <span className="av-turntable-readout__meta">
                      XGBoost + 80% Conformal Bounds + TreeSHAP
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* 02. THE USED-CAR PRICING PROBLEM */}
            <section
              id="av-problem"
              className="av-section"
              aria-labelledby="av-problem-heading"
            >
              <div className="av-container">
                <div className="av-section-head">
                  <span className="av-kicker">02 // THE USED-CAR PRICING CHALLENGE</span>
                  <SectionHeadingTag id="av-problem-heading" className="av-section-title">
                    Every used car has a story. Its asking price doesn&apos;t tell the whole one.
                  </SectionHeadingTag>
                </div>

                <div className="av-problem-grid">
                  <div className="av-problem-list" role="tablist" aria-label="Pricing challenges">
                    {AUTOVALUE_PRICING_CHALLENGES.map((item, idx) => {
                      const active = idx === problemIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          className={`av-problem-row ${active ? 'is-active' : ''}`}
                          onClick={() => setProblemIndex(idx)}
                        >
                          <span className="av-problem-row__idx">
                            0{idx + 1}
                          </span>
                          <span className="av-problem-row__label">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="av-problem-lens" role="tabpanel">
                    <span className="av-micro-label av-micro-label--cyan">
                      MARKET IMPLICATION // 0{problemIndex + 1}
                    </span>
                    <h3 className="av-problem-lens__title">{activeChallenge.label}</h3>
                    <p className="av-problem-lens__copy">{activeChallenge.implication}</p>

                    <div className="av-problem-compare">
                      <div className="av-compare-cell">
                        <span className="av-micro-label">RAW LISTING VIEW</span>
                        <p>Single unverified asking price without age/mileage context or variance range.</p>
                      </div>
                      <div className="av-compare-cell av-compare-cell--studio">
                        <span className="av-micro-label av-micro-label--amber">
                          AUTOVALUE INTELLIGENCE
                        </span>
                        <p>
                          Standardized specs + comparable asking percentiles + uncertainty
                          intervals + SHAP factor breakdown.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 03. HOW THE INTELLIGENCE ENGINE WORKS */}
            <section
              id="av-engine"
              className="av-section"
              aria-labelledby="av-engine-heading"
            >
              <div className="av-container">
                <div className="av-section-head">
                  <span className="av-kicker">03 // DATA PIPELINE &amp; ML ARCHITECTURE</span>
                  <SectionHeadingTag id="av-engine-heading" className="av-section-title">
                    HOW AUTOVALUE WORKS
                  </SectionHeadingTag>
                  <p className="av-section-lead">
                    Seven structured stages transform raw marketplace listings into explainable,
                    comparable-backed automotive intelligence. Select any stage to inspect it.
                  </p>
                </div>

                <div className="av-pipeline" role="tablist" aria-label="AutoValue 7-stage pipeline">
                  {AUTOVALUE_PIPELINE_STAGES.map((stage) => {
                    const active = stage.id === activeStageId;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        className={`av-pipe-step ${active ? 'is-active' : ''}`}
                        onClick={() => setActiveStageId(stage.id)}
                      >
                        <span className="av-pipe-step__num">{stage.step}</span>
                        <span className="av-pipe-step__title">{stage.title}</span>
                        <span className="av-pipe-step__note">{stage.shortNote}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="av-pipe-detail" role="tabpanel">
                  <div className="av-pipe-detail__bar">
                    <span>STAGE {activePipelineStage.step} // {activePipelineStage.title}</span>
                    <span className="av-tag av-tag--cyan">DOCUMENTED PIPELINE</span>
                  </div>
                  <p className="av-pipe-detail__copy">{activePipelineStage.explanation}</p>
                </div>
              </div>
            </section>

            {/* 04, 05, 06: VALUATION, COMPARABLES & EXPLAINABLE AI */}
            <AutoValueValuationVisuals HeadingTag={SectionHeadingTag} />

            {/* 07, 08, 09: MARKET FORECASTING, LIFECYCLE & GARAGE */}
            <AutoValueForecastLifecycle HeadingTag={SectionHeadingTag} />

            {/* 10. TECHNOLOGY STACK */}
            <section id="av-stack" className="av-section" aria-labelledby="av-stack-heading">
              <div className="av-container">
                <div className="av-section-head">
                  <span className="av-kicker">10 // REPOSITORY-VERIFIED STACK</span>
                  <SectionHeadingTag id="av-stack-heading" className="av-section-title">
                    AUTOMOTIVE ENGINEERING STACK
                  </SectionHeadingTag>
                  <p className="av-section-lead">
                    Every library and infrastructure component below is verified directly against
                    AutoValue&apos;s repository dependency manifests (requirements.txt,
                    frontend/package.json, and docker-compose.yml).
                  </p>
                </div>

                <div className="av-stack-grid">
                  {AUTOVALUE_STACK_GROUPS.map((group) => (
                    <article key={group.id} className="av-stack-card">
                      <span className="av-stack-card__layer">{group.layer}</span>
                      <p className="av-stack-card__focus">{group.focus}</p>
                      <ul className="av-stack-pills">
                        {group.items.map((tech) => (
                          <li key={tech} className="av-stack-pill">
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* 11. INSIDE AUTOVALUE — SCREENSHOTS */}
            <section
              id="av-screenshots"
              className="av-section av-section--last"
              aria-labelledby="av-shots-heading"
              data-testid="project-screenshots-section"
            >
              <div className="av-container">
                <div className="av-section-head">
                  <span className="av-kicker">11 // VISUAL DOCUMENTATION</span>
                  <SectionHeadingTag id="av-shots-heading" className="av-section-title">
                    INSIDE AUTOVALUE
                  </SectionHeadingTag>
                  <p className="av-section-lead">
                    Genuine interface captures stored inside public/projects/autovalue/.
                  </p>
                </div>

                {screenshots.length > 0 ? (
                  <div className="av-gallery-grid">
                    {screenshots.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        className={`av-gallery-card ${
                          shot.span === 'wide' ? 'av-gallery-card--wide' : ''
                        }`}
                        onClick={() => setActiveScreenshot(shot)}
                        aria-label={`Inspect AutoValue screenshot: ${
                          shot.caption ?? `Capture ${idx + 1}`
                        }`}
                      >
                        <div className="av-gallery-card__frame">
                          <img
                            src={shot.src}
                            alt={shot.alt ?? `AutoValue interface screenshot ${idx + 1}`}
                            loading="lazy"
                            decoding="async"
                            className="av-gallery-card__img"
                            onError={() =>
                              setFailedSrcs((prev) => ({ ...prev, [shot.src]: true }))
                            }
                          />
                        </div>
                        {shot.caption && (
                          <span className="av-gallery-card__caption">{shot.caption}</span>
                        )}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="av-screenshots-empty">
                    <span className="av-micro-label av-micro-label--amber">
                      LIVE APP AVAILABLE // SCREENSHOTS NOT YET ATTACHED
                    </span>
                    <p>
                      No AutoValue interface screenshots have been placed in{' '}
                      <code>public/projects/autovalue/</code> yet. You can inspect the running
                      application live below or attach screenshots to render them here inside
                      the editorial lightbox gallery.
                    </p>
                    <a
                      href={AUTOVALUE_LIVE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="av-btn av-btn--amber"
                    >
                      <span>Explore Live App at autovalue.antideploy.app</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                )}

                {/* 12. CLOSING SCENE & GENUINE LINKS */}
                <footer className="av-closing-bar">
                  <button type="button" className="av-btn av-btn--ghost" onClick={onClose}>
                    ← Return to Project Library Shelf
                  </button>

                  <div className="av-closing-bar__links">
                    <a
                      href={AUTOVALUE_REPO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="av-btn av-btn--ghost"
                    >
                      <span>GitHub Repository</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <a
                      href={AUTOVALUE_LIVE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="av-btn av-btn--amber"
                    >
                      <span>Open Live Application</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <a
                      href="/contact"
                      className="av-btn av-btn--ghost"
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
