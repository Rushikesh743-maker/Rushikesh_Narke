import { type MouseEvent, useCallback, useState } from 'react';
import '../../../styles/phantomX.css';
import { getProjectWorldSpec } from '../../../config/projectWorlds';
import type { BreadcrumbItem } from '../../../config/routes';
import {
  PHANTOM_X_ARCHITECTURE_STAGES,
  PHANTOM_X_COMMIT_URL,
  PHANTOM_X_ENGINEERING_DECISIONS,
  PHANTOM_X_REPO_URL,
  PHANTOM_X_STACK_GROUPS,
} from '../../../data/phantomXExperience';
import type { LibraryProject } from '../../../data/projectLibrary';
import {
  PROJECT_SCREENSHOTS,
  type ProjectScreenshot,
} from '../../../data/projectScreenshots';
import { ProjectExperienceShell } from '../../library/ProjectExperienceShell';
import { ScreenshotLightbox } from '../../library/ScreenshotLightbox';
import { Feature04DigitalTwinVisual } from './Feature04DigitalTwinVisual';
import { Feature05WorkflowVisual } from './Feature05WorkflowVisual';
import { Feature06RoleResourceVisual } from './Feature06RoleResourceVisual';

interface PhantomXExperienceProps {
  project: LibraryProject;
  onClose: () => void;
  onNavigate?: (targetPath: string) => void;
  isPrimaryHeading?: boolean;
}

const TOPOLOGY_NODES = [
  {
    id: 'twin',
    label: 'Behavioral Twin',
    code: 'F-04',
    x: 92,
    y: 78,
    summary: 'Empirical baseline compilation, schema inference & Markov transition learning.',
  },
  {
    id: 'workflows',
    label: 'Workflow Graph',
    code: 'F-05',
    x: 268,
    y: 72,
    summary: 'Hashed session reconstruction capturing branches, loops & dropout indices.',
  },
  {
    id: 'rbac',
    label: 'Role-Resource Map',
    code: 'F-06',
    x: 282,
    y: 222,
    summary: 'Declared-vs-observed alignment with bounded overlap & structural inference.',
  },
  {
    id: 'assessment',
    label: 'Controlled Probes',
    code: 'CORE',
    x: 84,
    y: 222,
    summary: 'Scoped Celery/Redis task dispatch under explicit HTTPX execution boundaries.',
  },
] as const;

/**
 * Full PHANTOM-X cybersecurity command experience emerging from Project Volume 01.
 */
export default function PhantomXExperience({
  project,
  onClose,
  onNavigate,
  isPrimaryHeading = false,
}: PhantomXExperienceProps) {
  const world = getProjectWorldSpec('phantom-x')!;
  const [selectedTopId, setSelectedTopId] = useState<string>('twin');
  const [problemView, setProblemView] = useState<'isolated' | 'connected'>('connected');
  const [selectedStageId, setSelectedStageId] = useState<string>(
    PHANTOM_X_ARCHITECTURE_STAGES[2].id,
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

  const activeTopNode =
    TOPOLOGY_NODES.find((n) => n.id === selectedTopId) ?? TOPOLOGY_NODES[0];
  const activeArchStage =
    PHANTOM_X_ARCHITECTURE_STAGES.find((s) => s.id === selectedStageId) ??
    PHANTOM_X_ARCHITECTURE_STAGES[0];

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
          <div className="px-experience">
            {/* A. CINEMATIC HERO */}
            <section id="px-overview" className="px-section px-hero" aria-labelledby="library-overlay-title">
              <div className="px-container px-hero__grid">
                <div className="px-hero__copy">
                  <div className="px-eyebrow">
                    <span className="px-eyebrow__dot" aria-hidden="true" />
                    <span>PROJECT 01 / APPLICATION SECURITY INTELLIGENCE</span>
                  </div>

                  <HeroTitleTag id="library-overlay-title" className="px-hero__title">
                    PHANTOM-X
                  </HeroTitleTag>

                  <p className="px-hero__subtitle">Agentic Application Security Platform</p>

                  <p className="px-hero__intro">
                    An application security platform designed to understand application
                    behavior, reconstruct user workflows, map access relationships, and support
                    controlled, evidence-driven security testing.
                  </p>

                  <div className="px-hero__role-pill">
                    <span className="px-hero__role-label">MY ROLE</span>
                    <span>Member 1 — Application Intelligence (Features 04, 05 &amp; 06)</span>
                  </div>

                  <div className="px-hero__badges" aria-label="Verified core technologies">
                    {[
                      'React 18',
                      'TypeScript',
                      'Python',
                      'FastAPI',
                      'PostgreSQL',
                      'React Flow',
                      'Celery / Redis',
                    ].map((badge) => (
                      <span key={badge} className="px-tech-badge">
                        {badge}
                      </span>
                    ))}
                  </div>

                  <div className="px-hero__actions">
                    <a
                      href={PHANTOM_X_REPO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-btn px-btn--primary"
                    >
                      <span>View GitHub Repository</span>
                      <span aria-hidden="true">↗</span>
                    </a>

                    <button
                      type="button"
                      className="px-btn px-btn--ghost"
                      onClick={() => {
                        scrollContainerRef.current
                          ?.querySelector('#px-problem')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                    >
                      <span>Inspect Architecture</span>
                      <span aria-hidden="true">↓</span>
                    </button>
                  </div>
                </div>

                {/* Interactive Application Intelligence Topology Centerpiece */}
                <div className="px-hero__visual">
                  <div className="px-topology-card">
                    <div className="px-topology-card__header">
                      <span>APP INTELLIGENCE TOPOLOGY</span>
                      <span className="px-tag px-tag--cyan">MEMBER 1 ARCHITECTURE</span>
                    </div>

                    <svg
                      viewBox="0 0 360 288"
                      className="px-topology-svg"
                      role="img"
                      aria-label="PHANTOM-X concentric application intelligence topology diagram"
                    >
                      {/* Concentric radar rings */}
                      <circle cx="180" cy="146" r="46" className="px-topo-ring" />
                      <circle cx="180" cy="146" r="88" className="px-topo-ring" />
                      <circle
                        cx="180"
                        cy="146"
                        r="126"
                        className="px-topo-ring px-topo-ring--dashed"
                      />

                      {/* Connecting signal paths */}
                      {TOPOLOGY_NODES.map((node) => (
                        <line
                          key={node.id}
                          x1="180"
                          y1="146"
                          x2={node.x}
                          y2={node.y}
                          className={`px-topo-link ${
                            selectedTopId === node.id ? 'is-active' : ''
                          }`}
                        />
                      ))}

                      {/* Central Application Core */}
                      <circle cx="180" cy="146" r="24" className="px-topo-core" />
                      <text x="180" y="143" textAnchor="middle" className="px-topo-core__title">
                        APP
                      </text>
                      <text x="180" y="156" textAnchor="middle" className="px-topo-core__sub">
                        MODEL
                      </text>

                      {/* Selectable Intelligence Nodes */}
                      {TOPOLOGY_NODES.map((node) => {
                        const active = selectedTopId === node.id;
                        return (
                          <g
                            key={node.id}
                            transform={`translate(${node.x}, ${node.y})`}
                            className={`px-topo-node ${active ? 'is-active' : ''}`}
                            role="button"
                            tabIndex={0}
                            aria-label={`Inspect ${node.label} topology node`}
                            onClick={() => setSelectedTopId(node.id)}
                            onMouseEnter={() => setSelectedTopId(node.id)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setSelectedTopId(node.id);
                              }
                            }}
                          >
                            <circle r="18" className="px-topo-node__ring" />
                            <text y="3" textAnchor="middle" className="px-topo-node__code">
                              {node.code}
                            </text>
                            <text y="34" textAnchor="middle" className="px-topo-node__label">
                              {node.label}
                            </text>
                          </g>
                        );
                      })}
                    </svg>

                    <div className="px-topology-card__footer" role="status" aria-live="polite">
                      <span className="px-topology-card__code">
                        {activeTopNode.code} · {activeTopNode.label}
                      </span>
                      <p className="px-topology-card__note">{activeTopNode.summary}</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* B. THE PROBLEM */}
            <section id="px-problem" className="px-section" aria-labelledby="px-problem-heading">
              <div className="px-container">
                <div className="px-section-header">
                  <span className="px-section-kicker">01 // PROBLEM STATEMENT</span>
                  <SectionHeadingTag id="px-problem-heading" className="px-section-title">
                    THE SECURITY GAP
                  </SectionHeadingTag>
                  <p className="px-section-lead">
                    Traditional vulnerability scanners can identify suspicious endpoints, but
                    often lack sufficient application context to understand how users navigate
                    applications, how roles relate to resources, and whether observed behavior
                    represents a genuine vulnerability.
                  </p>
                  <p className="px-section-sublead">
                    PHANTOM-X aims to provide deeper application intelligence through behavioral
                    analysis and evidence-backed security assessment.
                  </p>
                </div>

                <div className="px-gap-panel">
                  <div className="px-mode-switch" role="group" aria-label="Problem comparison toggle">
                    <button
                      type="button"
                      className={`px-mode-switch__btn px-mode-switch__btn--alert ${
                        problemView === 'isolated' ? 'is-active' : ''
                      }`}
                      onClick={() => setProblemView('isolated')}
                    >
                      Isolated Endpoint View
                    </button>
                    <button
                      type="button"
                      className={`px-mode-switch__btn ${
                        problemView === 'connected' ? 'is-active' : ''
                      }`}
                      onClick={() => setProblemView('connected')}
                    >
                      Connected Application Model
                    </button>
                  </div>

                  {problemView === 'isolated' ? (
                    <div className="px-gap-view px-gap-view--isolated">
                      <div className="px-gap-flat-list">
                        <div className="px-gap-flat-row">
                          <span className="px-mono-muted">GET /api/v1/users</span>
                          <span className="px-tag px-tag--red">No role context</span>
                        </div>
                        <div className="px-gap-flat-row">
                          <span className="px-mono-muted">POST /api/v1/orders</span>
                          <span className="px-tag px-tag--red">No journey state</span>
                        </div>
                        <div className="px-gap-flat-row">
                          <span className="px-mono-muted">GET /api/v1/invoices</span>
                          <span className="px-tag px-tag--red">Isolated baseline missing</span>
                        </div>
                      </div>
                      <p className="px-gap-caption">
                        Flat endpoint discovery sees individual routes in isolation — without
                        prior step sequences, payload schemas, or role-resource provenance.
                      </p>
                    </div>
                  ) : (
                    <div className="px-gap-view px-gap-view--connected">
                      <div className="px-gap-chain">
                        <div className="px-gap-node">
                          <span className="px-gap-node__kicker">IDENTITY &amp; ROLE</span>
                          <strong>SHA-256 Session -&gt; analyst</strong>
                        </div>
                        <span className="px-gap-arrow" aria-hidden="true">
                          →
                        </span>
                        <div className="px-gap-node">
                          <span className="px-gap-node__kicker">WORKFLOW STEP</span>
                          <strong>/auth -&gt; /orders -&gt; /invoices</strong>
                        </div>
                        <span className="px-gap-arrow" aria-hidden="true">
                          →
                        </span>
                        <div className="px-gap-node">
                          <span className="px-gap-node__kicker">PROVENANCE DELTA</span>
                          <strong>Declared vs Observed + Evidence</strong>
                        </div>
                      </div>
                      <p className="px-gap-caption">
                        Application intelligence connects traffic baselines, multi-step user
                        workflows, and role-resource provenance before assessment begins.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* C. THE SOLUTION / ARCHITECTURE FLOW */}
            <section
              id="px-architecture"
              className="px-section"
              aria-labelledby="px-architecture-heading"
            >
              <div className="px-container">
                <div className="px-section-header">
                  <span className="px-section-kicker">02 // SYSTEM ARCHITECTURE</span>
                  <SectionHeadingTag id="px-architecture-heading" className="px-section-title">
                    UNDERSTAND THE APPLICATION. INVESTIGATE THE RISK.
                  </SectionHeadingTag>
                  <p className="px-section-lead">
                    PHANTOM-X combines behavioral digital twins, workflow discovery, role-resource
                    relationship mapping, controlled security testing, and evidence verification
                    to provide a richer understanding of application security.
                  </p>
                </div>

                <div className="px-pipeline-grid" role="tablist" aria-label="Architecture pipeline">
                  {PHANTOM_X_ARCHITECTURE_STAGES.map((stage) => {
                    const active = stage.id === selectedStageId;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        className={`px-pipeline-node ${active ? 'is-active' : ''}`}
                        onClick={() => setSelectedStageId(stage.id)}
                      >
                        <span className="px-pipeline-node__step">STAGE {stage.step}</span>
                        <span className="px-pipeline-node__title">{stage.title}</span>
                        <span className="px-pipeline-node__sum">{stage.summary}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="px-pipeline-detail" role="tabpanel">
                  <span className="px-pipeline-detail__head">
                    STAGE {activeArchStage.step} // {activeArchStage.title.toUpperCase()}
                  </span>
                  <p className="px-pipeline-detail__body">{activeArchStage.detail}</p>
                </div>
              </div>
            </section>

            {/* D. MY ENGINEERING CONTRIBUTIONS (FEATURES 04, 05, 06) */}
            <section id="px-features" className="px-section" aria-labelledby="px-features-heading">
              <div className="px-container">
                <div className="px-section-header">
                  <span className="px-section-kicker">03 // MEMBER 1 CONTRIBUTIONS</span>
                  <SectionHeadingTag id="px-features-heading" className="px-section-title">
                    APPLICATION INTELLIGENCE — FEATURES 04, 05 &amp; 06
                  </SectionHeadingTag>
                  <p className="px-section-lead">
                    Designed and implemented three application-intelligence features spanning
                    backend services, database models, REST APIs, frontend integrations,
                    interactive graph visualizations, and sanitized evidence handling.
                  </p>
                  <div className="px-commit-row">
                    <a
                      href={PHANTOM_X_COMMIT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-commit-link"
                    >
                      Verified Implementation Commit (d1ced838) ↗
                    </a>
                  </div>
                </div>

                <div className="px-features-stack">
                  <Feature04DigitalTwinVisual />
                  <Feature05WorkflowVisual />
                  <Feature06RoleResourceVisual />
                </div>
              </div>
            </section>

            {/* E. TECHNICAL ARCHITECTURE */}
            <section
              id="px-tech-stack"
              className="px-section"
              aria-labelledby="px-stack-heading"
            >
              <div className="px-container">
                <div className="px-section-header">
                  <span className="px-section-kicker">04 // REPOSITORY-VERIFIED STACK</span>
                  <SectionHeadingTag id="px-stack-heading" className="px-section-title">
                    ENGINEERED ACROSS THE STACK
                  </SectionHeadingTag>
                  <p className="px-section-lead">
                    Every technology below is verified directly against the workspace dependency
                    manifests (package.json, requirements.txt, and docker-compose.yml).
                  </p>
                </div>

                <div className="px-stack-layers">
                  {PHANTOM_X_STACK_GROUPS.map((group) => (
                    <div key={group.id} className="px-stack-layer">
                      <div className="px-stack-layer__meta">
                        <span className="px-stack-layer__code">{group.layer}</span>
                        <p className="px-stack-layer__role">{group.role}</p>
                      </div>
                      <ul className="px-stack-layer__pills">
                        {group.items.map((tech) => (
                          <li key={tech} className="px-stack-pill">
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* F. REAL PROJECT SCREENSHOTS */}
            <section
              id="px-screenshots"
              className="px-section"
              aria-labelledby="px-screenshots-heading"
              data-testid="project-screenshots-section"
            >
              <div className="px-container">
                <div className="px-section-header">
                  <span className="px-section-kicker">05 // PRODUCT EVIDENCE</span>
                  <SectionHeadingTag id="px-screenshots-heading" className="px-section-title">
                    INSIDE THE SYSTEM
                  </SectionHeadingTag>
                  <p className="px-section-lead">
                    A closer look at the application intelligence and security operations
                    experience.
                  </p>
                </div>

                {screenshots.length > 0 ? (
                  <div className="px-gallery-grid">
                    {screenshots.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        className={`px-gallery-card ${
                          shot.span === 'wide' ? 'px-gallery-card--wide' : ''
                        }`}
                        onClick={() => setActiveScreenshot(shot)}
                        aria-label={`Inspect full screenshot: ${
                          shot.caption ?? `${project.title} capture ${idx + 1}`
                        }`}
                      >
                        <div className="px-gallery-card__chrome" aria-hidden="true">
                          <span className="px-gallery-card__dots">
                            <span />
                            <span />
                            <span />
                          </span>
                          <span className="px-gallery-card__bar-title">
                            PHANTOM-X // CAPTURE {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="px-gallery-card__expand">EXPAND ↗</span>
                        </div>
                        <div className="px-gallery-card__frame">
                          <img
                            src={shot.src}
                            alt={shot.alt ?? `${project.title} screenshot ${idx + 1}`}
                            loading="lazy"
                            decoding="async"
                            className="px-gallery-card__img"
                            onError={() =>
                              setFailedSrcs((prev) => ({ ...prev, [shot.src]: true }))
                            }
                          />
                        </div>
                        {shot.caption && (
                          <div className="px-gallery-card__caption">{shot.caption}</div>
                        )}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            </section>

            {/* G. ENGINEERING DECISIONS */}
            <section
              id="px-engineering"
              className="px-section px-section--last"
              aria-labelledby="px-engineering-heading"
            >
              <div className="px-container">
                <div className="px-section-header">
                  <span className="px-section-kicker">06 // ARCHITECTURAL DECISIONS</span>
                  <SectionHeadingTag id="px-engineering-heading" className="px-section-title">
                    ENGINEERING DECISIONS
                  </SectionHeadingTag>
                </div>

                <div className="px-decisions-grid">
                  {PHANTOM_X_ENGINEERING_DECISIONS.map((item) => (
                    <article key={item.id} className="px-decision-card">
                      <span className="px-decision-card__code">{item.code}</span>
                      <h3 className="px-decision-card__title">{item.title}</h3>
                      <p className="px-decision-card__detail">{item.detail}</p>
                    </article>
                  ))}
                </div>

                <footer className="px-world-footer">
                  <button
                    type="button"
                    className="px-btn px-btn--ghost"
                    onClick={onClose}
                  >
                    ← Return to Project Library Shelf
                  </button>

                  <div className="px-world-footer__links">
                    <a
                      href="/skills"
                      className="px-btn px-btn--ghost"
                      onClick={(event) => handleRouteClick(event, '/skills')}
                    >
                      Skills Blueprint
                    </a>
                    <a
                      href="/contact"
                      className="px-btn px-btn--primary"
                      onClick={(event) => handleRouteClick(event, '/contact')}
                    >
                      Connect on Desk →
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
