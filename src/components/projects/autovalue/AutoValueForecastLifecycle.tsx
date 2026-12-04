import { useState } from 'react';
import {
  AUTOVALUE_FORECAST_HORIZONS,
  AUTOVALUE_GARAGE_CAPABILITIES,
  AUTOVALUE_LIFECYCLE_OUTCOMES,
} from '../../../data/autoValueExperience';
import { MiniVehicleSilhouette } from './VehicleSilhouetteSvg';

interface AutoValueForecastLifecycleProps {
  HeadingTag: 'h2' | 'h3';
}

/**
 * Sections 07, 08, 09:
 * - Multi-Horizon Market Forecasting (30D/90D/180D/365D + INSUFFICIENT_EVIDENCE safeguard)
 * - Six-Pillar Vehicle Lifecycle Decision Engine
 * - Garage & Ownership Portfolio Intelligence
 */
export function AutoValueForecastLifecycle({
  HeadingTag,
}: AutoValueForecastLifecycleProps) {
  const [horizonId, setHorizonId] = useState<'30d' | '90d' | '180d' | '365d'>('180d');
  const [insufficientEvidence, setInsufficientEvidence] = useState(false);
  const [activeOutcomeCode, setActiveOutcomeCode] = useState<string>('KEEP');
  const [activeGarageId, setActiveGarageId] = useState<string>(
    AUTOVALUE_GARAGE_CAPABILITIES[0].id,
  );

  const horizon =
    AUTOVALUE_FORECAST_HORIZONS.find((h) => h.id === horizonId) ??
    AUTOVALUE_FORECAST_HORIZONS[2];
  const activeOutcome =
    AUTOVALUE_LIFECYCLE_OUTCOMES.find((o) => o.code === activeOutcomeCode) ??
    AUTOVALUE_LIFECYCLE_OUTCOMES[0];
  const activeGarage =
    AUTOVALUE_GARAGE_CAPABILITIES.find((g) => g.id === activeGarageId) ??
    AUTOVALUE_GARAGE_CAPABILITIES[0];

  const spreadScale =
    horizonId === '30d'
      ? 0.45
      : horizonId === '90d'
        ? 0.65
        : horizonId === '180d'
          ? 0.85
          : 1.0;

  const optEndY = Math.round(92 - 28 * spreadScale);
  const baseEndY = Math.round(96 + 18 * spreadScale);
  const consEndY = Math.round(108 + 46 * spreadScale);

  return (
    <>
      {/* 07. MARKET INTELLIGENCE — FORECASTING */}
      <section
        id="av-forecast"
        className="av-section"
        aria-labelledby="av-forecast-heading"
      >
        <div className="av-container">
          <div className="av-section-head av-section-head--split">
            <div>
              <span className="av-kicker">07 // TEMPORAL MARKET INTELLIGENCE</span>
              <HeadingTag id="av-forecast-heading" className="av-section-title">
                Understand where the market could be heading.
              </HeadingTag>
              <p className="av-section-lead">
                Evaluates historical segment movements across multi-horizon projections
                paired with volatility classification, scenario corridors, buy/sell timing
                guidance, and strict refusal on sparse data.
              </p>
            </div>

            <div className="av-toggle-group" role="group" aria-label="Forecast horizon & evidence controls">
              {AUTOVALUE_FORECAST_HORIZONS.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  className={`av-toggle-btn ${
                    !insufficientEvidence && horizonId === h.id ? 'is-active' : ''
                  }`}
                  onClick={() => {
                    setInsufficientEvidence(false);
                    setHorizonId(h.id);
                  }}
                >
                  {h.shortLabel}
                </button>
              ))}
              <button
                type="button"
                className={`av-toggle-btn av-toggle-btn--amber ${
                  insufficientEvidence ? 'is-active' : ''
                }`}
                onClick={() => setInsufficientEvidence((prev) => !prev)}
              >
                INSUFFICIENT_EVIDENCE
              </button>
            </div>
          </div>

          <div className="av-forecast-card">
            <div className="av-card-bar">
              <span>
                {insufficientEvidence
                  ? 'GUARDRAIL RESPONSE // TEMPORAL COVERAGE REFUSAL'
                  : `SCENARIO CORRIDORS // ${horizon.label.toUpperCase()}`}
              </span>
              <span
                className={`av-tag ${
                  insufficientEvidence ? 'av-tag--amber' : 'av-tag--cyan'
                }`}
              >
                {insufficientEvidence
                  ? 'STATUS: INSUFFICIENT_EVIDENCE'
                  : 'CONSERVATIVE · BASE · OPTIMISTIC'}
              </span>
            </div>

            {insufficientEvidence ? (
              <div className="av-refusal-box" role="status" aria-live="polite">
                <span className="av-micro-label av-micro-label--amber">
                  EXPLICIT EVIDENCE GUARDRAIL
                </span>
                <h3>Forecast Deferred: INSUFFICIENT_EVIDENCE</h3>
                <p>
                  When historical market listings or time-series coverage for a vehicle cohort
                  are insufficient to anchor variance safely, AutoValue refuses to hallucinate a
                  directional price forecast and returns an explicit `INSUFFICIENT_EVIDENCE`
                  status instead.
                </p>
              </div>
            ) : (
              <>
                <svg
                  viewBox="0 0 680 210"
                  className="av-forecast-svg"
                  role="img"
                  aria-label="Conceptual market forecast chart displaying historical observations transitioning into optimistic, base, and conservative uncertainty corridors"
                >
                  {/* Grid reference lines */}
                  <line
                    x1="48"
                    y1="45"
                    x2="640"
                    y2="45"
                    stroke="rgba(154,168,183,0.12)"
                    strokeWidth="1"
                  />
                  <line
                    x1="48"
                    y1="105"
                    x2="640"
                    y2="105"
                    stroke="rgba(154,168,183,0.12)"
                    strokeWidth="1"
                  />
                  <line
                    x1="48"
                    y1="165"
                    x2="640"
                    y2="165"
                    stroke="rgba(154,168,183,0.12)"
                    strokeWidth="1"
                  />

                  {/* Split boundary between historical observations and future corridor */}
                  <line
                    x1="280"
                    y1="26"
                    x2="280"
                    y2="178"
                    stroke="rgba(229,173,97,0.42)"
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                  />
                  <text x="280" y="18" textAnchor="middle" className="av-svg-stat-lbl av-svg-stat-lbl--amber">
                    PRESENT ANCHOR
                  </text>

                  {/* Shaded Forecast Uncertainty Corridor */}
                  <path
                    d={`M 280 98 Q 450 ${Math.round((98 + optEndY) / 2) - 6}, 630 ${optEndY} L 630 ${consEndY} Q 450 ${Math.round((98 + consEndY) / 2) + 8}, 280 98 Z`}
                    fill="rgba(84, 200, 232, 0.1)"
                  />

                  {/* Historical Observed Trajectory */}
                  <path
                    d="M 52 72 Q 112 80, 165 86 T 280 98"
                    fill="none"
                    stroke="#F1F4F7"
                    strokeWidth="2.4"
                  />

                  {/* Optimistic Corridor Boundary */}
                  <path
                    d={`M 280 98 Q 450 ${Math.round((98 + optEndY) / 2) - 6}, 630 ${optEndY}`}
                    fill="none"
                    stroke="#54C8E8"
                    strokeWidth="1.8"
                    strokeDasharray="5 4"
                  />

                  {/* Base Scenario Trajectory */}
                  <path
                    d={`M 280 98 Q 450 ${Math.round((98 + baseEndY) / 2)}, 630 ${baseEndY}`}
                    fill="none"
                    stroke="#54C8E8"
                    strokeWidth="2.6"
                  />

                  {/* Conservative Corridor Boundary */}
                  <path
                    d={`M 280 98 Q 450 ${Math.round((98 + consEndY) / 2) + 8}, 630 ${consEndY}`}
                    fill="none"
                    stroke="#E5AD61"
                    strokeWidth="1.8"
                    strokeDasharray="5 4"
                  />

                  <text x="150" y="196" textAnchor="middle" className="av-svg-stat-lbl">
                    HISTORICAL MARKET MOVEMENTS
                  </text>
                  <text x="460" y="196" textAnchor="middle" className="av-svg-stat-lbl">
                    {horizon.shortLabel} UNCERTAINTY CORRIDOR (CONCEPTUAL)
                  </text>
                </svg>

                <div className="av-forecast-meta">
                  <div>
                    <span className="av-micro-label">SELECTED HORIZON</span>
                    <strong>{horizon.label}</strong>
                    <p>{horizon.focus}</p>
                  </div>
                  <div>
                    <span className="av-micro-label">VOLATILITY &amp; TIMING</span>
                    <strong>Volatility Class + Buy / Sell Timing Score</strong>
                    <p>
                      Classifies observed price dispersion and separates conservative, base, and
                      optimistic outlooks cleanly without claiming guaranteed resale returns.
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* 08 & 09. VEHICLE LIFECYCLE & GARAGE PORTFOLIO INTELLIGENCE */}
      <section
        id="av-lifecycle"
        className="av-section"
        aria-labelledby="av-life-heading"
      >
        <div className="av-container">
          <div className="av-section-head">
            <span className="av-kicker">08 &amp; 09 // OWNERSHIP &amp; PORTFOLIO INTELLIGENCE</span>
            <HeadingTag id="av-life-heading" className="av-section-title">
              LIFECYCLE DECISIONS &amp; GARAGE PORTFOLIOS
            </HeadingTag>
            <p className="av-section-lead">
              Extends valuation beyond single transactions into vehicle lifecycle decision
              engines and multi-vehicle garage economics.
            </p>
          </div>

          {/* 6 Supported Decision Outcomes */}
          <div className="av-lifecycle-panel">
            <div className="av-lifecycle-panel__top">
              <span className="av-micro-label av-micro-label--cyan">
                SIX SUPPORTED LIFECYCLE DECISION OUTCOMES
              </span>
              <span className="av-tag av-tag--steel">SELECT OUTCOME TO INSPECT</span>
            </div>

            <div className="av-outcome-pills" role="tablist" aria-label="Lifecycle outcomes">
              {AUTOVALUE_LIFECYCLE_OUTCOMES.map((outcome) => {
                const active = outcome.code === activeOutcomeCode;
                return (
                  <button
                    key={outcome.code}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`av-outcome-pill av-outcome-pill--${outcome.tone} ${
                      active ? 'is-active' : ''
                    }`}
                    onClick={() => setActiveOutcomeCode(outcome.code)}
                  >
                    {outcome.code}
                  </button>
                );
              })}
            </div>

            <div className="av-outcome-detail" role="tabpanel">
              <div className="av-outcome-detail__code">{activeOutcome.code}</div>
              <p className="av-outcome-detail__summary">{activeOutcome.summary}</p>
              <span className="av-outcome-detail__triggers">
                Factors evaluated: {activeOutcome.triggers}
              </span>
            </div>
          </div>

          {/* Multi-Vehicle Garage & Portfolio Bay */}
          <div className="av-garage-bay">
            <div className="av-garage-visual">
              <div className="av-card-bar">
                <span>PORTFOLIO GARAGE BAY (MULTI-VEHICLE CONCEPT)</span>
                <span className="av-tag av-tag--amber">6-COMPONENT GARAGE SCORE</span>
              </div>

              <div className="av-garage-slots">
                <div className="av-garage-slot">
                  <span className="av-micro-label">UNIT 01 // DAILY COMMUTER</span>
                  <MiniVehicleSilhouette kind="hatch" />
                  <span className="av-garage-slot__meta">Priority · Cost/km vs Retention</span>
                </div>
                <div className="av-garage-slot">
                  <span className="av-micro-label">UNIT 02 // PRIMARY SEDAN</span>
                  <MiniVehicleSilhouette kind="sedan" />
                  <span className="av-garage-slot__meta">Baseline · 5Y TCO Trajectory</span>
                </div>
                <div className="av-garage-slot">
                  <span className="av-micro-label">UNIT 03 // UTILITY / SUV</span>
                  <MiniVehicleSilhouette kind="suv" />
                  <span className="av-garage-slot__meta">Overlap · Redundancy &amp; Swap</span>
                </div>
              </div>

              <div className="av-garage-focus" role="status" aria-live="polite">
                <span className="av-micro-label av-micro-label--cyan">
                  {activeGarage.title}
                </span>
                <p>{activeGarage.detail}</p>
              </div>
            </div>

            <div className="av-garage-modules">
              {AUTOVALUE_GARAGE_CAPABILITIES.map((cap, idx) => {
                const active = cap.id === activeGarageId;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    className={`av-garage-btn ${active ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveGarageId(cap.id)}
                    onClick={() => setActiveGarageId(cap.id)}
                  >
                    <span className="av-garage-btn__idx">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="av-garage-btn__title">{cap.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
