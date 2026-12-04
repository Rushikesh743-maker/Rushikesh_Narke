import { useEffect, useState } from 'react';
import {
  SIMULATION_SCENARIOS,
  type SimulationScenarioId,
} from '../../../data/reliefLinkExperience';

interface ReliefLinkSimulationLabProps {
  HeadingTag: 'h2' | 'h3';
}

/**
 * Section 08: Interactive Disaster Simulation Lab modeled on simulationEngine.ts / Simulation.tsx.
 * Explicitly badged as simulated scenario data; renders expanding fire perimeters,
 * toggleable heatmap layer, speed controls, NGO load distribution, and simulated alerts.
 */
export function ReliefLinkSimulationLab({ HeadingTag }: ReliefLinkSimulationLabProps) {
  const [scenarioId, setScenarioId] = useState<SimulationScenarioId>('fire');
  const [running, setRunning] = useState<boolean>(true);
  const [speed, setSpeed] = useState<1 | 2 | 4>(1);
  const [showHeatmap, setShowHeatmap] = useState<boolean>(true);
  const [tick, setTick] = useState<number>(3);

  const scenario =
    SIMULATION_SCENARIOS.find((s) => s.id === scenarioId) ?? SIMULATION_SCENARIOS[0];

  useEffect(() => {
    if (!running) return undefined;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const intervalMs = Math.round(1400 / speed);
    const id = window.setInterval(() => {
      setTick((prev) => (prev >= 12 ? 1 : prev + 1));
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [running, speed]);

  const simGenerated = tick * 4 + 6;
  const simDispatched = Math.round(simGenerated * 0.72);
  const simResolved = Math.max(2, simDispatched - 3);
  const simFireGrowthPct = scenario.expandingFireZones ? Math.min(100, tick * 8) : 0;

  return (
    <section id="rl-sim" className="rl-section" aria-labelledby="rl-sim-heading">
      <div className="rl-container">
        <div className="rl-section-head">
          <span className="rl-kicker">05 // DISASTER SIMULATION — RESPONSE UNDER PRESSURE</span>
          <HeadingTag id="rl-sim-heading" className="rl-section-title">
            STRESS-TESTING COORDINATION ACROSS FIVE SIMULATED HAZARD SCENARIOS
          </HeadingTag>
          <p className="rl-section-lead">
            Select a disaster scenario, adjust playback speed, toggle the density heatmap, and watch
            expanding incident zones and simulated NGO load respond dynamically. Every figure below is
            generated locally by the simulation loop.
          </p>
        </div>

        <div className="rl-sim-banner">
          <span>SIMULATED SCENARIO — NOT LIVE INCIDENT DATA</span>
          <span className="rl-spec-badge">
            SIMULATION TICK #{tick} // SPEED {speed}X
          </span>
        </div>

        {/* Scenario & Playback Controls */}
        <div className="rl-sim-controls">
          <div className="rl-chip-wrap" role="tablist" aria-label="Disaster simulation scenarios">
            {SIMULATION_SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                type="button"
                role="tab"
                aria-selected={sc.id === scenario.id}
                className={`rl-chip ${sc.id === scenario.id ? 'is-active' : ''}`}
                onClick={() => {
                  setScenarioId(sc.id);
                  setTick(3);
                }}
              >
                {sc.label}
              </button>
            ))}
          </div>

          <div className="rl-sim-playback">
            <button
              type="button"
              className={`rl-chip ${running ? 'is-active' : ''}`}
              onClick={() => setRunning((p) => !p)}
            >
              {running ? 'Pause Simulation' : 'Start Simulation'}
            </button>
            <button type="button" className="rl-chip" onClick={() => setTick(1)}>
              Reset
            </button>
            {([1, 2, 4] as const).map((sp) => (
              <button
                key={sp}
                type="button"
                className={`rl-chip ${speed === sp ? 'is-active' : ''}`}
                onClick={() => setSpeed(sp)}
              >
                {sp}x
              </button>
            ))}
            <button
              type="button"
              className={`rl-chip ${showHeatmap ? 'is-active' : ''}`}
              onClick={() => setShowHeatmap((p) => !p)}
              aria-pressed={showHeatmap}
            >
              Heatmap: {showHeatmap ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        <div className="rl-sim-layout">
          {/* Interactive Simulation SVG Map */}
          <div className="rl-sim-map-card">
            <svg
              viewBox="0 0 720 350"
              className="rl-map-svg"
              role="img"
              aria-label={`Simulated ${scenario.label} incident zones and heatmap`}
            >
              <rect
                x="14"
                y="14"
                width="692"
                height="322"
                rx="8"
                fill="#0B1218"
                stroke="rgba(165, 177, 179, 0.16)"
              />

              {/* Simulation Hotspots & Heatmap Layers */}
              {scenario.hotspots.map((spot, idx) => {
                const growthRadius = spot.radiusBase + (scenario.expandingFireZones ? tick * 3.2 : (tick % 4) * 3);
                const burstOpacity = showHeatmap ? 0.24 : 0.08;
                return (
                  <g key={spot.id}>
                    {showHeatmap && (
                      <circle
                        cx={spot.x}
                        cy={spot.y}
                        r={growthRadius * 1.45}
                        fill={idx === 0 ? '#D96B6B' : '#E58A58'}
                        fillOpacity={burstOpacity}
                      />
                    )}
                    <circle
                      cx={spot.x}
                      cy={spot.y}
                      r={growthRadius}
                      fill={scenario.expandingFireZones ? 'rgba(217, 107, 107, 0.14)' : 'rgba(229, 180, 103, 0.12)'}
                      stroke={scenario.expandingFireZones ? '#D96B6B' : '#E5B467'}
                      strokeWidth="1.5"
                      strokeDasharray="5 4"
                    />
                    <circle
                      cx={spot.x}
                      cy={spot.y}
                      r="6"
                      fill="#D96B6B"
                      stroke="#0B1218"
                      strokeWidth="1.5"
                    />
                    <text
                      x={spot.x}
                      y={spot.y + growthRadius + 14}
                      textAnchor="middle"
                      className="rl-pin-label"
                    >
                      {spot.label}
                    </text>
                  </g>
                );
              })}

              {/* Simulated Coordination Paths from Base Units to Hotspot #0 */}
              <line
                x1="150"
                y1="100"
                x2={scenario.hotspots[0].x}
                y2={scenario.hotspots[0].y}
                stroke="#70C6D1"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              <rect
                x="136"
                y="86"
                width="28"
                height="28"
                rx="6"
                fill="#19262E"
                stroke="#70C6D1"
                strokeWidth="1.8"
              />
              <text x="150" y="104" textAnchor="middle" className="rl-unit-glyph">
                NGO
              </text>
            </svg>

            <div className="rl-sim-alert-strip">
              <span className="rl-status-pill rl-status-pill--high">SIMULATED ALERT LOG</span>
              <p>{scenario.simulatedAlertText}</p>
            </div>
          </div>

          {/* Right: Simulated Telemetry & NGO Load Distribution */}
          <aside className="rl-card rl-sim-metrics" aria-live="polite">
            <span className="rl-micro-label rl-micro-label--amber">
              SIMULATED TELEMETRY // {scenario.label.toUpperCase()}
            </span>
            <p className="rl-card__copy">{scenario.subtitle}</p>

            <div className="rl-sim-kpis">
              <div className="rl-sim-kpi">
                <span>SIMULATED REQUESTS</span>
                <strong>{simGenerated}</strong>
              </div>
              <div className="rl-sim-kpi">
                <span>SIMULATED DISPATCHED</span>
                <strong>{simDispatched}</strong>
              </div>
              <div className="rl-sim-kpi">
                <span>SIMULATED RESOLVED</span>
                <strong>{simResolved}</strong>
              </div>
            </div>

            {scenario.expandingFireZones && (
              <div className="rl-load-row">
                <div className="rl-load-row__top">
                  <span>Simulated Fire Zone Expansion</span>
                  <strong>{simFireGrowthPct}%</strong>
                </div>
                <div className="rl-bar-track">
                  <div
                    className="rl-bar-fill rl-bar-fill--red"
                    style={{ width: `${simFireGrowthPct}%` }}
                  />
                </div>
              </div>
            )}

            <div className="rl-load-row">
              <div className="rl-load-row__top">
                <span>Mercy Med Mobile (Sim Load)</span>
                <strong>{Math.min(95, 42 + tick * 4)}%</strong>
              </div>
              <div className="rl-bar-track">
                <div
                  className="rl-bar-fill rl-bar-fill--teal"
                  style={{ width: `${Math.min(95, 42 + tick * 4)}%` }}
                />
              </div>
            </div>

            <div className="rl-load-row">
              <div className="rl-load-row__top">
                <span>Civic Rescue Crew (Sim Load)</span>
                <strong>{Math.min(92, 35 + tick * 5)}%</strong>
              </div>
              <div className="rl-bar-track">
                <div
                  className="rl-bar-fill rl-bar-fill--amber"
                  style={{ width: `${Math.min(92, 35 + tick * 5)}%` }}
                />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
