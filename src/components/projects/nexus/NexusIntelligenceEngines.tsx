import { useState } from 'react';
import {
  NEXUS_CONTRADICTIONS,
  NEXUS_GAPS,
  NEXUS_GEO_MARKERS,
  NEXUS_HYPOTHESES,
  NEXUS_TIMELINE_EVENTS,
} from '../../../data/nexusExperience';

interface NexusIntelligenceEnginesProps {
  HeadingTag: 'h2' | 'h3';
}

type IntelTab = 'contradictions' | 'hypotheses' | 'impact' | 'gaps';

/**
 * Sections 07 & 08:
 * - Analytical engines: Contradiction Analysis, Competing Hypotheses,
 *   Non-destructive Evidence Impact & Removal Simulation, Investigation Gaps
 * - Linked Horizontal Timeline + Schematic Geospatial Zone Map
 */
export function NexusIntelligenceEngines({ HeadingTag }: NexusIntelligenceEnginesProps) {
  const [activeTab, setActiveTab] = useState<IntelTab>('contradictions');
  const [simulateRemoveE12, setSimulateRemoveE12] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState<string>('ev-t2');

  const selectedEvent =
    NEXUS_TIMELINE_EVENTS.find((ev) => ev.id === selectedEventId) ?? NEXUS_TIMELINE_EVENTS[0];

  const activeMarker = NEXUS_GEO_MARKERS.find((m) => m.id === selectedEvent.locationId) ?? null;

  return (
    <>
      {/* SECTION 07: INVESTIGATION INTELLIGENCE — WHEN RECORDS CONFLICT */}
      <section id="nx-intel" className="nx-section" aria-labelledby="nx-intel-heading">
        <div className="nx-container">
          <div className="nx-section-head">
            <span className="nx-kicker">05 // INVESTIGATION INTELLIGENCE — CONFLICT &amp; SUPPORT</span>
            <HeadingTag id="nx-intel-heading" className="nx-section-title">
              WHEN RECORDS CONFLICT, HYPOTHESES COMPETE &amp; EVIDENCE CARRIES WEIGHT
            </HeadingTag>
            <p className="nx-section-lead">
              NEXUS runs deterministic analytical passes over confirmed relationships, timestamps,
              and structured evidence claims—keeping all leads anchored to inspectable source
              provenance.
            </p>
          </div>

          <div className="nx-disclaimer-strip">
            <span>
              <strong>ANALYTICAL DISCLOSURE:</strong> Hypothesis scores measure rule-based
              analytical support across confirmed evidence—not probabilities of guilt. Findings are
              investigative leads requiring human review.
            </span>
          </div>

          <div className="nx-tab-strip" role="tablist" aria-label="Investigation analysis modules">
            {(
              [
                ['contradictions', 'Contradiction Analysis'],
                ['hypotheses', 'Competing Hypotheses'],
                ['impact', 'Evidence Removal Simulation'],
                ['gaps', 'Investigation Gaps'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={activeTab === id}
                className={`nx-chip ${activeTab === id ? 'is-active' : ''}`}
                onClick={() => setActiveTab(id)}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Tab 1: Contradictions */}
          {activeTab === 'contradictions' && (
            <div className="nx-contradiction-grid" role="tabpanel">
              {NEXUS_CONTRADICTIONS.map((item) => (
                <article key={item.id} className="nx-card nx-contradiction-card">
                  <div className="nx-card__head">
                    <span className="nx-status-pill nx-status-pill--coral">
                      {item.kind.toUpperCase()} CONFLICT
                    </span>
                    <span className="nx-micro-meta">{item.sourceRefs}</span>
                  </div>
                  <h3 className="nx-card__title">{item.title}</h3>
                  <div className="nx-conflict-pair">
                    <div>
                      <span className="nx-micro-label nx-micro-label--cyan">RECORD A</span>
                      <p>{item.statementA}</p>
                    </div>
                    <div>
                      <span className="nx-micro-label nx-micro-label--coral">RECORD B</span>
                      <p>{item.statementB}</p>
                    </div>
                  </div>
                  <p className="nx-card__note">{item.statusNote}</p>
                </article>
              ))}
            </div>
          )}

          {/* Tab 2: Competing Hypotheses */}
          {activeTab === 'hypotheses' && (
            <div className="nx-hyp-list" role="tabpanel">
              {NEXUS_HYPOTHESES.map((h) => (
                <article key={h.id} className="nx-card nx-hyp-card">
                  <div className="nx-hyp-card__top">
                    <div>
                      <span className="nx-micro-label nx-micro-label--amber">
                        {h.code} // DOCUMENTED RULE EXPLANATION
                      </span>
                      <h3 className="nx-card__title">{h.title}</h3>
                    </div>
                    <span className="nx-spec-badge">
                      Analytical Support Score: {h.supportPoints}
                    </span>
                  </div>

                  <p className="nx-card__copy">{h.summary}</p>

                  <div className="nx-score-bars">
                    <div className="nx-score-bar">
                      <span>Evidence &amp; Graph Support (+{h.supportPoints})</span>
                      <div className="nx-bar-track">
                        <div
                          className="nx-bar-fill nx-bar-fill--cyan"
                          style={{ width: `${h.supportPoints}%` }}
                        />
                      </div>
                    </div>
                    <div className="nx-score-bar">
                      <span>Path Continuity (+{h.pathScore})</span>
                      <div className="nx-bar-track">
                        <div
                          className="nx-bar-fill nx-bar-fill--sage"
                          style={{ width: `${h.pathScore * 3}%` }}
                        />
                      </div>
                    </div>
                    <div className="nx-score-bar">
                      <span>Unresolved Conflict Deduction (−{h.conflictPenalty})</span>
                      <div className="nx-bar-track">
                        <div
                          className="nx-bar-fill nx-bar-fill--coral"
                          style={{ width: `${h.conflictPenalty * 3}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="nx-citation-row">
                    {h.citations.map((c) => (
                      <span key={c} className="nx-spec-badge">
                        {c}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Tab 3: Non-Destructive Evidence Impact & Removal Simulation */}
          {activeTab === 'impact' && (
            <div className="nx-impact-panel" role="tabpanel">
              <div className="nx-impact-panel__head">
                <div>
                  <span className="nx-micro-label nx-micro-label--amber">
                    NON-DESTRUCTIVE SIMULATION // DATABASE UNMODIFIED
                  </span>
                  <h3 className="nx-card__title">
                    Exhibit Impact: EV-12 // Seal Audit Inspection PDF
                  </h3>
                </div>

                <button
                  type="button"
                  className={`nx-btn ${simulateRemoveE12 ? 'nx-btn--amber' : 'nx-btn--cyan'}`}
                  aria-pressed={simulateRemoveE12}
                  onClick={() => setSimulateRemoveE12((prev) => !prev)}
                >
                  {simulateRemoveE12
                    ? 'Restore EV-12 in Simulation'
                    : 'Simulate Removal of EV-12'}
                </button>
              </div>

              <div className="nx-impact-grid">
                <div className="nx-card">
                  <span className="nx-micro-label">CONNECTED RELATIONSHIPS SUPPORTED</span>
                  <strong className="nx-impact-metric">
                    {simulateRemoveE12 ? '1 of 3 edges drops' : '3 confirmed edges active'}
                  </strong>
                  <p>
                    {simulateRemoveE12
                      ? 'Removing EV-12 in simulation breaks TRK-SYN-409 → K. Solanki direct audit path (hop count increases via Berth 04).'
                      : 'Directly substantiates SIGNED_ACCESS_AT, SUBJECT_OF_AUDIT, and COUNTERSIGNED_BY.'}
                  </p>
                </div>

                <div className="nx-card">
                  <span className="nx-micro-label">HYPOTHESIS SUPPORT DELTA</span>
                  <strong className="nx-impact-metric">
                    {simulateRemoveE12 ? 'HYP-A drops −24 pts' : 'HYP-A lead support +68'}
                  </strong>
                  <p>
                    {simulateRemoveE12
                      ? 'Competing ambiguity increases sharply; Timeline Contradiction #C-TIME clears pending physical seal corroboration.'
                      : 'Primary driver distinguishing HYP-A from clerical drift explanation HYP-B.'}
                  </p>
                </div>

                <div className="nx-card">
                  <span className="nx-micro-label">PERSISTENCE SAFETY</span>
                  <strong className="nx-impact-metric">Zero DB Mutation</strong>
                  <p>
                    Computed dynamically over an isolated copy of the confirmed NetworkX graph;
                    confirmed PostgreSQL/Supabase tables stay untouched.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Tab 4: Investigation Gaps */}
          {activeTab === 'gaps' && (
            <div className="nx-contradiction-grid" role="tabpanel">
              {NEXUS_GAPS.map((gap) => (
                <article key={gap.id} className="nx-card">
                  <span className="nx-status-pill nx-status-pill--amber">{gap.type}</span>
                  <p className="nx-card__copy">{gap.detail}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 08: TIMELINE & GEOSPATIAL INTELLIGENCE */}
      <section id="nx-timeline" className="nx-section" aria-labelledby="nx-timeline-heading">
        <div className="nx-container">
          <div className="nx-section-head">
            <span className="nx-kicker">06 // TIMELINE &amp; GEOSPATIAL INTELLIGENCE</span>
            <HeadingTag id="nx-timeline-heading" className="nx-section-title">
              CHRONOLOGY LINKED TO LOCATION SEQUENCE &amp; HONEST COORDINATE BOUNDS
            </HeadingTag>
            <p className="nx-section-lead">
              Select any confirmed event on the timeline to trace temporal proximity, gaps, and
              geospatial sector markers. When documents omit coordinates, NEXUS explicitly reports
              coordinates as unavailable rather than inventing pin placements.
            </p>
          </div>

          {/* Horizontal Timeline Selector */}
          <div className="nx-timeline-track" role="tablist" aria-label="Synthetic case timeline">
            {NEXUS_TIMELINE_EVENTS.map((ev) => {
              const active = ev.id === selectedEvent.id;
              return (
                <button
                  key={ev.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`nx-timeline-stop ${active ? 'is-active' : ''}`}
                  onClick={() => setSelectedEventId(ev.id)}
                >
                  <span className="nx-timeline-stop__time">{ev.timeLabel}</span>
                  <strong className="nx-timeline-stop__title">{ev.title}</strong>
                  <span className="nx-timeline-stop__loc">{ev.locationLabel}</span>
                  {ev.gapAfter && <span className="nx-gap-flag">{ev.gapAfter}</span>}
                </button>
              );
            })}
          </div>

          <div className="nx-timemap-grid">
            {/* Schematic Spatial Zone Map */}
            <div className="nx-geomap-card">
              <div className="nx-geomap-card__head">
                <span className="nx-micro-label nx-micro-label--cyan">
                  SCHEMATIC SYNTHETIC DOCKYARD SECTOR MAP
                </span>
                <span className="nx-spec-badge">CO-LOCATION &amp; SEQUENCE LINKED</span>
              </div>

              <svg
                viewBox="0 0 430 260"
                className="nx-geomap-svg"
                role="img"
                aria-label="Schematic geospatial zones linking Warehouse Berth 04, North Gate, and Yard Weighbridge"
              >
                <rect
                  x="18"
                  y="24"
                  width="394"
                  height="214"
                  rx="8"
                  fill="#0b1014"
                  stroke="rgba(160, 173, 181, 0.16)"
                />
                <path
                  d="M 115 78 L 205 204 L 315 122 Z"
                  fill="none"
                  stroke="rgba(101, 189, 208, 0.28)"
                  strokeDasharray="5 5"
                />

                {NEXUS_GEO_MARKERS.map((marker) => {
                  const isActive = marker.id === selectedEvent.locationId;
                  return (
                    <g
                      key={marker.id}
                      transform={`translate(${marker.x}, ${marker.y})`}
                      className={`nx-geo-marker ${isActive ? 'is-active' : ''}`}
                      onClick={() => setSelectedEventId(marker.linkedEventIds[0])}
                      tabIndex={0}
                      role="button"
                      aria-label={`Select zone ${marker.label}`}
                    >
                      {isActive && (
                        <circle
                          r="22"
                          fill="rgba(101, 189, 208, 0.14)"
                          stroke="#65BDD0"
                          strokeWidth="1.2"
                        />
                      )}
                      <circle
                        r="8"
                        fill={isActive ? '#D9A85F' : '#202C35'}
                        stroke="#65BDD0"
                        strokeWidth="2"
                      />
                      <text y="24" textAnchor="middle" className="nx-geo-label">
                        {marker.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Selected Event Detail */}
            <aside className="nx-card nx-time-inspector" aria-live="polite">
              <span className="nx-micro-label nx-micro-label--amber">
                TIMELINE STOP // {selectedEvent.timeLabel} · {selectedEvent.dateLabel}
              </span>
              <h3 className="nx-card__title">{selectedEvent.title}</h3>
              <p className="nx-card__copy">{selectedEvent.note}</p>

              <div className="nx-time-inspector__meta">
                <div>
                  <span className="nx-micro-label">EVIDENCE REFERENCE</span>
                  <strong>{selectedEvent.evidenceRef}</strong>
                </div>
                <div>
                  <span className="nx-micro-label">GEOSPATIAL RECORD</span>
                  <strong>
                    {activeMarker
                      ? `${activeMarker.label} (${activeMarker.sector})`
                      : 'Unavailable — No Coordinates in Source Document'}
                  </strong>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
