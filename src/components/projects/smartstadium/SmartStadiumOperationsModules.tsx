import { useState } from 'react';
import {
  computeStadiumRoute,
  STADIUM_ALERTS,
  STADIUM_ARCH_FLOW,
  STADIUM_FOOD_STALLS,
  STADIUM_TECH_STACK,
  STADIUM_ZONES,
} from '../../../data/smartStadiumExperience';

interface SmartStadiumOperationsModulesProps {
  HeadingTag: 'h2' | 'h3';
}

const ORDER_STAGES = ['Idle', 'Order Placed (Local Sim)', 'Preparing Queue', 'Ready for Pickup'] as const;

/**
 * Sections 10, 11, 12 & 13:
 * - Live Alert Intelligence (INFO / WARNING / DANGER + Firestore vs Simulation)
 * - Food & Queue Intelligence (Burger Barn, Pizza Palace, Taco Stand + local simulated orders)
 * - Voice Assistant (Web Speech API) & Personalization (Fastest Entry / Avoid Crowds / Quick Food)
 * - Verified Frontend + Firebase Architecture
 */
export function SmartStadiumOperationsModules({
  HeadingTag,
}: SmartStadiumOperationsModulesProps) {
  const [alertFilter, setAlertFilter] = useState<'ALL' | 'INFO' | 'WARNING' | 'DANGER'>('ALL');
  const [stallStages, setStallStages] = useState<Record<string, number>>({
    'burger-barn': 0,
    'pizza-palace': 0,
    'taco-stand': 1,
  });
  const [preference, setPreference] = useState<'fastest-entry' | 'avoid-crowds' | 'quick-food'>(
    'avoid-crowds',
  );
  const [voiceActive, setVoiceActive] = useState<boolean>(true);

  const visibleAlerts =
    alertFilter === 'ALL'
      ? STADIUM_ALERTS
      : STADIUM_ALERTS.filter((a) => a.severity === alertFilter);

  const voiceRoute = computeStadiumRoute('section-a', 'food-south', 'least-crowded');
  const zoneById = new Map(STADIUM_ZONES.map((z) => [z.id, z]));

  const recommendationSummary =
    preference === 'fastest-entry'
      ? {
          gate: 'Gate 4 (West) · 25% load (~2 min)',
          food: 'Taco Stand · ~5 min wait',
          rationale: 'Prioritizes lowest gate entry wait using real-time simulated gate readings.',
        }
      : preference === 'quick-food'
      ? {
          gate: 'Gate 4 (West) or Gate 1 (North)',
          food: 'Taco Stand (Food Court South · ~5 min)',
          rationale: 'Steers visitors away from Pizza Palace (~15 min high queue) to shortest food line.',
        }
      : {
          gate: 'Gate 4 (West) · 25% safe',
          food: 'Taco Stand (~5 min wait)',
          rationale: 'Avoids Section D (76%), Food Court East (74%), and critical Gate 3 (86%).',
        };

  return (
    <>
      {/* SECTION 10: LIVE ALERT INTELLIGENCE */}
      <section id="st-alerts" className="st-section" aria-labelledby="st-alerts-heading">
        <div className="st-container">
          <div className="st-section-head">
            <span className="st-kicker">07 // LIVE ALERT INTELLIGENCE (CLOUD FIRESTORE)</span>
            <HeadingTag id="st-alerts-heading" className="st-section-title">
              THRESHOLD-TRIGGERED CONGESTION &amp; QUEUE ALERTS
            </HeadingTag>
            <p className="st-section-lead">
              Displays the three implemented severity levels (<strong>INFO</strong>,{' '}
              <strong>WARNING</strong>, and <strong>DANGER</strong>) streamed with Cloud
              Firestore alongside local simulated threshold rules. Sample alerts below represent
              simulated operational scenarios—not real incidents.
            </p>
          </div>

          <div className="st-chip-wrap st-alerts-filter">
            {(['ALL', 'DANGER', 'WARNING', 'INFO'] as const).map((sev) => (
              <button
                key={sev}
                type="button"
                className={`st-chip ${alertFilter === sev ? 'is-active' : ''}`}
                onClick={() => setAlertFilter(sev)}
              >
                Severity: {sev}
              </button>
            ))}
          </div>

          <div className="st-alert-feed">
            {visibleAlerts.map((alert) => (
              <article
                key={alert.id}
                className={`st-alert-row st-alert-row--${alert.severity.toLowerCase()}`}
              >
                <div className="st-alert-row__badges">
                  <span
                    className={`st-status-pill st-status-pill--${
                      alert.severity === 'DANGER'
                        ? 'critical'
                        : alert.severity === 'WARNING'
                        ? 'high'
                        : 'low'
                    }`}
                  >
                    {alert.severity}
                  </span>
                  <span className="st-spec-badge">{alert.source}</span>
                  <span className="st-micro-meta">{alert.timestamp}</span>
                </div>
                <strong className="st-alert-row__zone">{alert.zone}</strong>
                <p className="st-alert-row__msg">{alert.message}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11: FOOD & QUEUE INTELLIGENCE */}
      <section id="st-food" className="st-section" aria-labelledby="st-food-heading">
        <div className="st-container">
          <div className="st-section-head">
            <span className="st-kicker">08 // CONCESSIONS — FOOD &amp; QUEUE INTELLIGENCE</span>
            <HeadingTag id="st-food-heading" className="st-section-title">
              MATCHDAY CONCESSIONS WITH SIMULATED WAIT TIMES &amp; LOCAL ORDERING
            </HeadingTag>
            <p className="st-section-lead">
              Tracks queue load across <strong>Burger Barn</strong>, <strong>Pizza Palace</strong>,
              and <strong>Taco Stand</strong>. Order placement and status progression below run as
              a transparent local browser simulation (no payment gateway or kitchen POS integration).
            </p>
          </div>

          <div className="st-food-grid">
            {STADIUM_FOOD_STALLS.map((stall) => {
              const stageIdx = stallStages[stall.id] ?? 0;
              const stageLabel = ORDER_STAGES[stageIdx];
              return (
                <article key={stall.id} className="st-card st-food-card">
                  <div className="st-card__head">
                    <div>
                      <span className="st-micro-label">{stall.zoneLabel.toUpperCase()}</span>
                      <h3 className="st-card__title">{stall.name}</h3>
                    </div>
                    <span className={`st-status-pill st-status-pill--${stall.crowdStatus}`}>
                      {stall.crowdStatus.toUpperCase()} · ~{stall.waitMinutes} MIN
                    </span>
                  </div>

                  <ul className="st-menu-list">
                    {stall.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="st-food-order-box">
                    <span className="st-micro-label st-micro-label--cyan">
                      LOCAL SIM STATUS: {stageLabel.toUpperCase()}
                    </span>
                    <button
                      type="button"
                      className="st-chip is-active"
                      onClick={() =>
                        setStallStages((prev) => ({
                          ...prev,
                          [stall.id]: ((prev[stall.id] ?? 0) + 1) % ORDER_STAGES.length,
                        }))
                      }
                    >
                      {stageIdx === 0 ? 'Place Simulated Order' : 'Advance Order Step'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 12: VOICE ASSISTANT & PERSONALIZATION */}
      <section id="st-voice" className="st-section" aria-labelledby="st-voice-heading">
        <div className="st-container">
          <div className="st-section-head">
            <span className="st-kicker">09 // VOICE COMMANDS &amp; VISITOR PREFERENCES</span>
            <HeadingTag id="st-voice-heading" className="st-section-title">
              BROWSER SPEECH NAVIGATION &amp; MODE-AWARE RECOMMENDATIONS
            </HeadingTag>
            <p className="st-section-lead">
              Supports browser Web Speech recognition for a scoped command grammar (e.g., routing
              to low-crowd gates or fastest food stalls) alongside three visitor preference presets.
            </p>
          </div>

          <div className="st-voice-grid">
            {/* Voice Assistant Card */}
            <div className="st-card">
              <div className="st-card__head">
                <span className="st-micro-label st-micro-label--cyan">
                  BROWSER SPEECH RECOGNITION (SCOPED GRAMMAR)
                </span>
                <button
                  type="button"
                  className={`st-chip ${voiceActive ? 'is-active' : ''}`}
                  onClick={() => setVoiceActive((prev) => !prev)}
                >
                  {voiceActive ? 'Speak: Command Matched' : 'Tap Speak Demo'}
                </button>
              </div>

              <div className="st-voice-bubble">
                <span className="st-micro-label">RECOGNIZED UTTERANCE EXAMPLE</span>
                <p>&ldquo;Take me from Section A to Taco Stand avoiding crowds.&rdquo;</p>
              </div>

              <div className="st-voice-route-preview">
                <span className="st-micro-label">COMPUTED DIJKSTRA SUGGESTION</span>
                <strong>
                  {voiceRoute.pathIds.map((id) => zoneById.get(id)?.name).join(' → ')}
                </strong>
                <small>Uses browser Web Speech API; not an autonomous LLM assistant.</small>
              </div>
            </div>

            {/* Personalization Modes */}
            <div className="st-card">
              <span className="st-micro-label st-micro-label--amber">
                MY PREFERENCES // LIVE VISITOR MODE
              </span>
              <h3 className="st-card__title">Personalize Matchday Guidance</h3>

              <div className="st-chip-wrap" role="tablist" aria-label="Visitor preference modes">
                {(
                  [
                    ['fastest-entry', 'Fastest Entry'],
                    ['avoid-crowds', 'Avoid Crowds'],
                    ['quick-food', 'Quick Food'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={preference === id}
                    className={`st-chip ${preference === id ? 'is-active' : ''}`}
                    onClick={() => setPreference(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="st-pref-readout" role="tabpanel">
                <div>
                  <span className="st-micro-label">RECOMMENDED GATE</span>
                  <strong>{recommendationSummary.gate}</strong>
                </div>
                <div>
                  <span className="st-micro-label">RECOMMENDED FOOD</span>
                  <strong>{recommendationSummary.food}</strong>
                </div>
                <p>{recommendationSummary.rationale}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13: VERIFIED TECHNOLOGY ARCHITECTURE */}
      <section id="st-stack" className="st-section" aria-labelledby="st-stack-heading">
        <div className="st-container">
          <div className="st-section-head">
            <span className="st-kicker">10 // REPOSITORY-ACCURATE SYSTEM ARCHITECTURE</span>
            <HeadingTag id="st-stack-heading" className="st-section-title">
              REACT, DIJKSTRA PATHFINDING &amp; CLOUD FIRESTORE STACK
            </HeadingTag>
            <p className="st-section-lead">
              Built natively on the browser client with React 18, TypeScript, Vite, Tailwind CSS,
              shadcn/ui, React Query, custom crowd simulation, an interactive SVG stadium routing
              map, and Firebase Cloud Firestore for realtime alert streaming.
            </p>
          </div>

          <div className="st-arch-strip" aria-label="SmartStadium AI architecture dataflow">
            {STADIUM_ARCH_FLOW.map((step, i) => (
              <div key={step} className="st-arch-step">
                <span>{step}</span>
                {i < STADIUM_ARCH_FLOW.length - 1 && <em aria-hidden="true">→</em>}
              </div>
            ))}
          </div>

          <div className="st-stack-grid">
            {STADIUM_TECH_STACK.map((group) => (
              <article key={group.id} className="st-card">
                <span className="st-micro-label st-micro-label--cyan">{group.layer}</span>
                <ul className="st-tech-pills">
                  {group.items.map((tech) => (
                    <li key={tech} className="st-spec-badge">
                      {tech}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
