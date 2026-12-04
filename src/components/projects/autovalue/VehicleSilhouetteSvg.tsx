interface HeroVehicleSvgProps {
  activeCallout: string;
  onSelectCallout: (id: string) => void;
}

const CALLOUTS = [
  { id: 'identity', label: 'IDENTITY & SPEC', x: 248, y: 58, ax: 288, ay: 94 },
  { id: 'mileage', label: 'ODOMETER & USAGE', x: 112, y: 120, ax: 168, ay: 146 },
  { id: 'powertrain', label: 'ENGINE DISPLACEMENT', x: 546, y: 98, ax: 492, ay: 130 },
  { id: 'market', label: 'MARKET & CITY', x: 564, y: 214, ax: 486, ay: 186 },
] as const;

/**
 * Bespoke lightweight SVG fastback vehicle silhouette rendered on a turntable studio ellipse.
 * Zero heavy 3D overhead; interactive callout targets highlight valuation input dimensions.
 */
export function HeroVehicleSilhouette({
  activeCallout,
  onSelectCallout,
}: HeroVehicleSvgProps) {
  return (
    <svg
      viewBox="0 0 700 280"
      className="av-vehicle-svg"
      role="img"
      aria-label="Architectural automotive studio blueprint showing a vehicle profile with valuation attribute callouts"
    >
      <defs>
        <linearGradient id="avStudioFloor" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(84, 200, 232, 0)" />
          <stop offset="50%" stopColor="rgba(84, 200, 232, 0.36)" />
          <stop offset="100%" stopColor="rgba(229, 173, 97, 0.2)" />
        </linearGradient>
        <linearGradient id="avBodyShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E2C3E" />
          <stop offset="100%" stopColor="#0D141F" />
        </linearGradient>
        <linearGradient id="avRoofStroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#54C8E8" />
          <stop offset="60%" stopColor="#F1F4F7" />
          <stop offset="100%" stopColor="#E5AD61" />
        </linearGradient>
      </defs>

      {/* Studio Turntable Ellipses */}
      <ellipse
        cx="350"
        cy="218"
        rx="290"
        ry="24"
        fill="none"
        stroke="url(#avStudioFloor)"
        strokeWidth="1.2"
      />
      <ellipse
        cx="350"
        cy="218"
        rx="240"
        ry="14"
        fill="rgba(84, 200, 232, 0.04)"
        stroke="rgba(154, 168, 183, 0.14)"
        strokeWidth="0.9"
      />

      {/* Measurement baseline */}
      <line
        x1="138"
        y1="242"
        x2="562"
        y2="242"
        stroke="rgba(154, 168, 183, 0.25)"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <text x="350" y="258" textAnchor="middle" className="av-svg-axis-label">
        WHEELBASE &amp; SEGMENT PROFILE // STUDIO TURNTABLES
      </text>

      {/* Fastback Vehicle Body Silhouette */}
      <path
        d="M 118 190
           C 114 166, 128 148, 174 138
           L 234 102
           C 278 78, 366 76, 434 94
           C 482 106, 514 128, 566 138
           C 596 144, 608 158, 606 184
           L 588 196
           L 528 196
           A 38 38 0 0 0 452 196
           L 264 196
           A 38 38 0 0 0 188 196
           L 124 196 Z"
        fill="url(#avBodyShade)"
        stroke="rgba(241, 244, 247, 0.42)"
        strokeWidth="1.4"
      />

      {/* Aerodynamic Roof & Shoulder Accent Line */}
      <path
        d="M 176 138 L 236 102 C 280 78, 366 77, 434 95 C 482 107, 514 128, 566 138"
        fill="none"
        stroke="url(#avRoofStroke)"
        strokeWidth="2.1"
        strokeLinecap="round"
      />

      {/* Side Greenhouse Window */}
      <path
        d="M 244 134 L 266 106 C 306 88, 368 88, 418 102 L 456 132 Z"
        fill="rgba(84, 200, 232, 0.08)"
        stroke="rgba(154, 168, 183, 0.36)"
        strokeWidth="1"
      />
      <line x1="344" y1="92" x2="338" y2="133" stroke="rgba(154, 168, 183, 0.3)" strokeWidth="1.2" />

      {/* Body Crease & Headlamp / Taillight accents */}
      <path
        d="M 272 162 L 448 158"
        stroke="rgba(241, 244, 247, 0.22)"
        strokeWidth="1"
      />
      <path d="M 578 147 L 602 153" stroke="#54C8E8" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M 122 154 L 142 150" stroke="#E5AD61" strokeWidth="2.6" strokeLinecap="round" />

      {/* Rear Wheel */}
      <g transform="translate(226, 196)">
        <circle r="33" fill="#080D15" stroke="rgba(241, 244, 247, 0.48)" strokeWidth="2" />
        <circle r="21" fill="#111925" stroke="rgba(84, 200, 232, 0.5)" strokeWidth="1.4" />
        <circle r="5" fill="#E5AD61" />
      </g>

      {/* Front Wheel */}
      <g transform="translate(490, 196)">
        <circle r="33" fill="#080D15" stroke="rgba(241, 244, 247, 0.48)" strokeWidth="2" />
        <circle r="21" fill="#111925" stroke="rgba(84, 200, 232, 0.5)" strokeWidth="1.4" />
        <circle r="5" fill="#E5AD61" />
      </g>

      {/* Interactive Attribute Telemetry Callouts */}
      {CALLOUTS.map((c) => {
        const active = activeCallout === c.id;
        return (
          <g
            key={c.id}
            className={`av-callout ${active ? 'is-active' : ''}`}
            role="button"
            tabIndex={0}
            aria-label={`Inspect ${c.label}`}
            onClick={() => onSelectCallout(c.id)}
            onMouseEnter={() => onSelectCallout(c.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectCallout(c.id);
              }
            }}
          >
            <line x1={c.x} y1={c.y} x2={c.ax} y2={c.ay} className="av-callout__stem" />
            <circle cx={c.ax} cy={c.ay} r={active ? 5 : 3.5} className="av-callout__anchor" />
            <rect
              x={c.x - 66}
              y={c.y - 22}
              width="132"
              height="22"
              rx="4"
              className="av-callout__pill"
            />
            <text x={c.x} y={c.y - 7.5} textAnchor="middle" className="av-callout__text">
              {c.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Compact multi-segment SVG silhouettes for the Garage & Portfolio Intelligence bay.
 */
export function MiniVehicleSilhouette({ kind }: { kind: 'sedan' | 'suv' | 'hatch' }) {
  if (kind === 'suv') {
    return (
      <svg viewBox="0 0 180 68" className="av-mini-car" aria-hidden="true">
        <path
          d="M 16 48 L 16 32 L 36 30 L 52 16 L 116 16 L 138 28 L 164 32 L 164 48 L 146 48 A 14 14 0 0 0 118 48 L 60 48 A 14 14 0 0 0 32 48 Z"
          fill="#182536"
          stroke="#54C8E8"
          strokeWidth="1.4"
        />
        <circle cx="46" cy="48" r="10" fill="#080D15" stroke="#9AA8B7" strokeWidth="1.4" />
        <circle cx="132" cy="48" r="10" fill="#080D15" stroke="#9AA8B7" strokeWidth="1.4" />
      </svg>
    );
  }
  if (kind === 'hatch') {
    return (
      <svg viewBox="0 0 180 68" className="av-mini-car" aria-hidden="true">
        <path
          d="M 26 48 L 28 32 L 42 18 L 104 18 L 132 30 L 156 34 L 156 48 L 140 48 A 13 13 0 0 0 114 48 L 66 48 A 13 13 0 0 0 40 48 Z"
          fill="#182536"
          stroke="#E5AD61"
          strokeWidth="1.4"
        />
        <circle cx="53" cy="48" r="9.5" fill="#080D15" stroke="#9AA8B7" strokeWidth="1.4" />
        <circle cx="127" cy="48" r="9.5" fill="#080D15" stroke="#9AA8B7" strokeWidth="1.4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 68" className="av-mini-car" aria-hidden="true">
      <path
        d="M 18 48 L 22 34 L 48 20 L 106 20 L 134 32 L 162 36 L 162 48 L 144 48 A 13 13 0 0 0 118 48 L 62 48 A 13 13 0 0 0 36 48 Z"
        fill="#182536"
        stroke="#C8D4E3"
        strokeWidth="1.4"
      />
      <circle cx="49" cy="48" r="9.5" fill="#080D15" stroke="#9AA8B7" strokeWidth="1.4" />
      <circle cx="131" cy="48" r="9.5" fill="#080D15" stroke="#9AA8B7" strokeWidth="1.4" />
    </svg>
  );
}
