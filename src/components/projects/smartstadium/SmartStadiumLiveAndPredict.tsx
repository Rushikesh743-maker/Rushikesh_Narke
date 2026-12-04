import { useMemo, useState } from 'react';
import {
  getCrowdStatus,
  predictLinearZonePct,
  STADIUM_ZONES,
  type StadiumZone,
} from '../../../data/smartStadiumExperience';
import { StadiumArenaMapSvg } from './StadiumArenaMapSvg';

interface SmartStadiumLiveAndPredictProps {
  HeadingTag: 'h2' | 'h3';
}

const SIM_TICK_OFFSETS: readonly Record<string, number>[] = [
  {},
  {
    'gate-1': 34,
    'gate-2': 61,
    'gate-3': 91,
    'gate-4': 22,
    'corridor-south': 74,
    'section-d': 82,
    'food-east': 79,
    'food-south': 35,
  },
  {
    'gate-1': 28,
    'gate-2': 52,
    'gate-3': 82,
    'gate-4': 27,
    'corridor-south': 64,
    'section-b': 71,
    'section-d': 74,
    'food-north': 52,
  },
];

/**
 * Sections 06 & 07:
 * - Interactive 16-zone Living Stadium crowd monitor (with transparent simulation controls)
 * - Short-horizon Linear Trend Predictive View comparison (non-ML transparent disclosure)
 */
export function SmartStadiumLiveAndPredict({ HeadingTag }: SmartStadiumLiveAndPredictProps) {
  const [simTick, setSimTick] = useState(0);
  const [selectedZoneId, setSelectedZoneId] = useState<string>('gate-3');
  const [viewMode, setViewMode] = useState<'current' | 'predicted'>('current');

  const currentDensities = useMemo(() => {
    const out: Record<string, number> = {};
    const stepMap = SIM_TICK_OFFSETS[simTick] ?? {};
    for (const z of STADIUM_ZONES) {
      out[z.id] = stepMap[z.id] ?? z.baselinePct;
    }
    return out;
  }, [simTick]);

  const predictedDensities = useMemo(() => {
    const out: Record<string, number> = {};
    for (const z of STADIUM_ZONES) {
      const shiftedHistory: [number, number, number, number] = [
        z.recentHistory[0],
        z.recentHistory[1],
        z.recentHistory[2],
        currentDensities[z.id],
      ];
      out[z.id] = predictLinearZonePct(shiftedHistory);
    }
    return out;
  }, [currentDensities]);

  const activeMapDensities = viewMode === 'predicted' ? predictedDensities : currentDensities;
  const selectedZone: StadiumZone =
    STADIUM_ZONES.find((z) => z.id === selectedZoneId) ?? STADIUM_ZONES[0];
  const selectedCurrentPct = currentDensities[selectedZone.id];
  const selectedPredictedPct = predictedDensities[selectedZone.id];
  const selectedStatus = getCrowdStatus(
    viewMode === 'predicted' ? selectedPredictedPct : selectedCurrentPct,
  );

  const highlightZones = ['gate-3', 'section-d', 'food-east', 'gate-4'].map(
    (id) => STADIUM_ZONES.find((z) => z.id === id)!,
  );

  return (
    <>
      {/* SECTION 06: CROWD INTELLIGENCE — THE LIVING STADIUM */}
      <section id="st-crowd" className="st-section" aria-labelledby="st-crowd-heading">
        <div className="st-container">
          <div className="st-section-head">
            <span className="st-kicker">03 // CROWD INTELLIGENCE — THE LIVING STADIUM</span>
            <HeadingTag id="st-crowd-heading" className="st-section-title">
              16 CONNECTED STADIUM ZONES IN REAL-TIME SIMULATION
            </HeadingTag>
            <p className="st-section-lead">
              Select any gate, corridor, seating bowl, or amenity below to inspect its simulated
              crowd percentage and operational state. Driven by periodically updated simulation state
              (no CCTV, computer vision, or physical turnstile telemetry).
            </p>
          </div>

          <div className="st-crowd-toolbar">
            <div className="st-legend" aria-label="Crowd density legend">
              <span className="st-legend-item">
                <i className="st-dot st-dot--low" aria-hidden="true" /> Low (&lt;45%)
              </span>
              <span className="st-legend-item">
                <i className="st-dot st-dot--medium" aria-hidden="true" /> Medium (45–69%)
              </span>
              <span className="st-legend-item">
                <i className="st-dot st-dot--high" aria-hidden="true" /> High Warning (70–84%)
              </span>
              <span className="st-legend-item">
                <i className="st-dot st-dot--critical" aria-hidden="true" /> Critical (85%+)
              </span>
            </div>

            <button
              type="button"
              className="st-chip is-active"
              onClick={() => setSimTick((prev) => (prev + 1) % SIM_TICK_OFFSETS.length)}
            >
              Simulate Crowd Update (Cycle {simTick + 1}/3)
            </button>
          </div>

          <div className="st-live-layout">
            <StadiumArenaMapSvg
              zoneDensities={activeMapDensities}
              selectedZoneId={selectedZone.id}
              onSelectZone={(z) => setSelectedZoneId(z.id)}
              ariaLabel="Interactive 16-zone stadium crowd density map"
            />

            <aside className="st-card st-zone-inspector" aria-live="polite">
              <span className="st-micro-label st-micro-label--cyan">
                SELECTED ZONE // {selectedZone.kind.toUpperCase()}
              </span>
              <h3 className="st-card__title">{selectedZone.name}</h3>

              <div className="st-zone-metric-row">
                <div>
                  <span className="st-micro-label">CURRENT SIMULATED</span>
                  <strong className="st-zone-big">{selectedCurrentPct}%</strong>
                </div>
                <div>
                  <span className="st-micro-label">STATUS</span>
                  <span className={`st-status-pill st-status-pill--${selectedStatus}`}>
                    {selectedStatus.toUpperCase()}
                  </span>
                </div>
              </div>

              <p className="st-card__copy">{selectedZone.note}</p>

              <div className="st-zone-quick-picks">
                <span className="st-micro-label">QUICK INSPECT KEY ZONES</span>
                <div className="st-chip-wrap">
                  {STADIUM_ZONES.slice(0, 8).map((z) => (
                    <button
                      key={z.id}
                      type="button"
                      className={`st-chip ${selectedZone.id === z.id ? 'is-active' : ''}`}
                      onClick={() => setSelectedZoneId(z.id)}
                    >
                      {z.name}
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* SECTION 07: CROWD PREDICTION — LOOK AHEAD */}
      <section id="st-predict" className="st-section" aria-labelledby="st-predict-heading">
        <div className="st-container">
          <div className="st-section-head">
            <span className="st-kicker">04 // PREDICTIVE VIEW — LOOK AHEAD</span>
            <HeadingTag id="st-predict-heading" className="st-section-title">
              SHORT-HORIZON LINEAR TREND ESTIMATION OVER RECENT CROWD HISTORY
            </HeadingTag>
            <p className="st-section-lead">
              Switches between Current View and Predicted View using recent zone history and a
              simple linear trend formula to highlight emerging bottlenecks early. This uses trend
              extrapolation—not a trained ML forecasting model.
            </p>
          </div>

          <div className="st-predict-bar">
            <div className="st-toggle-pair" role="tablist" aria-label="Toggle Current vs Predictive View">
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'current'}
                className={`st-btn ${viewMode === 'current' ? 'st-btn--green' : 'st-btn--ghost'}`}
                onClick={() => setViewMode('current')}
              >
                Current View (Simulated Snapshot)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'predicted'}
                className={`st-btn ${viewMode === 'predicted' ? 'st-btn--amber' : 'st-btn--ghost'}`}
                onClick={() => setViewMode('predicted')}
              >
                Predicted View (+Linear Trend Delta)
              </button>
            </div>
            <span className="st-spec-badge">
              Viewing: {viewMode === 'predicted' ? 'Linear Trend Projection' : 'Current Simulated Reading'}
            </span>
          </div>

          <div className="st-predict-grid">
            {highlightZones.map((zone) => {
              const cur = currentDensities[zone.id];
              const pred = predictedDensities[zone.id];
              const delta = pred - cur;
              const predStatus = getCrowdStatus(pred);
              return (
                <article key={zone.id} className="st-card">
                  <div className="st-card__head">
                    <span className="st-micro-label">{zone.name.toUpperCase()}</span>
                    <span className={`st-status-pill st-status-pill--${predStatus}`}>
                      {predStatus.toUpperCase()}
                    </span>
                  </div>

                  <div className="st-predict-values">
                    <span>Now: {cur}%</span>
                    <em aria-hidden="true">→</em>
                    <strong>Projected: {pred}%</strong>
                    <small className={delta > 0 ? 'is-rising' : 'is-easing'}>
                      ({delta >= 0 ? `+${delta}%` : `${delta}%`})
                    </small>
                  </div>

                  <div className="st-bar-track" aria-hidden="true">
                    <div
                      className={`st-bar-fill st-bar-fill--${predStatus}`}
                      style={{ width: `${viewMode === 'predicted' ? pred : cur}%` }}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
