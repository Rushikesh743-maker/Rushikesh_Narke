import { useEffect, useState } from 'react';
import {
  MEDISPHERE_ASSISTANT_ACTIONS,
  MEDISPHERE_JOURNEY_STEPS,
  MEDISPHERE_STACK_TIERS,
} from '../../../data/mediSphereExperience';

function ProtoSvgIcon({
  kind,
  size = 15,
}: {
  kind: 'alert' | 'arrow' | 'layers' | 'pause' | 'play' | 'shield' | 'sparkles';
  size?: number;
}) {
  const p = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  };
  switch (kind) {
    case 'pause':
      return (
        <svg {...p}>
          <rect x="6" y="4" width="4" height="16" />
          <rect x="14" y="4" width="4" height="16" />
        </svg>
      );
    case 'play':
      return (
        <svg {...p}>
          <polygon points="5 3 19 12 5 21 5 3" />
        </svg>
      );
    case 'arrow':
      return (
        <svg {...p}>
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...p}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      );
    case 'sparkles':
      return (
        <svg {...p}>
          <path d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4z" />
        </svg>
      );
    case 'alert':
      return (
        <svg {...p}>
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      );
    case 'layers':
      return (
        <svg {...p}>
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      );
  }
}

export function MediSphereJourneyAndProto() {
  const [activeJourneyIdx, setActiveJourneyIdx] = useState(0);
  const [isAutoStepping, setIsAutoStepping] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [selectedActionId, setSelectedActionId] = useState<string>(
    MEDISPHERE_ASSISTANT_ACTIONS[0].id,
  );

  useEffect(() => {
    if (!isAutoStepping) return;
    const interval = window.setInterval(() => {
      setActiveJourneyIdx((prev) => (prev + 1) % MEDISPHERE_JOURNEY_STEPS.length);
    }, 4000);
    return () => window.clearInterval(interval);
  }, [isAutoStepping]);

  const activeJourney = MEDISPHERE_JOURNEY_STEPS[activeJourneyIdx];
  const selectedAction =
    MEDISPHERE_ASSISTANT_ACTIONS.find((a) => a.id === selectedActionId) ??
    MEDISPHERE_ASSISTANT_ACTIONS[0];

  return (
    <>
      {/* 04 // SIGNATURE MOMENT: THE CONNECTED PATIENT JOURNEY */}
      <section id="ms-journey" className="ms-section ms-section--surface">
        <div className="ms-container">
          <div className="ms-section-header ms-section-header--split">
            <div>
              <span className="ms-eyebrow">04 // SIGNATURE MOMENT</span>
              <h2 className="ms-section-title">The 7-Step Connected Patient Journey</h2>
              <p className="ms-section-desc">
                One patient encounter travels cleanly across Patient, Reception, Doctor, and
                Laboratory without re-entering core context. Select any step or toggle playback to
                inspect the shared state fragment.
              </p>
            </div>

            <button
              type="button"
              className="ms-icon-toggle"
              onClick={() => setIsAutoStepping((prev) => !prev)}
              aria-label={isAutoStepping ? 'Pause journey sequence' : 'Play journey sequence'}
            >
              {isAutoStepping ? (
                <>
                  <ProtoSvgIcon kind="pause" size={14} />
                  <span>Pause Sequence</span>
                </>
              ) : (
                <>
                  <ProtoSvgIcon kind="play" size={14} />
                  <span>Auto-Step Journey</span>
                </>
              )}
            </button>
          </div>

          <div className="ms-journey-shell">
            <div className="ms-journey-steps" role="tablist" aria-label="7-step patient journey">
              {MEDISPHERE_JOURNEY_STEPS.map((item, idx) => {
                const isActive = idx === activeJourneyIdx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setIsAutoStepping(false);
                      setActiveJourneyIdx(idx);
                    }}
                    className={`ms-journey-step-btn ${isActive ? 'is-active' : ''}`}
                  >
                    <span className="ms-journey-step-num">{item.step}</span>
                    <span className="ms-journey-step-meta">
                      <span className="ms-journey-step-role">{item.role}</span>
                      <span className="ms-journey-step-title">{item.title}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="ms-journey-stage" role="tabpanel" aria-live="polite">
              <div className="ms-journey-stage__head">
                <span className="ms-step-chip">STEP {activeJourney.step} OF 07</span>
                <span className="ms-badge ms-badge--teal">{activeJourney.statusTag}</span>
              </div>

              <h3 className="ms-journey-stage__title">{activeJourney.title}</h3>
              <p className="ms-journey-stage__role">
                Active Role Surface: <strong>{activeJourney.role}</strong>
              </p>
              <p className="ms-journey-stage__desc">{activeJourney.explanation}</p>

              <div className="ms-fragment-card">
                <div className="ms-fragment-card__bar">
                  <span>{activeJourney.interfaceFragment.label}</span>
                  <span>SHARED DEMO STORE</span>
                </div>
                <p className="ms-fragment-card__primary">
                  {activeJourney.interfaceFragment.primary}
                </p>
                <p className="ms-fragment-card__meta">{activeJourney.interfaceFragment.meta}</p>
              </div>

              <div className="ms-journey-nav">
                <button
                  type="button"
                  className="ms-btn ms-btn--secondary ms-btn--sm"
                  onClick={() => {
                    setIsAutoStepping(false);
                    setActiveJourneyIdx(
                      (prev) =>
                        (prev - 1 + MEDISPHERE_JOURNEY_STEPS.length) %
                        MEDISPHERE_JOURNEY_STEPS.length,
                    );
                  }}
                >
                  Previous Step
                </button>
                <button
                  type="button"
                  className="ms-btn ms-btn--primary ms-btn--sm"
                  onClick={() => {
                    setIsAutoStepping(false);
                    setActiveJourneyIdx((prev) => (prev + 1) % MEDISPHERE_JOURNEY_STEPS.length);
                  }}
                >
                  Next Handoff
                  <ProtoSvgIcon kind="arrow" size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 // CLINICAL CONSULTATION ASSISTANT PROTOTYPE */}
      <section id="ms-assistant" className="ms-section">
        <div className="ms-container">
          <div className="ms-section-header">
            <span className="ms-eyebrow">05 // CONSULTATION ASSISTANT PROTOTYPE</span>
            <h2 className="ms-section-title">Clinician Workflow Assistance UI (Mock Responses)</h2>
            <p className="ms-section-desc">
              MediSphere explores structured assistive shortcuts inside the clinician editor. Select
              any action below to inspect the exact predefined UI output.
            </p>
          </div>

          <div className="ms-honest-banner" role="note">
            <span style={{ color: '#D9AC6B', flexShrink: 0, display: 'inline-flex', marginTop: 2 }}>
              <ProtoSvgIcon kind="shield" size={20} />
            </span>
            <div>
              <strong>Predefined Prototype Responses — Not Live Medical Advice or AI Inference:</strong>{' '}
              Every action below displays canned client-side template text to demonstrate future
              workflow ergonomics. It does not invoke a live LLM, medical knowledge graph, or
              validated drug-interaction engine.
            </div>
          </div>

          <div className="ms-assistant-grid">
            <div className="ms-assistant-actions" role="tablist" aria-label="Assistant prototype actions">
              {MEDISPHERE_ASSISTANT_ACTIONS.map((action) => {
                const isSelected = action.id === selectedAction.id;
                return (
                  <button
                    key={action.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedActionId(action.id)}
                    className={`ms-assistant-btn ${isSelected ? 'is-active' : ''}`}
                  >
                    <ProtoSvgIcon kind="sparkles" size={16} />
                    <span>{action.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="ms-assistant-output" role="tabpanel">
              <div className="ms-card__head">
                <span className="ms-role-kicker">DEMO TEMPLATE OUTPUT // NON-CLINICAL</span>
                <span className="ms-badge ms-badge--amber">Predefined Mock Copy</span>
              </div>
              <h3 className="ms-assistant-output__title">{selectedAction.demoOutputTitle}</h3>
              <p className="ms-assistant-output__body">{selectedAction.demoOutputBody}</p>
              <div className="ms-assistant-output__footer">
                <span style={{ color: '#D9AC6B', display: 'inline-flex' }}>
                  <ProtoSvgIcon kind="alert" size={16} />
                </span>
                <span>Human review required before entering any record field.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06 // VERIFIED ARCHITECTURE & SCOPE BOUNDARIES */}
      <section id="ms-arch" className="ms-section ms-section--surface">
        <div className="ms-container">
          <div className="ms-section-header">
            <span className="ms-eyebrow">06 // VERIFIED ENGINEERING ARCHITECTURE</span>
            <h2 className="ms-section-title">Client Stack &amp; Integration Boundaries</h2>
            <p className="ms-section-desc">
              Built with a modern typed React frontend, seeded client-side state, and Axios service
              boundaries structured for future Spring Boot integration.
            </p>
          </div>

          <div className="ms-arch-grid">
            {MEDISPHERE_STACK_TIERS.map((tier) => (
              <article key={tier.id} className="ms-card">
                <div className="ms-card__head">
                  <span className="ms-role-kicker" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <ProtoSvgIcon kind="layers" size={14} />
                    {tier.layer}
                  </span>
                </div>
                <p className="ms-arch-note">{tier.note}</p>
                <ul className="ms-chip-list">
                  {tier.items.map((item) => (
                    <li key={item} className="ms-chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="ms-boundary-box">
            <h3 className="ms-boundary-box__title">Explicit Prototype Scope &amp; Boundaries</h3>
            <div className="ms-boundary-cols">
              <div>
                <h4>Implemented Today</h4>
                <ul>
                  <li>Four connected role dashboards (Patient, Reception, Doctor, Laboratory)</li>
                  <li>Guided clinic appointment &amp; lab status transitions in browser state</li>
                  <li>Hardcoded role demo login stored in browser localStorage</li>
                  <li>Typed Axios client stubs pointing to placeholder API routes</li>
                </ul>
              </div>
              <div>
                <h4>Deliberately Not Claimed</h4>
                <ul>
                  <li>No connected Spring Boot backend or live relational SQL database yet</li>
                  <li>No production authentication, HIPAA/regulatory compliance, or encryption</li>
                  <li>No live LLM clinical inference or real-time laboratory hardware link</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
