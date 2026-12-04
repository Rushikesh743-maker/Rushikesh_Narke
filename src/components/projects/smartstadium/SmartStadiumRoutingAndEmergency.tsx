import { useMemo, useState } from 'react';
import {
  computeStadiumRoute,
  STADIUM_ZONES,
} from '../../../data/smartStadiumExperience';
import { StadiumArenaMapSvg } from './StadiumArenaMapSvg';

interface SmartStadiumRoutingAndEmergencyProps {
  HeadingTag: 'h2' | 'h3';
}

/**
 * Sections 08 & 09:
 * - Dijkstra Smart Navigation comparing Shortest vs Least-Crowded paths
 * - Responsible Simulated Emergency Egress Demonstration (non-certified disclaimer)
 */
export function SmartStadiumRoutingAndEmergency({
  HeadingTag,
}: SmartStadiumRoutingAndEmergencyProps) {
  const [startId, setStartId] = useState<string>('gate-3');
  const [endId, setEndId] = useState<string>('section-b');
  const [routeMode, setRouteMode] = useState<'shortest' | 'least-crowded'>('least-crowded');
  const [emergencyActive, setEmergencyActive] = useState<boolean>(true);
  const [emergencySectionId, setEmergencySectionId] = useState<string>('section-d');

  const routeResult = useMemo(
    () => computeStadiumRoute(startId, endId, routeMode),
    [startId, endId, routeMode],
  );

  // Pick least-crowded gate dynamically from current simulated densities for emergency route
  const emergencyRoute = useMemo(() => {
    const gates = STADIUM_ZONES.filter((z) => z.kind === 'gate').sort(
      (a, b) => a.baselinePct - b.baselinePct,
    );
    const bestGate = gates[0];
    return {
      bestGate,
      route: computeStadiumRoute(emergencySectionId, bestGate.id, 'emergency'),
    };
  }, [emergencySectionId]);

  const zoneById = new Map(STADIUM_ZONES.map((z) => [z.id, z]));

  return (
    <>
      {/* SECTION 08: SMART NAVIGATION — FIND THE BETTER ROUTE */}
      <section id="st-navigation" className="st-section" aria-labelledby="st-nav-heading">
        <div className="st-container">
          <div className="st-section-head">
            <span className="st-kicker">05 // SMART NAVIGATION — DIJKSTRA PATHFINDING</span>
            <HeadingTag id="st-nav-heading" className="st-section-title">
              WEIGHTED ROUTE ENGINE BALANCING DISTANCE AGAINST CROWD CONGESTION
            </HeadingTag>
            <p className="st-section-lead">
              Select an origin and destination across the stadium graph, then toggle between{' '}
              <strong>Shortest Route</strong> (segment weights only) and{' '}
              <strong>Least-Crowded Route</strong> (applies congestion penalties along high/critical
              zones). Does not use GPS or indoor positioning.
            </p>
          </div>

          <div className="st-nav-toolbar">
            <div className="st-nav-selects">
              <label className="st-select-group">
                <span>FROM ZONE</span>
                <select
                  value={startId}
                  onChange={(e) => setStartId(e.target.value)}
                  aria-label="Select navigation starting zone"
                >
                  {STADIUM_ZONES.map((z) => (
                    <option key={z.id} value={z.id}>
                      {z.name} ({z.baselinePct}%)
                    </option>
                  ))}
                </select>
              </label>

              <label className="st-select-group">
                <span>DESTINATION</span>
                <select
                  value={endId}
                  onChange={(e) => setEndId(e.target.value)}
                  aria-label="Select navigation destination zone"
                >
                  {STADIUM_ZONES.map((z) => (
                    <option key={z.id} value={z.id}>
                      {z.name} ({z.baselinePct}%)
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="st-toggle-pair" role="tablist" aria-label="Dijkstra routing strategy">
              <button
                type="button"
                role="tab"
                aria-selected={routeMode === 'shortest'}
                className={`st-chip ${routeMode === 'shortest' ? 'is-active' : ''}`}
                onClick={() => setRouteMode('shortest')}
              >
                Shortest Route
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={routeMode === 'least-crowded'}
                className={`st-chip ${routeMode === 'least-crowded' ? 'is-active' : ''}`}
                onClick={() => setRouteMode('least-crowded')}
              >
                Least-Crowded Route
              </button>
            </div>
          </div>

          <div className="st-live-layout">
            <StadiumArenaMapSvg
              routePathIds={routeResult.pathIds}
              routeColor="#68C5D2"
              showVisitorDots={false}
              ariaLabel="Stadium map showing Dijkstra pathfinding route in cyan"
            />

            <aside className="st-card st-route-inspector" aria-live="polite">
              <span className="st-micro-label st-micro-label--cyan">
                DIJKSTRA PATH RESULT // {routeMode.toUpperCase()}
              </span>
              <div className="st-route-metrics">
                <span className="st-spec-badge">Hops: {Math.max(0, routeResult.pathIds.length - 1)}</span>
                <span className="st-spec-badge">Avg Zone Load: {routeResult.avgCrowdPct}%</span>
                <span className="st-spec-badge">Weighted Cost: {routeResult.totalCost}</span>
              </div>

              <ol className="st-route-steps">
                {routeResult.pathIds.map((id, idx) => {
                  const z = zoneById.get(id)!;
                  return (
                    <li key={`${id}-${idx}`} className="st-route-step">
                      <span className="st-route-step__num">0{idx + 1}</span>
                      <strong>{z.name}</strong>
                      <small>{z.baselinePct}%</small>
                    </li>
                  );
                })}
              </ol>

              <p className="st-card__note">
                Toggle between Shortest and Least-Crowded from Gate 3 (South) → Section B (NE) to
                watch Dijkstra bypass South Corridor congestion (68%) when penalized.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* SECTION 09: EMERGENCY ROUTING */}
      <section id="st-emergency" className="st-section" aria-labelledby="st-emerg-heading">
        <div className="st-container">
          <div className="st-section-head">
            <span className="st-kicker">06 // SIMULATED EMERGENCY ROUTING</span>
            <HeadingTag id="st-emerg-heading" className="st-section-title">
              RESPONSIBLE EGRESS PATHING TO THE LEAST-CONGESTED GATE
            </HeadingTag>
            <p className="st-section-lead">
              Demonstrates simulated emergency rerouting away from critical bottlenecks toward the
              lowest-density exit using current simulated zone values.
            </p>
          </div>

          <div className="st-disclaimer-box">
            <strong>RESPONSIBLE DISCLOSURE:</strong> Simulated emergency-routing demonstration over
            synthetic zone densities only. Not a certified life-safety system, automated hazard
            detector, or guaranteed physical evacuation controller.
          </div>

          <div className="st-emerg-toolbar">
            <div className="st-toggle-pair">
              {(['section-d', 'section-b', 'section-a', 'section-c'] as const).map((secId) => {
                const sec = zoneById.get(secId)!;
                return (
                  <button
                    key={secId}
                    type="button"
                    className={`st-chip ${emergencySectionId === secId ? 'is-active' : ''}`}
                    onClick={() => setEmergencySectionId(secId)}
                  >
                    Origin: {sec.name}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className={`st-btn ${emergencyActive ? 'st-btn--red' : 'st-btn--ghost'}`}
              aria-pressed={emergencyActive}
              onClick={() => setEmergencyActive((prev) => !prev)}
            >
              {emergencyActive ? 'Simulated Emergency Mode: ON' : 'Activate Simulated Emergency'}
            </button>
          </div>

          <div className="st-live-layout">
            <StadiumArenaMapSvg
              routePathIds={emergencyActive ? emergencyRoute.route.pathIds : []}
              routeColor="#E5B467"
              emergencyMode={emergencyActive}
              showVisitorDots={false}
              ariaLabel="Simulated emergency evacuation route avoiding critical Gate 3 toward Gate 4 West"
            />

            <aside className="st-card st-emerg-inspector" aria-live="polite">
              <span className="st-micro-label st-micro-label--red">
                SIMULATED EGRESS TARGET // LEAST-CROWDED EXIT
              </span>
              <h3 className="st-card__title">
                Destination: {emergencyRoute.bestGate.name} ({emergencyRoute.bestGate.baselinePct}%)
              </h3>
              <p className="st-card__copy">
                {emergencyActive
                  ? `Bypassing critical South Gate (86%) cleanly via low-density corridors. Active simulated egress path: ${emergencyRoute.route.pathIds
                      .map((id) => zoneById.get(id)?.name)
                      .join(' → ')}.`
                  : 'Emergency overlay paused. Activate above to highlight the simulated low-congestion exit route.'}
              </p>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
