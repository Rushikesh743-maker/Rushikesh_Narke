import { useEffect, useState } from 'react';
import { RELIEFLINK_HERO_STAGES } from '../../../data/reliefLinkExperience';

/**
 * Opening Signature Geographic Response Network SVG.
 * Cycles through Location -> SOS -> Category -> Connection Line -> Resolved stages
 * (pausable, honors prefers-reduced-motion) clearly badged as Illustrative Scenario.
 */
export function ReliefLinkNetworkHero() {
  const [stageIdx, setStageIdx] = useState<number>(3);
  const [autoCycle, setAutoCycle] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!autoCycle) return undefined;
    const id = window.setInterval(() => {
      setStageIdx((prev) => (prev + 1) % RELIEFLINK_HERO_STAGES.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, [autoCycle]);

  const activeStage = RELIEFLINK_HERO_STAGES[stageIdx];
  const isResolved = stageIdx === 4;
  const hasLine = stageIdx >= 3;
  const hasCategory = stageIdx >= 2;
  const hasSos = stageIdx >= 1;

  return (
    <div className="rl-hero-map" aria-label="Illustrative Humanitarian Coordination Network">
      <div className="rl-hero-map__bar">
        <span className="rl-micro-label rl-micro-label--amber">
          ILLUSTRATIVE RESPONSE SCENARIO // {activeStage.step} OF 05
        </span>
        <button
          type="button"
          className="rl-chip"
          onClick={() => setAutoCycle((prev) => !prev)}
          aria-pressed={autoCycle}
        >
          {autoCycle ? 'Pause Sequence' : 'Play Sequence'}
        </button>
      </div>

      <div className="rl-hero-map__canvas">
        <svg
          viewBox="0 0 680 340"
          className="rl-map-svg"
          role="img"
          aria-label="Stylized geographic coordination network connecting an emergency request to a nearby NGO unit"
        >
          {/* Geographic terrain & sector contours */}
          <path
            d="M 24 85 Q 190 48, 345 102 T 652 72"
            fill="none"
            stroke="rgba(112, 198, 209, 0.1)"
            strokeDasharray="6 6"
          />
          <path
            d="M 35 245 Q 230 202, 415 248 T 650 220"
            fill="none"
            stroke="rgba(101, 184, 173, 0.12)"
            strokeDasharray="4 6"
          />
          <text x="48" y="42" className="rl-map-sector">
            SECTOR WEST · SHELTER CORRIDOR
          </text>
          <text x="458" y="295" className="rl-map-sector">
            SECTOR EAST · TRANSIT HUB
          </text>

          {/* Background illustrative request nodes */}
          <g className="rl-bg-pins">
            <circle cx="155" cy="238" r="5" fill="#E5B467" fillOpacity="0.65" />
            <circle cx="490" cy="258" r="5" fill="#65B8AD" fillOpacity="0.65" />
            <line
              x1="490"
              y1="258"
              x2="588"
              y2="205"
              stroke="rgba(101, 184, 173, 0.25)"
              strokeDasharray="4 4"
            />
          </g>

          {/* Connection Path from Request (220, 156) -> NGO Unit (478, 124) */}
          {hasLine && (
            <line
              x1="220"
              y1="156"
              x2="478"
              y2="124"
              stroke={isResolved ? '#91B59A' : '#70C6D1'}
              strokeWidth="2.6"
              strokeDasharray="7 5"
              className={isResolved ? 'rl-link-resolved' : 'rl-link-travel'}
            />
          )}

          {/* NGO Unit Marker */}
          <g transform="translate(478, 124)">
            <rect
              x="-18"
              y="-18"
              width="36"
              height="36"
              rx="8"
              fill="#19262E"
              stroke={isResolved ? '#91B59A' : '#70C6D1'}
              strokeWidth="2"
            />
            <text y="4" textAnchor="middle" className="rl-unit-glyph">
              NGO
            </text>
            <text y="34" textAnchor="middle" className="rl-pin-label">
              Mercy Med Mobile (Sample)
            </text>
          </g>

          {/* Secondary NGO Unit */}
          <g transform="translate(588, 205)">
            <rect
              x="-14"
              y="-14"
              width="28"
              height="28"
              rx="6"
              fill="#111B22"
              stroke="rgba(112, 198, 209, 0.5)"
              strokeWidth="1.4"
            />
            <text y="30" textAnchor="middle" className="rl-pin-sub">
              Civic Rescue (Sample)
            </text>
          </g>

          {/* Citizen SOS Marker */}
          <g transform="translate(220, 156)">
            <circle
              r={hasSos ? 24 : 10}
              fill="none"
              stroke={isResolved ? '#91B59A' : '#D96B6B'}
              strokeOpacity={hasSos ? 0.36 : 0.25}
              strokeWidth="1.5"
            />
            <circle
              r="11"
              fill={isResolved ? '#91B59A' : hasSos ? '#D96B6B' : '#E5B467'}
              stroke="#0B1218"
              strokeWidth="2"
            />
            <text y="34" textAnchor="middle" className="rl-pin-label">
              {isResolved
                ? 'RESOLVED'
                : hasCategory
                ? 'SOS · MEDICAL'
                : hasSos
                ? 'EMERGENCY REQUEST'
                : 'COORDINATE PING'}
            </text>
          </g>
        </svg>
      </div>

      {/* Stage Stepper */}
      <div className="rl-hero-stages" role="tablist" aria-label="Opening coordination steps">
        {RELIEFLINK_HERO_STAGES.map((st, idx) => {
          const active = idx === stageIdx;
          return (
            <button
              key={st.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`rl-stage-pill ${active ? 'is-active' : ''}`}
              onClick={() => {
                setAutoCycle(false);
                setStageIdx(idx);
              }}
            >
              <span>{st.step}</span>
              <strong>{st.label}</strong>
            </button>
          );
        })}
      </div>

      <p className="rl-hero-map__caption" role="status" aria-live="polite">
        <strong>{activeStage.label}:</strong> {activeStage.caption}
      </p>
    </div>
  );
}
