import { useEffect, useRef, useState } from 'react';
import {
  getCrowdColor,
  getCrowdStatus,
  STADIUM_ZONES,
  type StadiumZone,
} from '../../../data/smartStadiumExperience';

interface StadiumArenaMapSvgProps {
  zoneDensities?: Record<string, number>;
  selectedZoneId?: string | null;
  onSelectZone?: (zone: StadiumZone) => void;
  routePathIds?: readonly string[];
  routeColor?: string;
  emergencyMode?: boolean;
  showVisitorDots?: boolean;
  ariaLabel?: string;
}

const VISITOR_PARTICLES = [
  { cx: 400, cy: 105, dx: 24, dy: 0 },
  { cx: 310, cy: 102, dx: -18, dy: 2 },
  { cx: 268, cy: 185, dx: 12, dy: 14 },
  { cx: 528, cy: 185, dx: -14, dy: 12 },
  { cx: 525, cy: 295, dx: 10, dy: -16 },
  { cx: 270, cy: 295, dx: -12, dy: -14 },
  { cx: 400, cy: 375, dx: 26, dy: 0 },
  { cx: 154, cy: 235, dx: 0, dy: -22 },
  { cx: 646, cy: 235, dx: 0, dy: 22 },
  { cx: 400, cy: 48, dx: 0, dy: 16 },
  { cx: 400, cy: 432, dx: 0, dy: -14 },
  { cx: 64, cy: 240, dx: 16, dy: 0 },
];

/**
 * Interactive 16-zone SVG stadium map mirroring SmartStadium AI's oval layout:
 * 4 gates, 4 corridors, 4 seating sections, 3 food courts, washrooms, and center pitch.
 * Pauses subtle ambient particle motion automatically when offscreen or under reduced motion.
 */
export function StadiumArenaMapSvg({
  zoneDensities,
  selectedZoneId = null,
  onSelectZone,
  routePathIds = [],
  routeColor = '#68C5D2',
  emergencyMode = false,
  showVisitorDots = true,
  ariaLabel = 'Interactive 16-zone SmartStadium AI venue map',
}: StadiumArenaMapSvgProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.08 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const routePoints = routePathIds
    .map((id) => STADIUM_ZONES.find((z) => z.id === id))
    .filter((z): z is StadiumZone => Boolean(z))
    .map((z) => `${z.x + z.w / 2},${z.y + z.h / 2}`)
    .join(' ');

  return (
    <div
      ref={containerRef}
      className={`st-arena-frame ${inView ? 'is-in-view' : ''} ${
        emergencyMode ? 'is-emergency' : ''
      }`}
    >
      <svg viewBox="0 0 800 480" className="st-arena-svg" role="img" aria-label={ariaLabel}>
        <defs>
          <radialGradient id="stPitchGlow" cx="50%" cy="50%" r="54%">
            <stop offset="0%" stopColor="#1B3A2C" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#101C1A" stopOpacity="0.95" />
          </radialGradient>
        </defs>

        {/* Outer stadium structural oval */}
        <ellipse
          cx="400"
          cy="240"
          rx="368"
          ry="216"
          fill="rgba(16, 28, 26, 0.55)"
          stroke="rgba(162, 173, 166, 0.22)"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />

        {/* Center Pitch / Field */}
        <rect
          x="354"
          y="184"
          width="92"
          height="112"
          rx="6"
          fill="url(#stPitchGlow)"
          stroke="rgba(120, 184, 138, 0.42)"
          strokeWidth="1.5"
        />
        <line
          x1="354"
          y1="240"
          x2="446"
          y2="240"
          stroke="rgba(240, 243, 239, 0.22)"
          strokeWidth="1"
        />
        <circle
          cx="400"
          cy="240"
          r="15"
          fill="none"
          stroke="rgba(240, 243, 239, 0.22)"
          strokeWidth="1"
        />
        <text x="400" y="244" textAnchor="middle" className="st-pitch-label">
          PITCH
        </text>

        {/* 16 Interactive Zones */}
        {STADIUM_ZONES.map((zone) => {
          const pct = zoneDensities?.[zone.id] ?? zone.baselinePct;
          const status = getCrowdStatus(pct);
          const color = getCrowdColor(status);
          const isSelected = zone.id === selectedZoneId;
          const isOnRoute = routePathIds.includes(zone.id);
          const clickable = Boolean(onSelectZone);

          return (
            <g
              key={zone.id}
              className={`st-zone-group ${isSelected ? 'is-selected' : ''} ${
                isOnRoute ? 'is-on-route' : ''
              } ${clickable ? 'is-clickable' : ''}`}
              onClick={() => onSelectZone?.(zone)}
              onKeyDown={(e) => {
                if (clickable && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  onSelectZone?.(zone);
                }
              }}
              tabIndex={clickable ? 0 : undefined}
              role={clickable ? 'button' : undefined}
              aria-pressed={clickable ? isSelected : undefined}
              aria-label={`${zone.name}: ${pct}% simulated density (${status})`}
            >
              <rect
                x={zone.x}
                y={zone.y}
                width={zone.w}
                height={zone.h}
                rx="6"
                fill={color}
                fillOpacity={isSelected ? 0.26 : isOnRoute ? 0.22 : 0.13}
                stroke={isOnRoute ? routeColor : color}
                strokeWidth={isSelected || isOnRoute ? 2.2 : 1.2}
              />
              <text
                x={zone.x + zone.w / 2}
                y={zone.y + zone.h / 2 - 4}
                textAnchor="middle"
                className="st-zone-name"
              >
                {zone.name}
              </text>
              <text
                x={zone.x + zone.w / 2}
                y={zone.y + zone.h / 2 + 11}
                textAnchor="middle"
                fill={color}
                className="st-zone-pct"
              >
                {pct}% · {status.toUpperCase()}
              </text>
            </g>
          );
        })}

        {/* Active Route Overlay */}
        {routePathIds.length >= 2 && (
          <g className="st-route-overlay">
            <polyline
              points={routePoints}
              fill="none"
              stroke={routeColor}
              strokeWidth="6"
              strokeOpacity="0.22"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points={routePoints}
              fill="none"
              stroke={routeColor}
              strokeWidth="2.8"
              strokeDasharray="8 6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="st-route-line"
            />
            {routePathIds.map((id, idx) => {
              const z = STADIUM_ZONES.find((item) => item.id === id);
              if (!z) return null;
              return (
                <circle
                  key={`${id}-${idx}`}
                  cx={z.x + z.w / 2}
                  cy={z.y + z.h / 2}
                  r={idx === 0 || idx === routePathIds.length - 1 ? 6 : 4}
                  fill={routeColor}
                  stroke="#080F12"
                  strokeWidth="1.5"
                />
              );
            })}
          </g>
        )}

        {/* Simulated Ambient Visitor Indicators */}
        {showVisitorDots &&
          VISITOR_PARTICLES.map((p, idx) => (
            <circle
              key={idx}
              cx={p.cx}
              cy={p.cy}
              r="2.8"
              className={`st-visitor-dot st-visitor-dot--${idx % 3}`}
            />
          ))}
      </svg>
    </div>
  );
}
