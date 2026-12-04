import { useEffect, useState } from 'react';
import {
  MEDISPHERE_HERO_FLOWS,
  MEDISPHERE_LIVE_URL,
  MEDISPHERE_REPO_URL,
} from '../../../data/mediSphereExperience';

function MsSvgIcon({
  name,
  size = 15,
}: {
  name: 'activity' | 'arrow' | 'external' | 'git' | 'pause' | 'play';
  size?: number;
}) {
  const common = {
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
  switch (name) {
    case 'activity':
      return (
        <svg {...common}>
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
      );
    case 'arrow':
      return (
        <svg {...common}>
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      );
    case 'external':
      return (
        <svg {...common}>
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <polyline points="15 3 21 3 21 9" />
          <line x1="10" y1="14" x2="21" y2="3" />
        </svg>
      );
    case 'git':
      return (
        <svg {...common}>
          <line x1="6" y1="3" x2="6" y2="15" />
          <circle cx="18" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <path d="M18 9a9 9 0 0 1-9 9" />
        </svg>
      );
    case 'pause':
      return (
        <svg {...common}>
          <rect x="6" y="4" width="4" height="16" />
          <rect x="14" y="4" width="4" height="16" />
        </svg>
      );
    case 'play':
      return (
        <svg {...common}>
          <polygon points="5 3 19 12 5 21 5 3" />
        </svg>
      );
  }
}

interface MediSphereHeroAndGapProps {
  isPrimaryHeading?: boolean;
}

const GAP_STAGES = [
  {
    id: 'intake',
    step: '01',
    title: 'APPOINTMENT INTAKE',
    fragmented: 'Verbal slot requests and separate reception sheets create scheduling ambiguity.',
    connected: 'Patient portal requests land directly in Reception queue as REQUESTED.',
  },
  {
    id: 'triage',
    step: '02',
    title: 'QUEUE TO DOCTOR',
    fragmented: 'Clinicians switch between disconnected notes before calling the next patient.',
    connected: 'CONFIRMED visits populate QUEUE slots directly inside the Doctor overview.',
  },
  {
    id: 'lab',
    step: '03',
    title: 'DIAGNOSTIC HANDOFF',
    fragmented: 'Paper lab slips lose context between ordering physician and laboratory bench.',
    connected: 'In-app test orders sync cleanly from PENDING -> IN PROGRESS -> COMPLETED.',
  },
  {
    id: 'continuity',
    step: '04',
    title: 'SHARED FOLLOW-UP',
    fragmented: 'Patients track prescriptions, reports, and return dates across unrelated channels.',
    connected: 'One Patient record surfaces consultation notes and reports in a cohesive flow.',
  },
] as const;

const NODE_COORDS: Record<string, { x: number; y: number; label: string; sub: string }> = {
  Patient: { x: 165, y: 82, label: 'PATIENT', sub: 'Portal & Records' },
  Reception: { x: 595, y: 82, label: 'RECEPTION', sub: 'Queue & Billing' },
  Doctor: { x: 595, y: 268, label: 'DOCTOR', sub: 'Consultation & Orders' },
  Laboratory: { x: 165, y: 268, label: 'LABORATORY', sub: 'Diagnostics & Reports' },
};

const CENTER_NODE = { x: 380, y: 175 };

export function MediSphereHeroAndGap({ isPrimaryHeading = false }: MediSphereHeroAndGapProps) {
  const HeroTitleTag = isPrimaryHeading ? 'h1' : 'h2';
  const [activeFlowIdx, setActiveFlowIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [gapMode, setGapMode] = useState<'connected' | 'fragmented'>('connected');

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveFlowIdx((prev) => (prev + 1) % MEDISPHERE_HERO_FLOWS.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const activeStep = MEDISPHERE_HERO_FLOWS[activeFlowIdx];
  const fromPt = NODE_COORDS[activeStep.fromNode];
  const toPt = NODE_COORDS[activeStep.toNode];

  const getRoleIcon = (roleKey: string) => {
    const common = {
      width: 14,
      height: 14,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 2,
      strokeLinecap: 'round' as const,
      strokeLinejoin: 'round' as const,
      'aria-hidden': true as const,
    };
    switch (roleKey) {
      case 'Patient':
        return (
          <svg {...common}>
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c1.8-4 14.2-4 16 0" />
          </svg>
        );
      case 'Reception':
        return (
          <svg {...common}>
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="M8 12l2.5 2.5L16 9" />
          </svg>
        );
      case 'Doctor':
        return (
          <svg {...common}>
            <path d="M4 4v6a4 4 0 0 0 8 0V4" />
            <path d="M8 14v3a5 5 0 0 0 10 0v-4" />
            <circle cx="18" cy="11" r="2" />
          </svg>
        );
      default:
        return (
          <svg {...common}>
            <path d="M9 3h6" />
            <path d="M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />
          </svg>
        );
    }
  };

  return (
    <>
      <section id="ms-opening" className="ms-section ms-hero">
        <div className="ms-container ms-hero__grid">
          <div className="ms-hero__copy">
            <div className="ms-eyebrow-row">
              <span className="ms-eyebrow">VOLUME 07 // CLINICAL CARE COORDINATION</span>
              <span className="ms-status-pill">
                <MsSvgIcon name="activity" size={14} />
                ONE PATIENT. CONNECTED CARE.
              </span>
            </div>

            <HeroTitleTag id="library-overlay-title" className="ms-hero__title">
              MediSphere
            </HeroTitleTag>

            <p className="ms-hero__subtitle">Clinical Care Coordination</p>
            <p className="ms-hero__lead">
              Connecting patients, appointments, consultations and laboratory workflows in one
              coordinated experience.
            </p>

            <div className="ms-hero__actions">
              <a
                href={MEDISPHERE_LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ms-btn ms-btn--primary"
              >
                Open Live Application
                <MsSvgIcon name="external" size={16} />
              </a>
              <a
                href={MEDISPHERE_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ms-btn ms-btn--secondary"
              >
                <MsSvgIcon name="git" size={16} />
                View Repository
              </a>
            </div>

            <div className="ms-scope-strip" role="note" aria-label="Prototype scope">
              <span className="ms-scope-dot" aria-hidden="true" />
              <span>
                Frontend Clinical Workflow Prototype · Seeded demo records &amp; localStorage role
                navigation (not a certified live EHR or production medical system).
              </span>
            </div>
          </div>

          <div className="ms-hero__diagram-card">
            <div className="ms-diagram-head">
              <div>
                <span className="ms-diagram-kicker">COORDINATED CLINICAL CARE FLOW</span>
                <p className="ms-diagram-step-label">
                  STEP {activeStep.step} — {activeStep.label}
                </p>
              </div>
              <button
                type="button"
                className="ms-icon-toggle"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause care flow animation' : 'Play care flow animation'}
              >
                {isPlaying ? (
                  <>
                    <MsSvgIcon name="pause" size={14} />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <MsSvgIcon name="play" size={14} />
                    <span>Play</span>
                  </>
                )}
              </button>
            </div>

            <div className="ms-ecosystem-svg-wrap">
              <svg
                viewBox="0 0 760 350"
                className="ms-ecosystem-svg"
                role="img"
                aria-label="Diagram connecting One Patient anchor to Patient, Reception, Doctor, and Laboratory roles"
              >
                <defs>
                  <radialGradient id="msCenterGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="rgba(85, 183, 166, 0.28)" />
                    <stop offset="100%" stopColor="rgba(85, 183, 166, 0)" />
                  </radialGradient>
                </defs>

                <circle cx={CENTER_NODE.x} cy={CENTER_NODE.y} r="128" fill="url(#msCenterGlow)" />

                {/* Calm radial guide lines from central One Patient node */}
                {Object.entries(NODE_COORDS).map(([roleKey, coords]) => (
                  <line
                    key={`radial-${roleKey}`}
                    x1={CENTER_NODE.x}
                    y1={CENTER_NODE.y}
                    x2={coords.x}
                    y2={coords.y}
                    stroke="rgba(158, 173, 184, 0.22)"
                    strokeWidth="1.5"
                    strokeDasharray="4 6"
                  />
                ))}

                {/* Perimeter care ring connecting Patient -> Reception -> Doctor -> Laboratory -> Patient */}
                <path
                  d={`M ${NODE_COORDS.Patient.x} ${NODE_COORDS.Patient.y}
                      L ${NODE_COORDS.Reception.x} ${NODE_COORDS.Reception.y}
                      L ${NODE_COORDS.Doctor.x} ${NODE_COORDS.Doctor.y}
                      L ${NODE_COORDS.Laboratory.x} ${NODE_COORDS.Laboratory.y} Z`}
                  fill="none"
                  stroke="rgba(106, 158, 216, 0.25)"
                  strokeWidth="2"
                />

                {/* Active pulse line highlighting current handoff */}
                <line
                  x1={fromPt.x}
                  y1={fromPt.y}
                  x2={toPt.x}
                  y2={toPt.y}
                  stroke="#55B7A6"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className={isPlaying ? 'ms-flow-line-active' : undefined}
                />

                {/* Center Anchor: One Patient */}
                <g transform={`translate(${CENTER_NODE.x}, ${CENTER_NODE.y})`}>
                  <rect
                    x="-76"
                    y="-32"
                    width="152"
                    height="64"
                    rx="14"
                    fill="#172638"
                    stroke="#55B7A6"
                    strokeWidth="2"
                  />
                  <text
                    x="0"
                    y="-4"
                    textAnchor="middle"
                    fill="#F5F7F5"
                    fontSize="13"
                    fontWeight="700"
                    letterSpacing="0.06em"
                  >
                    ONE PATIENT
                  </text>
                  <text x="0" y="15" textAnchor="middle" fill="#A5D6C4" fontSize="11">
                    Shared Demo Record
                  </text>
                </g>

                {/* Four Clinical Roles */}
                {Object.entries(NODE_COORDS).map(([roleKey, coords]) => {
                  const isSource = activeStep.fromNode === roleKey;
                  const isTarget = activeStep.toNode === roleKey;
                  const stroke = isTarget
                    ? '#55B7A6'
                    : isSource
                      ? '#6A9ED8'
                      : 'rgba(158, 173, 184, 0.35)';
                  const fill = isTarget || isSource ? '#213448' : '#172638';

                  return (
                    <g key={roleKey} transform={`translate(${coords.x}, ${coords.y})`}>
                      <rect
                        x="-92"
                        y="-34"
                        width="184"
                        height="68"
                        rx="12"
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isTarget || isSource ? 2.2 : 1.3}
                      />
                      <text
                        x="0"
                        y="-5"
                        textAnchor="middle"
                        fill="#F5F7F5"
                        fontSize="13"
                        fontWeight="700"
                        letterSpacing="0.06em"
                      >
                        {coords.label}
                      </text>
                      <text x="0" y="14" textAnchor="middle" fill="#9EADB8" fontSize="11">
                        {coords.sub}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="ms-packet-readout" aria-live="polite">
              <div className="ms-packet-route">
                <span className="ms-role-badge">
                  {getRoleIcon(activeStep.fromNode)}
                  {activeStep.fromNode}
                </span>
                <span style={{ color: '#55B7A6', display: 'inline-flex' }}>
                  <MsSvgIcon name="arrow" size={14} />
                </span>
                <span className="ms-role-badge">
                  {getRoleIcon(activeStep.toNode)}
                  {activeStep.toNode}
                </span>
              </div>
              <p className="ms-packet-title">{activeStep.packetText}</p>
              <p className="ms-packet-detail">{activeStep.detail}</p>
            </div>

            <div className="ms-flow-pills" role="tablist" aria-label="Select ecosystem handoff step">
              {MEDISPHERE_HERO_FLOWS.map((flow, idx) => (
                <button
                  key={flow.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeFlowIdx}
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveFlowIdx(idx);
                  }}
                  className={`ms-flow-pill ${idx === activeFlowIdx ? 'is-active' : ''}`}
                >
                  <span>{flow.step}</span>
                  <span>{flow.fromNode}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="ms-problem" className="ms-section ms-section--surface">
        <div className="ms-container">
          <div className="ms-section-header ms-section-header--split">
            <div>
              <span className="ms-eyebrow">02 // THE CLINICAL COORDINATION GAP</span>
              <h2 className="ms-section-title">Why Clinic Workflows Lose Continuity</h2>
              <p className="ms-section-desc">
                Clinics often separate scheduling, consultation notes, and laboratory queues across
                disconnected tools. Toggle below to compare how fragmented handoffs look alongside
                MediSphere&apos;s unified interface model.
              </p>
            </div>

            <div className="ms-mode-switch" role="group" aria-label="Workflow comparison mode">
              <button
                type="button"
                className={`ms-mode-btn ${gapMode === 'fragmented' ? 'is-active' : ''}`}
                aria-pressed={gapMode === 'fragmented'}
                onClick={() => setGapMode('fragmented')}
              >
                Fragmented Workflows
              </button>
              <button
                type="button"
                className={`ms-mode-btn ${gapMode === 'connected' ? 'is-active' : ''}`}
                aria-pressed={gapMode === 'connected'}
                onClick={() => setGapMode('connected')}
              >
                MediSphere Connected Flow
              </button>
            </div>
          </div>

          <div className="ms-gap-grid">
            {GAP_STAGES.map((stage) => (
              <article
                key={stage.id}
                className={`ms-gap-card ${gapMode === 'connected' ? 'is-connected' : 'is-fragmented'}`}
              >
                <div className="ms-gap-card__top">
                  <span className="ms-step-chip">{stage.step}</span>
                  <span
                    className={`ms-mode-tag ${
                      gapMode === 'connected' ? 'ms-mode-tag--ok' : 'ms-mode-tag--warn'
                    }`}
                  >
                    {gapMode === 'connected' ? 'SYNCHRONIZED' : 'DISCONNECTED'}
                  </span>
                </div>
                <h3 className="ms-gap-card__title">{stage.title}</h3>
                <p className="ms-gap-card__body">
                  {gapMode === 'connected' ? stage.connected : stage.fragmented}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
