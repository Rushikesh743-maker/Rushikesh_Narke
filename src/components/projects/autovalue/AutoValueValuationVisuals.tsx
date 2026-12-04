import { useState } from 'react';
import {
  AUTOVALUE_COMPARABLE_METRICS,
  AUTOVALUE_METHODOLOGICAL_NOTE,
  AUTOVALUE_SHAP_DRIVERS,
} from '../../../data/autoValueExperience';

interface AutoValueValuationVisualsProps {
  HeadingTag: 'h2' | 'h3';
}

/**
 * Sections 04, 05, 06:
 * - Conformal 80% Prediction Interval Valuation Studio
 * - Comparable Market Evidence & Distribution Percentiles
 * - SHAP Explainable AI Contribution Concept
 * Uses qualitative/illustrative scales strictly without inventing currency figures or live listings.
 */
export function AutoValueValuationVisuals({
  HeadingTag,
}: AutoValueValuationVisualsProps) {
  const [segmentDensity, setSegmentDensity] = useState<'dense' | 'sparse'>('dense');
  const [activeCompMetric, setActiveCompMetric] = useState<string>(
    AUTOVALUE_COMPARABLE_METRICS[0].id,
  );
  const [activeDriverId, setActiveDriverId] = useState<string>(
    AUTOVALUE_SHAP_DRIVERS[0].id,
  );

  const isSparse = segmentDensity === 'sparse';
  const activeDriver =
    AUTOVALUE_SHAP_DRIVERS.find((d) => d.id === activeDriverId) ??
    AUTOVALUE_SHAP_DRIVERS[0];
  const activeComp =
    AUTOVALUE_COMPARABLE_METRICS.find((c) => c.id === activeCompMetric) ??
    AUTOVALUE_COMPARABLE_METRICS[0];

  return (
    <>
      {/* 04. THE VALUATION EXPERIENCE */}
      <section id="av-valuation" className="av-section" aria-labelledby="av-val-heading">
        <div className="av-container">
          <div className="av-section-head av-section-head--split">
            <div>
              <span className="av-kicker">04 // CONFORMAL VALUATION MODEL</span>
              <HeadingTag id="av-val-heading" className="av-section-title">
                THE VALUATION EXPERIENCE
              </HeadingTag>
              <p className="av-section-lead">
                Instead of outputting a single opaque figure, AutoValue frames its XGBoost
                point estimate inside an empirically calibrated 80% conformal prediction
                interval alongside vehicle specs and asking-price benchmarks.
              </p>
            </div>

            <div className="av-toggle-group" role="group" aria-label="Comparable coverage density">
              <button
                type="button"
                className={`av-toggle-btn ${!isSparse ? 'is-active' : ''}`}
                onClick={() => setSegmentDensity('dense')}
              >
                Dense Comparable Segment
              </button>
              <button
                type="button"
                className={`av-toggle-btn av-toggle-btn--amber ${
                  isSparse ? 'is-active' : ''
                }`}
                onClick={() => setSegmentDensity('sparse')}
              >
                Rare / Sparse Segment
              </button>
            </div>
          </div>

          <div className="av-valuation-stage">
            <div className="av-valuation-stage__top">
              <span className="av-tag av-tag--cyan">
                ILLUSTRATIVE INTERFACE CONCEPT // QUALITATIVE SCALE
              </span>
              <span className={isSparse ? 'av-tag av-tag--amber' : 'av-tag av-tag--steel'}>
                {isSparse
                  ? 'WIDER INTERVAL: SPARSE OBSERVATIONS'
                  : 'TIGHTER INTERVAL: HIGH SEGMENT EVIDENCE'}
              </span>
            </div>

            {/* Conformal Interval Visualizer */}
            <div className="av-interval-panel">
              <div className="av-interval-labels">
                <div>
                  <span className="av-micro-label">LOWER PREDICTION BOUND</span>
                  <strong className="av-interval-anchor">Conformal Quantile Lower</strong>
                </div>
                <div className="av-interval-center">
                  <span className="av-micro-label av-micro-label--amber">
                    ESTIMATED MARKET VALUE
                  </span>
                  <strong className="av-interval-point">XGBoost Point Anchor</strong>
                </div>
                <div className="av-interval-right">
                  <span className="av-micro-label">UPPER PREDICTION BOUND</span>
                  <strong className="av-interval-anchor">Conformal Quantile Upper</strong>
                </div>
              </div>

              <div className="av-interval-track" aria-hidden="true">
                <div className="av-interval-track__rail" />
                <div
                  className={`av-interval-track__band ${
                    isSparse ? 'is-wide' : 'is-tight'
                  }`}
                >
                  <span className="av-interval-cap av-interval-cap--left" />
                  <span className="av-interval-marker" />
                  <span className="av-interval-cap av-interval-cap--right" />
                </div>
              </div>

              <div className="av-interval-foot">
                <span>80% Conformal Prediction Interval</span>
                <span>
                  Residual bounds adapt automatically to comparable sample density and segment
                  variance
                </span>
              </div>
            </div>

            <div className="av-valuation-pillars">
              <div className="av-spec-chip">
                <span className="av-micro-label">VEHICLE SPECIFICATIONS</span>
                <p>Brand, model, trim variant, fuel, transmission, year, engine cc &amp; odometer.</p>
              </div>
              <div className="av-spec-chip">
                <span className="av-micro-label">COMPARABLE LISTINGS</span>
                <p>Similarity-ranked listings anchored against verified source records.</p>
              </div>
              <div className="av-spec-chip">
                <span className="av-micro-label">MARKET ASKING DISTRIBUTION</span>
                <p>Percentile position showing where the estimate sits among market asks.</p>
              </div>
            </div>

            {/* Methodological Distinction */}
            <aside className="av-method-callout" aria-label="Methodological note">
              <span className="av-method-callout__badge">METHODOLOGICAL BOUNDARY</span>
              <p>{AUTOVALUE_METHODOLOGICAL_NOTE}</p>
            </aside>
          </div>
        </div>
      </section>

      {/* 05. COMPARABLE VEHICLES — MARKET EVIDENCE */}
      <section
        id="av-comparables"
        className="av-section"
        aria-labelledby="av-comp-heading"
      >
        <div className="av-container">
          <div className="av-section-head">
            <span className="av-kicker">05 // COMPARABLE MARKET EVIDENCE</span>
            <HeadingTag id="av-comp-heading" className="av-section-title">
              SIMILARITY MATCHING &amp; ASKING DISTRIBUTION
            </HeadingTag>
            <p className="av-section-lead">
              Every estimate is grounded in comparable processed listings so visitors can
              inspect similarity quality, source transparency, and market spread instead of
              relying purely on model weights.
            </p>
          </div>

          <div className="av-comp-layout">
            <div className="av-comp-chart-card">
              <div className="av-card-bar">
                <span>MARKET ASKING-PRICE DISPERSION PROFILE</span>
                <span className="av-tag av-tag--cyan">PERCENTILE &amp; SIMILARITY</span>
              </div>

              <svg
                viewBox="0 0 600 185"
                className="av-comp-svg"
                role="img"
                aria-label="Comparable vehicle market asking price quantile distribution from minimum through 25th, median, mean, 75th percentile, to maximum"
              >
                {/* Whisker axis */}
                <line
                  x1="60"
                  y1="88"
                  x2="540"
                  y2="88"
                  stroke="rgba(154,168,183,0.28)"
                  strokeWidth="1.5"
                />
                {/* Min / Max stems */}
                <line x1="90" y1="68" x2="90" y2="108" stroke="#9AA8B7" strokeWidth="2" />
                <line x1="510" y1="68" x2="510" y2="108" stroke="#9AA8B7" strokeWidth="2" />
                <line
                  x1="90"
                  y1="88"
                  x2="210"
                  y2="88"
                  stroke="#54C8E8"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />
                <line
                  x1="400"
                  y1="88"
                  x2="510"
                  y2="88"
                  stroke="#54C8E8"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />

                {/* IQR Box (25th - 75th percentile) */}
                <rect
                  x="210"
                  y="56"
                  width="190"
                  height="64"
                  rx="6"
                  fill="rgba(84, 200, 232, 0.14)"
                  stroke="#54C8E8"
                  strokeWidth="1.8"
                />

                {/* Median line */}
                <line x1="296" y1="54" x2="296" y2="122" stroke="#E5AD61" strokeWidth="2.8" />
                {/* Mean diamond */}
                <polygon points="326,80 334,88 326,96 318,88" fill="#F1F4F7" />

                <text x="90" y="138" textAnchor="middle" className="av-svg-stat-lbl">
                  MINIMUM
                </text>
                <text x="210" y="138" textAnchor="middle" className="av-svg-stat-lbl">
                  25TH PCT
                </text>
                <text x="296" y="42" textAnchor="middle" className="av-svg-stat-lbl av-svg-stat-lbl--amber">
                  MEDIAN
                </text>
                <text x="336" y="152" textAnchor="middle" className="av-svg-stat-lbl">
                  MEAN
                </text>
                <text x="400" y="138" textAnchor="middle" className="av-svg-stat-lbl">
                  75TH PCT
                </text>
                <text x="510" y="138" textAnchor="middle" className="av-svg-stat-lbl">
                  MAXIMUM
                </text>
              </svg>

              <div className="av-comp-inspector" role="status" aria-live="polite">
                <span className="av-micro-label av-micro-label--cyan">{activeComp.label}</span>
                <p>{activeComp.detail}</p>
              </div>
            </div>

            <div className="av-comp-selectors">
              {AUTOVALUE_COMPARABLE_METRICS.map((item, idx) => {
                const active = item.id === activeCompMetric;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`av-selector-card ${active ? 'is-active' : ''}`}
                    onClick={() => setActiveCompMetric(item.id)}
                  >
                    <span className="av-selector-card__num">0{idx + 1}</span>
                    <div>
                      <span className="av-selector-card__title">{item.label}</span>
                      <span className="av-selector-card__copy">{item.detail}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 06. EXPLAINABLE AI — SHAP FEATURE ATTRIBUTION */}
      <section
        id="av-explainability"
        className="av-section"
        aria-labelledby="av-shap-heading"
      >
        <div className="av-container">
          <div className="av-section-head">
            <span className="av-kicker">06 // EXPLAINABLE ARTIFICIAL INTELLIGENCE</span>
            <HeadingTag id="av-shap-heading" className="av-section-title">
              Not just a number. Understand what moves it.
            </HeadingTag>
            <p className="av-section-lead">
              TreeSHAP decomposes each prediction relative to the dataset baseline, revealing
              whether vehicle attributes apply upward market lift or depreciation drag.
            </p>
          </div>

          <div className="av-shap-grid">
            <div className="av-shap-bars-card">
              <div className="av-card-bar">
                <span>SHAP ATTRIBUTION STRUCTURE (ILLUSTRATIVE DIRECTION)</span>
                <span className="av-tag av-tag--amber">+ LIFT // − DEPRECIATION</span>
              </div>

              <div className="av-shap-rows" role="list">
                {AUTOVALUE_SHAP_DRIVERS.map((driver, idx) => {
                  const active = driver.id === activeDriverId;
                  const negPct = [38, 30, 12, 0, 18, 22][idx] ?? 20;
                  const posPct = [16, 18, 34, 32, 24, 20][idx] ?? 22;

                  return (
                    <button
                      key={driver.id}
                      type="button"
                      role="listitem"
                      className={`av-shap-row ${active ? 'is-active' : ''}`}
                      onMouseEnter={() => setActiveDriverId(driver.id)}
                      onClick={() => setActiveDriverId(driver.id)}
                    >
                      <span className="av-shap-row__label">{driver.label}</span>

                      <div className="av-shap-row__meter" aria-hidden="true">
                        <div className="av-shap-row__half av-shap-row__half--neg">
                          {negPct > 0 && (
                            <span
                              className="av-shap-bar av-shap-bar--neg"
                              style={{ width: `${negPct * 2}%` }}
                            />
                          )}
                        </div>
                        <span className="av-shap-row__zero" />
                        <div className="av-shap-row__half av-shap-row__half--pos">
                          {posPct > 0 && (
                            <span
                              className="av-shap-bar av-shap-bar--pos"
                              style={{ width: `${posPct * 2}%` }}
                            />
                          )}
                        </div>
                      </div>

                      <span className="av-shap-row__tag">
                        {driver.direction === 'positive'
                          ? 'SPEC LIFT'
                          : 'CONTEXT (+/-)'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="av-shap-detail-card" role="status" aria-live="polite">
              <span className="av-micro-label av-micro-label--cyan">
                SELECTED FEATURE DRIVER
              </span>
              <h3 className="av-shap-detail-card__title">{activeDriver.label}</h3>
              <p className="av-shap-detail-card__copy">{activeDriver.roleNote}</p>

              <div className="av-shap-legend">
                <div>
                  <span className="av-legend-swatch av-legend-swatch--pos" />
                  <span>Positive contribution raises estimate above base value</span>
                </div>
                <div>
                  <span className="av-legend-swatch av-legend-swatch--neg" />
                  <span>Negative contribution reflects depreciation / wear downward pull</span>
                </div>
              </div>

              <p className="av-shap-note">
                Conceptual direction diagram only: real SHAP contribution amounts depend on
                each vehicle&apos;s specific attributes and training cohort baseline.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
