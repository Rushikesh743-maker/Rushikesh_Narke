import { useState } from 'react';
import {
  HEARTSIGHT_BODY_REGIONS,
  HEARTSIGHT_SAMPLE_TRACE,
} from '../../../data/heartSightExperience';

type MetricMode = 'combined' | 'bpm' | 'respiration' | 'confidence';
type SeverityLevel = 'Mild' | 'Moderate' | 'High';

export function HeartSightMetricsAndBodyMap() {
  const [metricMode, setMetricMode] = useState<MetricMode>('combined');
  const [bodyView, setBodyView] = useState<'front' | 'back'>('front');
  const [selectedRegionId, setSelectedRegionId] = useState<string>('chest');
  const [severity, setSeverity] = useState<SeverityLevel>('Mild');

  const visibleRegions = HEARTSIGHT_BODY_REGIONS.filter((r) => r.view === bodyView);
  const activeRegion =
    HEARTSIGHT_BODY_REGIONS.find((r) => r.id === selectedRegionId) ??
    visibleRegions[0] ??
    HEARTSIGHT_BODY_REGIONS[0];
  const activeSymptom = activeRegion.symptoms[0];
  const guidance = activeSymptom.guidanceBySeverity[severity];

  const handleSwitchView = (nextView: 'front' | 'back') => {
    setBodyView(nextView);
    const firstInView = HEARTSIGHT_BODY_REGIONS.find((r) => r.view === nextView);
    if (firstInView) setSelectedRegionId(firstInView.id);
  };

  return (
    <>
      {/* 04. VITAL METRICS & VISUALIZATION */}
      <section id="hs-metrics" className="hs-section">
        <div className="hs-container">
          <div className="hs-section-head hs-section-head--split">
            <div>
              <span className="hs-eyebrow">03 // VITAL METRICS &amp; SESSION CHARTS</span>
              <h2 className="hs-section-title">Combined Metric Visualization</h2>
              <p className="hs-section-desc">
                HeartSight uses Recharts to plot experimental BPM, respiration estimates, and
                signal confidence over a recording window—plus CSV session export. Values below
                illustrate chart structure only (not real patient telemetry).
              </p>
            </div>

            <div className="hs-tab-group" role="tablist" aria-label="Metric visualization mode">
              {(
                [
                  { id: 'combined', label: 'Combined View' },
                  { id: 'bpm', label: 'BPM Display' },
                  { id: 'respiration', label: 'Respiration' },
                  { id: 'confidence', label: 'Confidence' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={metricMode === tab.id}
                  className={`hs-tab-btn ${metricMode === tab.id ? 'is-active' : ''}`}
                  onClick={() => setMetricMode(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="hs-metrics-grid">
            <div className="hs-studio-card">
              <div className="hs-card-head">
                <span className="hs-kicker">ILLUSTRATIVE SESSION TRACE (60s DEMO WINDOW)</span>
                <span className="hs-pill hs-pill--amber">Illustrative Data Only</span>
              </div>

              <div className="hs-svg-box">
                <svg
                  viewBox="0 0 640 220"
                  className="hs-svg"
                  role="img"
                  aria-label="Illustrative Recharts-style chart showing sample BPM, respiration rate, and confidence values"
                >
                  {[45, 95, 145].map((y) => (
                    <line
                      key={y}
                      x1="44"
                      y1={y}
                      x2="612"
                      y2={y}
                      stroke="rgba(166,178,180,0.16)"
                      strokeDasharray="3 4"
                    />
                  ))}

                  {/* Confidence Line (#91BBA7) */}
                  {(metricMode === 'combined' || metricMode === 'confidence') && (
                    <polyline
                      fill="none"
                      stroke="#91BBA7"
                      strokeWidth="2.4"
                      points={HEARTSIGHT_SAMPLE_TRACE.map(
                        (pt, i) => `${64 + i * 104},${180 - pt.confidence * 1.45}`,
                      ).join(' ')}
                    />
                  )}

                  {/* BPM Line (#E98279) */}
                  {(metricMode === 'combined' || metricMode === 'bpm') && (
                    <polyline
                      fill="none"
                      stroke="#E98279"
                      strokeWidth="2.8"
                      points={HEARTSIGHT_SAMPLE_TRACE.map(
                        (pt, i) => `${64 + i * 104},${180 - pt.bpm * 1.45}`,
                      ).join(' ')}
                    />
                  )}

                  {/* Respiration Line (#E5B56D) */}
                  {(metricMode === 'combined' || metricMode === 'respiration') && (
                    <polyline
                      fill="none"
                      stroke="#E5B56D"
                      strokeWidth="2.4"
                      points={HEARTSIGHT_SAMPLE_TRACE.map(
                        (pt, i) => `${64 + i * 104},${175 - pt.respiration * 2.5}`,
                      ).join(' ')}
                    />
                  )}

                  {HEARTSIGHT_SAMPLE_TRACE.map((pt, i) => {
                    const x = 64 + i * 104;
                    return (
                      <g key={pt.sample}>
                        <circle cx={x} cy={180 - pt.bpm * 1.45} r="4" fill="#E98279" />
                        <text x={x} y="204" textAnchor="middle" fill="#A6B2B4" fontSize="11">
                          {pt.sample}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="hs-legend-row">
                <span className="hs-legend-item">
                  <i style={{ background: '#E98279' }} /> BPM (Avg ~72.7 Illustrative)
                </span>
                <span className="hs-legend-item">
                  <i style={{ background: '#E5B56D' }} /> Respiration (15–16 brpm Est.)
                </span>
                <span className="hs-legend-item">
                  <i style={{ background: '#91BBA7' }} /> Signal Confidence (76–88%)
                </span>
              </div>
            </div>

            <div className="hs-metric-kpis">
              <div className="hs-kpi-card">
                <span className="hs-kicker">HEART RATE READOUT</span>
                <strong className="hs-kpi-val" style={{ color: '#E98279' }}>
                  72 BPM
                </strong>
                <p>Estimated pulse frequency derived from forehead optical channel peaks.</p>
              </div>
              <div className="hs-kpi-card">
                <span className="hs-kicker">RESPIRATION ESTIMATE</span>
                <strong className="hs-kpi-val" style={{ color: '#E5B56D' }}>
                  15 brpm
                </strong>
                <p>Low-frequency envelope estimate tracked alongside cardiac waveform.</p>
              </div>
              <div className="hs-kpi-card">
                <span className="hs-kicker">SIGNAL CONFIDENCE</span>
                <strong className="hs-kpi-val" style={{ color: '#91BBA7' }}>
                  86%
                </strong>
                <p>Indicates facial stability &amp; lighting consistency during measurement.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05. INTERACTIVE BODY MAP */}
      <section id="hs-bodymap" className="hs-section hs-section--surface">
        <div className="hs-container">
          <div className="hs-section-head hs-section-head--split">
            <div>
              <span className="hs-eyebrow">04 // INTERACTIVE BODY MAP</span>
              <h2 className="hs-section-title">
                BODY REGION -&gt; SYMPTOM -&gt; SEVERITY -&gt; RULE-BASED GUIDANCE
              </h2>
              <p className="hs-section-desc">
                Select Front or Back anatomical view, click any highlight region, and step
                severity to inspect structured educational guidance. Powered by rule-based logic—not
                AI or clinical diagnosis.
              </p>
            </div>

            <div className="hs-tab-group" role="group" aria-label="Anatomical view side">
              <button
                type="button"
                aria-pressed={bodyView === 'front'}
                className={`hs-tab-btn ${bodyView === 'front' ? 'is-active' : ''}`}
                onClick={() => handleSwitchView('front')}
              >
                Front Body Map
              </button>
              <button
                type="button"
                aria-pressed={bodyView === 'back'}
                className={`hs-tab-btn ${bodyView === 'back' ? 'is-active' : ''}`}
                onClick={() => handleSwitchView('back')}
              >
                Back Body Map
              </button>
            </div>
          </div>

          <div className="hs-bodymap-grid">
            <div className="hs-studio-card hs-figure-panel">
              <div className="hs-card-head">
                <span className="hs-kicker">
                  {bodyView === 'front' ? 'ANTERIOR SILHOUETTE' : 'POSTERIOR SILHOUETTE'}
                </span>
                <span className="hs-pill hs-pill--mint">Click Region</span>
              </div>

              <div className="hs-figure-svg-wrap">
                <svg
                  viewBox="0 0 220 300"
                  className="hs-figure-svg"
                  role="img"
                  aria-label={`${bodyView} body map with selectable anatomical markers`}
                >
                  {/* Clean architectural human figure outline */}
                  <circle
                    cx="110"
                    cy="42"
                    r="22"
                    fill="#182329"
                    stroke="rgba(166,178,180,0.4)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M72 82 C72 70, 148 70, 148 82 L156 170 L138 174 L132 114 L132 184 L128 282 L106 282 L110 194 L114 282 L92 282 L88 184 L88 114 L82 174 L64 170 Z"
                    fill="#182329"
                    stroke="rgba(166,178,180,0.4)"
                    strokeWidth="1.5"
                  />

                  {visibleRegions.map((reg) => {
                    const isSelected = reg.id === activeRegion.id;
                    return (
                      <g
                        key={reg.id}
                        transform={`translate(${reg.coords.x}, ${reg.coords.y})`}
                        style={{ cursor: 'pointer' }}
                        onClick={() => setSelectedRegionId(reg.id)}
                      >
                        <circle
                          r={isSelected ? 14 : 10}
                          fill={
                            isSelected ? 'rgba(233, 130, 121, 0.28)' : 'rgba(145, 187, 167, 0.16)'
                          }
                          stroke={isSelected ? '#E98279' : '#91BBA7'}
                          strokeWidth="2"
                        />
                        <circle r="4" fill={isSelected ? '#E98279' : '#91BBA7'} />
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="hs-region-pills">
                {visibleRegions.map((reg) => (
                  <button
                    key={reg.id}
                    type="button"
                    className={`hs-step-btn ${reg.id === activeRegion.id ? 'is-active' : ''}`}
                    onClick={() => setSelectedRegionId(reg.id)}
                  >
                    {reg.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="hs-studio-card hs-guidance-panel">
              <div className="hs-card-head">
                <div>
                  <span className="hs-kicker">
                    REGION: {activeRegion.name.toUpperCase()}
                  </span>
                  <h3 className="hs-guidance-title">{activeSymptom.label}</h3>
                </div>
                <span className="hs-pill hs-pill--amber">Rule-Based Guidance (Non-AI)</span>
              </div>

              <div className="hs-severity-bar" role="radiogroup" aria-label="Symptom severity level">
                {(['Mild', 'Moderate', 'High'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    role="radio"
                    aria-checked={severity === lvl}
                    className={`hs-sev-btn hs-sev-btn--${lvl.toLowerCase()} ${
                      severity === lvl ? 'is-active' : ''
                    }`}
                    onClick={() => setSeverity(lvl)}
                  >
                    {lvl} Severity
                  </button>
                ))}
              </div>

              <div className="hs-guidance-cards">
                <div className="hs-guidance-block">
                  <h4>Possible Informational Causes</h4>
                  <ul>
                    {guidance.possibleCauses.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
                <div className="hs-guidance-block hs-guidance-block--warn">
                  <h4>Red-Flag Warning Signs</h4>
                  <ul>
                    {guidance.warningSigns.map((w) => (
                      <li key={w}>{w}</li>
                    ))}
                  </ul>
                </div>
                <div className="hs-guidance-block">
                  <h4>Home-Care Orientation</h4>
                  <p>{guidance.homeCare}</p>
                </div>
                <div className="hs-guidance-block hs-guidance-block--help">
                  <h4>When to Seek Medical Help</h4>
                  <p>{guidance.seekHelp}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
