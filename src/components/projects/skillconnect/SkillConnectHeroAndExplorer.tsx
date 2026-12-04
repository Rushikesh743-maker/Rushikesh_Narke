import { useEffect, useState } from 'react';
import {
  SKILLCONNECT_CAREER_STREAMS,
  SKILLCONNECT_DIRECTION_PATHS,
  SKILLCONNECT_LIVE_URL,
  SKILLCONNECT_REPO_URL,
} from '../../../data/skillConnectExperience';

interface SkillConnectHeroAndExplorerProps {
  isPrimaryHeading?: boolean;
}

const WAYPOINT_Y = [54, 117, 180, 243, 306];

export function SkillConnectHeroAndExplorer({
  isPrimaryHeading = false,
}: SkillConnectHeroAndExplorerProps) {
  const TitleTag = isPrimaryHeading ? 'h1' : 'h2';
  const [activePathIdx, setActivePathIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [selectedStreamId, setSelectedStreamId] = useState<'science' | 'commerce' | 'arts'>(
    'science',
  );
  const [selectedCity, setSelectedCity] = useState<string>('Pune');

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setActivePathIdx((prev) => (prev + 1) % SKILLCONNECT_DIRECTION_PATHS.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  const activeNode = SKILLCONNECT_DIRECTION_PATHS[activePathIdx];
  const activeStream =
    SKILLCONNECT_CAREER_STREAMS.find((s) => s.id === selectedStreamId) ??
    SKILLCONNECT_CAREER_STREAMS[0];
  const activeCityData =
    activeStream.collegesByCity.find((c) => c.city === selectedCity) ??
    activeStream.collegesByCity[0];

  return (
    <>
      {/* 03. OPENING — FIND YOUR DIRECTION */}
      <section id="sc-opening" className="sc-section sc-hero">
        <div className="sc-container sc-hero__grid">
          <div className="sc-hero__copy">
            <div className="sc-eyebrow-row">
              <span className="sc-eyebrow">VOLUME 08 // THE CAREER LAUNCH STUDIO</span>
              <span className="sc-pill sc-pill--blue">FIND YOUR DIRECTION</span>
            </div>

            <TitleTag id="library-overlay-title" className="sc-hero__brand">
              SkillConnect
            </TitleTag>

            <p className="sc-hero__headline">Your potential deserves a direction.</p>
            <p className="sc-hero__lead">
              Discover what you&apos;re good at, build the skills that matter, and turn your
              ambition into a career plan.
            </p>

            <div className="sc-hero__actions">
              <a
                href={SKILLCONNECT_LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="sc-btn sc-btn--primary"
              >
                Open Live Studio -&gt;
              </a>
              <a
                href={SKILLCONNECT_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="sc-btn sc-btn--secondary"
              >
                View GitHub Repo
              </a>
            </div>

            <p className="sc-scope-note">
              Co-built student career-guidance platform pairing curated Science/Commerce/Arts
              explorer content, five skill tracks, browser-stored roadmaps, rule-based resume
              completeness scoring, Supabase dashboard categories, and service-dependent AI tools.
            </p>
          </div>

          <div className="sc-studio-card">
            <div className="sc-card-head">
              <div>
                <span className="sc-kicker">CAREER DECISION NETWORK</span>
                <p className="sc-card-subhead">
                  {activeNode.step} // {activeNode.label}
                </p>
              </div>
              <button
                type="button"
                className="sc-toggle-btn"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause direction paths' : 'Play direction paths'}
              >
                {isPlaying ? 'Pause Paths' : 'Play Paths'}
              </button>
            </div>

            <div className="sc-svg-frame">
              <svg
                viewBox="0 0 760 360"
                className="sc-svg"
                role="img"
                aria-label="Student at center connected through five career launch paths converging into a career-ready profile"
              >
                {SKILLCONNECT_DIRECTION_PATHS.map((node, idx) => {
                  const y = WAYPOINT_Y[idx];
                  const isActive = idx === activePathIdx;
                  const strokeColor = isActive ? '#70A7F7' : 'rgba(167, 178, 193, 0.25)';

                  return (
                    <g key={node.id}>
                      <path
                        d={`M 148 180 C 225 180, 235 ${y}, 300 ${y} L 478 ${y} C 542 ${y}, 555 180, 614 180`}
                        fill="none"
                        stroke={strokeColor}
                        strokeWidth={isActive ? 2.8 : 1.4}
                        className={isActive && isPlaying ? 'sc-path-pulse' : undefined}
                      />
                      <rect
                        x="300"
                        y={y - 18}
                        width="178"
                        height="36"
                        rx="9"
                        fill={isActive ? '#202E40' : '#172233'}
                        stroke={isActive ? '#65C8D0' : 'rgba(167, 178, 193, 0.3)'}
                        strokeWidth={isActive ? 1.8 : 1.1}
                      />
                      <text
                        x="389"
                        y={y + 4}
                        textAnchor="middle"
                        fill={isActive ? '#F2F4F7' : '#A7B2C1'}
                        fontSize="12"
                        fontWeight="600"
                      >
                        {node.step} · {node.label}
                      </text>
                    </g>
                  );
                })}

                {/* Student Node */}
                <g transform="translate(82, 180)">
                  <rect
                    x="-66"
                    y="-34"
                    width="132"
                    height="68"
                    rx="14"
                    fill="#172233"
                    stroke="#70A7F7"
                    strokeWidth="2"
                  />
                  <text
                    x="0"
                    y="-4"
                    textAnchor="middle"
                    fill="#F2F4F7"
                    fontSize="13"
                    fontWeight="700"
                    letterSpacing="0.06em"
                  >
                    STUDENT
                  </text>
                  <text x="0" y="15" textAnchor="middle" fill="#65C8D0" fontSize="11">
                    Curiosity &amp; Goals
                  </text>
                </g>

                {/* Convergence Node */}
                <g transform="translate(678, 180)">
                  <rect
                    x="-66"
                    y="-38"
                    width="132"
                    height="76"
                    rx="14"
                    fill="#202E40"
                    stroke="#B4D58A"
                    strokeWidth="2"
                  />
                  <text
                    x="0"
                    y="-8"
                    textAnchor="middle"
                    fill="#B4D58A"
                    fontSize="11"
                    fontWeight="700"
                    letterSpacing="0.06em"
                  >
                    CAREER-READY
                  </text>
                  <text
                    x="0"
                    y="10"
                    textAnchor="middle"
                    fill="#F2F4F7"
                    fontSize="13"
                    fontWeight="700"
                  >
                    PROFILE
                  </text>
                </g>
              </svg>
            </div>

            <div className="sc-readout-box" aria-live="polite">
              <div className="sc-readout-top">
                <span className="sc-pill sc-pill--cyan">{activeNode.outcomeTag}</span>
                <span className="sc-readout-step">Path {activeNode.step} of 05</span>
              </div>
              <p className="sc-readout-text">{activeNode.summary}</p>
            </div>

            <div className="sc-step-tabs" role="tablist" aria-label="Career direction paths">
              {SKILLCONNECT_DIRECTION_PATHS.map((node, idx) => (
                <button
                  key={node.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activePathIdx}
                  className={`sc-step-chip ${idx === activePathIdx ? 'is-active' : ''}`}
                  onClick={() => {
                    setIsPlaying(false);
                    setActivePathIdx(idx);
                  }}
                >
                  {node.step}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04. CAREER PATH EXPLORER — EXPLORE POSSIBILITIES */}
      <section id="sc-explorer" className="sc-section sc-section--navy">
        <div className="sc-container">
          <div className="sc-section-head sc-section-head--split">
            <div>
              <span className="sc-eyebrow">02 // EXPLORE POSSIBILITIES</span>
              <h2 className="sc-section-title">Career Path Explorer &amp; College Discovery</h2>
              <p className="sc-section-desc">
                Explore curated career branches across Science, Commerce, and Arts streams, inspect
                qualification tracks and target skills, and filter colleges by city.
              </p>
            </div>

            <div className="sc-stream-pills" role="tablist" aria-label="Academic stream pathways">
              {SKILLCONNECT_CAREER_STREAMS.map((stream) => (
                <button
                  key={stream.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedStreamId === stream.id}
                  className={`sc-stream-btn ${selectedStreamId === stream.id ? 'is-active' : ''}`}
                  style={
                    selectedStreamId === stream.id
                      ? { borderColor: stream.accentHex, color: stream.accentHex }
                      : undefined
                  }
                  onClick={() => setSelectedStreamId(stream.id)}
                >
                  {stream.name}
                </button>
              ))}
            </div>
          </div>

          <div className="sc-explorer-grid">
            <div className="sc-studio-card">
              <div className="sc-card-head">
                <span className="sc-kicker">CURATED STREAM BRANCHES // {activeStream.name}</span>
                <span className="sc-pill sc-pill--lime">Static Curated Map</span>
              </div>
              <p className="sc-stream-overview">{activeStream.overview}</p>

              <div className="sc-career-branches">
                {activeStream.careers.map((career, idx) => (
                  <div key={career.title} className="sc-branch-row">
                    <div className="sc-branch-node">
                      <span
                        className="sc-branch-num"
                        style={{ background: activeStream.accentHex }}
                      >
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="sc-branch-title">{career.title}</h3>
                        <p className="sc-branch-qual">Qualification: {career.qualification}</p>
                      </div>
                    </div>
                    <div className="sc-tag-row">
                      {career.keySkills.map((sk) => (
                        <span key={sk} className="sc-tag">
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <aside className="sc-studio-card sc-college-panel">
              <div className="sc-card-head">
                <span className="sc-kicker">LOCATION-BASED COLLEGE DISCOVERY</span>
                <span className="sc-pill sc-pill--cyan">City Filter</span>
              </div>

              <div className="sc-city-switch" role="group" aria-label="Filter colleges by city">
                {activeStream.collegesByCity.map((c) => (
                  <button
                    key={c.city}
                    type="button"
                    aria-pressed={selectedCity === c.city}
                    className={`sc-city-btn ${selectedCity === c.city ? 'is-active' : ''}`}
                    onClick={() => setSelectedCity(c.city)}
                  >
                    {c.city}
                  </button>
                ))}
              </div>

              <div className="sc-college-result">
                <p className="sc-college-focus">
                  {activeStream.name} Track in <strong>{activeCityData.city}</strong> ·{' '}
                  {activeCityData.focus}
                </p>
                <ul className="sc-college-list">
                  {activeCityData.sampleInstitutions.map((inst) => (
                    <li key={inst}>{inst}</li>
                  ))}
                </ul>
              </div>

              <p className="sc-disclaimer">
                Curated educational reference lists—not live seat availability or guaranteed
                admission placement.
              </p>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
