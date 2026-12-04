import { type CSSProperties, useState } from 'react';
import {
  COSMIC_EXPLORER_LIVE_URL,
  COSMIC_EXPLORER_REPO_URL,
  SOLAR_SYSTEM_PLANETS,
} from '../../../data/cosmicExplorerExperience';

interface CosmicSolarSystemHeroProps {
  isPrimaryHeading?: boolean;
}

const STARFIELD_COORDS = [
  [-235, -210, 1.3],
  [-195, -145, 0.9],
  [-110, -238, 1.4],
  [35, -242, 1.1],
  [168, -218, 1.5],
  [230, -142, 1.0],
  [248, 22, 1.3],
  [222, 168, 1.2],
  [136, 232, 0.9],
  [-28, 248, 1.4],
  [-178, 214, 1.1],
  [-244, 118, 1.2],
  [-252, -48, 0.9],
  [92, -168, 0.8],
  [-146, 98, 0.8],
] as const;

export function CosmicSolarSystemHero({
  isPrimaryHeading = false,
}: CosmicSolarSystemHeroProps) {
  const TitleTag = isPrimaryHeading ? 'h1' : 'h2';
  const [selectedPlanetId, setSelectedPlanetId] = useState<string>('saturn');
  const [isOrbiting, setIsOrbiting] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const activePlanet =
    SOLAR_SYSTEM_PLANETS.find((p) => p.id === selectedPlanetId) ?? SOLAR_SYSTEM_PLANETS[2];

  return (
    <section id="ce-opening" className="ce-section ce-hero">
      <div className="ce-container">
        {/* Top Banner */}
        <div className="ce-hero__header">
          <div>
            <div className="ce-eyebrow-row">
              <span className="ce-eyebrow">VOLUME 10 // THE ORBITAL OBSERVATORY</span>
              <span className="ce-pill ce-pill--gold">A JOURNEY THROUGH OUR SOLAR SYSTEM</span>
            </div>

            <TitleTag id="library-overlay-title" className="ce-hero__title">
              COSMIC EXPLORER
            </TitleTag>

            <p className="ce-hero__lead">
              Click any planet orbiting the central Sun below to inspect orbital mechanics, moons,
              atmospheric composition, and astronomical observations.
            </p>
          </div>

          <div className="ce-hero__actions">
            <a
              href={COSMIC_EXPLORER_LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ce-btn ce-btn--primary"
            >
              Launch Live Observatory -&gt;
            </a>
            <a
              href={COSMIC_EXPLORER_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ce-btn ce-btn--secondary"
            >
              View GitHub Repo
            </a>
          </div>
        </div>

        {/* Main Observatory Orrery + Planetary Detail Console */}
        <div className="ce-observatory-grid">
          <div className="ce-orrery-panel">
            <div className="ce-panel-head">
              <div>
                <span className="ce-kicker">HELIOCENTRIC ORRERY VIEW</span>
                <p className="ce-panel-sub">Select a celestial body on its orbital ring</p>
              </div>
              <button
                type="button"
                className="ce-toggle-btn"
                onClick={() => setIsOrbiting((prev) => !prev)}
                aria-label={isOrbiting ? 'Pause orbital motion' : 'Play orbital motion'}
              >
                {isOrbiting ? 'Pause Orbits' : 'Resume Orbits'}
              </button>
            </div>

            <div className="ce-orrery-canvas">
              <svg
                viewBox="-275 -275 550 550"
                className="ce-orrery-svg"
                role="img"
                aria-label="Interactive Solar System orrery showing the central Sun and all eight orbiting planets including Saturn with rings"
              >
                <defs>
                  <radialGradient id="ceSunGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#F8D889" />
                    <stop offset="52%" stopColor="#E8B967" />
                    <stop offset="100%" stopColor="rgba(232, 185, 103, 0)" />
                  </radialGradient>
                </defs>

                {/* Subtle Starfield */}
                {STARFIELD_COORDS.map(([sx, sy, sr], idx) => (
                  <circle
                    key={`star-${idx}`}
                    cx={sx}
                    cy={sy}
                    r={sr}
                    fill="#EDF2F7"
                    opacity={0.45}
                  />
                ))}

                {/* Central Sun */}
                <circle cx="0" cy="0" r="34" fill="url(#ceSunGlow)" opacity="0.32" />
                <circle cx="0" cy="0" r="22" fill="#E8B967" stroke="#F8E2AF" strokeWidth="1.5" />
                <text
                  x="0"
                  y="3"
                  textAnchor="middle"
                  fill="#080D18"
                  fontSize="8.5"
                  fontWeight="800"
                  letterSpacing="0.06em"
                >
                  SUN
                </text>

                {/* Orbital Rings & 8 Clickable Planets */}
                {SOLAR_SYSTEM_PLANETS.map((planet) => {
                  const isSelected = planet.id === activePlanet.id;
                  return (
                    <g key={planet.id}>
                      <circle
                        cx="0"
                        cy="0"
                        r={planet.orbitRadiusPx}
                        fill="none"
                        stroke={
                          isSelected
                            ? 'rgba(102, 201, 232, 0.52)'
                            : 'rgba(168, 181, 199, 0.16)'
                        }
                        strokeWidth={isSelected ? 1.5 : 1}
                        strokeDasharray={isSelected ? undefined : '2 4'}
                      />

                      <g
                        className="ce-orbit-rotator"
                        style={
                          {
                            '--ce-start-deg': `${planet.startAngleDeg}deg`,
                            animationDuration: `${planet.orbitDurationSec}s`,
                            animationPlayState: isOrbiting ? 'running' : 'paused',
                          } as CSSProperties
                        }
                      >
                        <g
                          transform={`translate(${planet.orbitRadiusPx}, 0)`}
                          style={{ cursor: 'pointer' }}
                          onClick={() => setSelectedPlanetId(planet.id)}
                          role="button"
                          tabIndex={0}
                          aria-label={`Inspect ${planet.name}`}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setSelectedPlanetId(planet.id);
                            }
                          }}
                        >
                          {/* Invisible hit target */}
                          <circle r={Math.max(18, planet.planetSizePx + 8)} fill="transparent" />

                          {/* Selection reticle */}
                          {isSelected && (
                            <circle
                              r={planet.planetSizePx + 6}
                              fill="none"
                              stroke="#66C9E8"
                              strokeWidth="1.6"
                              strokeDasharray="3 2"
                            />
                          )}

                          {/* Saturn Ring System */}
                          {planet.hasRings && (
                            <ellipse
                              cx="0"
                              cy="0"
                              rx={planet.planetSizePx + 10}
                              ry={planet.planetSizePx * 0.44}
                              transform="rotate(-24)"
                              fill="none"
                              stroke="#EDF2F7"
                              strokeWidth="2.2"
                              opacity="0.78"
                            />
                          )}

                          {/* Stylized Planet Sphere */}
                          <circle
                            r={planet.planetSizePx * 0.65}
                            fill={planet.colorHex}
                            stroke={isSelected ? '#EDF2F7' : 'rgba(8, 13, 24, 0.55)'}
                            strokeWidth={isSelected ? 1.4 : 0.8}
                          />
                        </g>
                      </g>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="ce-planet-bar" role="tablist" aria-label="Select Solar System planet">
              {SOLAR_SYSTEM_PLANETS.map((planet) => (
                <button
                  key={planet.id}
                  type="button"
                  role="tab"
                  aria-selected={planet.id === activePlanet.id}
                  className={`ce-planet-pill ${
                    planet.id === activePlanet.id ? 'is-active' : ''
                  }`}
                  onClick={() => setSelectedPlanetId(planet.id)}
                >
                  <i style={{ background: planet.colorHex }} aria-hidden="true" />
                  <span>{planet.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Astronomical Telemetry Inspector */}
          <aside className="ce-inspector-panel" role="tabpanel" aria-live="polite">
            <div className="ce-panel-head">
              <div>
                <span className="ce-kicker">{activePlanet.classification}</span>
                <h2 className="ce-planet-name">{activePlanet.name}</h2>
              </div>
              {activePlanet.hasRings ? (
                <span className="ce-pill ce-pill--gold">Ring System Present</span>
              ) : (
                <span className="ce-pill ce-pill--cyan">Solar Orbit Body</span>
              )}
            </div>

            <div className="ce-telemetry-grid">
              <div className="ce-telemetry-cell">
                <small>Distance from Sun</small>
                <strong>{activePlanet.distanceFromSun}</strong>
              </div>
              <div className="ce-telemetry-cell">
                <small>Equatorial Diameter</small>
                <strong>{activePlanet.diameter}</strong>
              </div>
              <div className="ce-telemetry-cell">
                <small>Known Moons</small>
                <strong>{activePlanet.moons}</strong>
              </div>
              <div className="ce-telemetry-cell">
                <small>Orbital Period</small>
                <strong>{activePlanet.orbitalPeriod}</strong>
              </div>
              <div className="ce-telemetry-cell">
                <small>Day Length</small>
                <strong>{activePlanet.dayLength}</strong>
              </div>
              <div className="ce-telemetry-cell">
                <small>Atmosphere</small>
                <strong>{activePlanet.atmosphere}</strong>
              </div>
            </div>

            <div className="ce-fact-callout">
              <span className="ce-kicker">OBSERVATORY NOTES</span>
              <p>{activePlanet.interestingFact}</p>
            </div>

            <p className="ce-honesty-note">
              Stylized orbital geometry (React Three Fiber &amp; Three.js in live app)—uses clean
              celestial colors and Saturn rings rather than photorealistic planetary surface maps.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
