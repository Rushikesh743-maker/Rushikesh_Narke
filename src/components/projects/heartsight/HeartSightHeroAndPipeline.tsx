import { useEffect, useState } from 'react';
import {
  HEARTSIGHT_LIVE_URL,
  HEARTSIGHT_REPO_URL,
  HEARTSIGHT_RPPG_PIPELINE,
} from '../../../data/heartSightExperience';

interface HeartSightHeroAndPipelineProps {
  isPrimaryHeading?: boolean;
}

export function HeartSightHeroAndPipeline({
  isPrimaryHeading = false,
}: HeartSightHeroAndPipelineProps) {
  const TitleTag = isPrimaryHeading ? 'h1' : 'h2';
  const [stageIdx, setStageIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setStageIdx((prev) => (prev + 1) % HEARTSIGHT_RPPG_PIPELINE.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  const activeStage = HEARTSIGHT_RPPG_PIPELINE[stageIdx];

  return (
    <>
      {/* 02. OPENING — A WINDOW INTO YOUR VITALITY */}
      <section id="hs-opening" className="hs-section hs-hero">
        <div className="hs-container hs-hero__grid">
          <div className="hs-hero__copy">
            <div className="hs-eyebrow-row">
              <span className="hs-eyebrow">VOLUME 09 // THE HUMAN VITALITY STUDIO</span>
              <span className="hs-pill hs-pill--mint">PERSONAL WELLNESS EXPLORER</span>
            </div>

            <TitleTag id="library-overlay-title" className="hs-hero__brand">
              HeartSight
            </TitleTag>

            <p className="hs-hero__headline">
              Understand your signals. Take charge of your wellbeing.
            </p>
            <p className="hs-hero__lead">
              A browser-first personal health and wellness studio uniting experimental webcam
              heart-rate &amp; respiration estimation, rule-based anatomical body mapping, local
              vitality history, and configurable wellness guidance.
            </p>

            <div className="hs-hero__actions">
              <a
                href={HEARTSIGHT_LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hs-btn hs-btn--primary"
              >
                Open Live Studio -&gt;
              </a>
              <a
                href={HEARTSIGHT_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hs-btn hs-btn--secondary"
              >
                View GitHub Repo
              </a>
            </div>

            <div className="hs-notice" role="note">
              <span className="hs-notice__dot" aria-hidden="true" />
              <span>
                Experimental browser signal estimation &amp; informational wellness toolkit—not a
                clinically validated medical device or diagnostic substitute.
              </span>
            </div>
          </div>

          <div className="hs-studio-card hs-vitality-frame">
            <div className="hs-card-head">
              <div>
                <span className="hs-kicker">HEARTBEAT SIGNAL TO WELLNESS VIEW</span>
                <p className="hs-card-sub">Illustrative Vitality Signal Composition</p>
              </div>
              <button
                type="button"
                className="hs-toggle-btn"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause pulse waveform' : 'Play pulse waveform'}
              >
                {isPlaying ? 'Pause Pulse' : 'Play Pulse'}
              </button>
            </div>

            <div className="hs-svg-box">
              <svg
                viewBox="0 0 680 280"
                className="hs-svg"
                role="img"
                aria-label="Anatomical heart geometry feeding a continuous pulse waveform into an illustrative personal wellness readout"
              >
                {/* Clean geometric anatomical heart silhouette (no cartoon styling) */}
                <g transform="translate(105, 140)">
                  <circle
                    cx="0"
                    cy="0"
                    r="62"
                    fill="#10171C"
                    stroke="rgba(233, 130, 121, 0.35)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M0 32 C-24 14, -40 -2, -32 -22 C-26 -36, -8 -36, 0 -22 C8 -36, 26 -36, 32 -22 C40 -2, 24 14, 0 32 Z"
                    fill="rgba(217, 108, 120, 0.16)"
                    stroke="#E98279"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M-6 -26 L-6 -44 M6 -26 L12 -42 M-14 -14 C-18 -2, -8 12, 0 22"
                    fill="none"
                    stroke="#91BBA7"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <text
                    x="0"
                    y="52"
                    textAnchor="middle"
                    fill="#A6B2B4"
                    fontSize="10"
                    letterSpacing="0.08em"
                  >
                    OPTICAL PULSE
                  </text>
                </g>

                {/* Travelling ECG-inspired pulse waveform transitioning to readout */}
                <path
                  d="M178 140 L236 140 L252 126 L264 140 L276 148 L292 84 L308 186 L322 140 L342 124 L356 140 L440 140"
                  fill="none"
                  stroke="#E98279"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={isPlaying ? 'hs-wave-pulse' : undefined}
                />

                {/* Right-hand Personal Wellness Readout Panel (Illustrative) */}
                <g transform="translate(450, 44)">
                  <rect
                    x="0"
                    y="0"
                    width="206"
                    height="192"
                    rx="14"
                    fill="#10171C"
                    stroke="rgba(145, 187, 167, 0.42)"
                    strokeWidth="1.5"
                  />
                  <text
                    x="18"
                    y="28"
                    fill="#91BBA7"
                    fontSize="10"
                    fontWeight="700"
                    letterSpacing="0.08em"
                  >
                    ILLUSTRATIVE VITALS VIEW
                  </text>
                  <text x="18" y="72" fill="#F3F0E9" fontSize="30" fontWeight="700">
                    72 BPM
                  </text>
                  <text x="18" y="92" fill="#A6B2B4" fontSize="11">
                    Sample Pulse Estimate (Demo)
                  </text>
                  <line x1="18" y1="112" x2="188" y2="112" stroke="rgba(166,178,180,0.2)" />
                  <text x="18" y="138" fill="#E5B56D" fontSize="13" fontWeight="600">
                    Resp: 15 brpm Est.
                  </text>
                  <text x="18" y="164" fill="#91BBA7" fontSize="13" fontWeight="600">
                    Signal Confidence: 86%
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 03. WEBCAM-BASED HEART RATE MONITORING PIPELINE */}
      <section id="hs-pipeline" className="hs-section hs-section--surface">
        <div className="hs-container">
          <div className="hs-section-head">
            <span className="hs-eyebrow">02 // WEBCAM rPPG SIGNAL EXTRACTION</span>
            <h2 className="hs-section-title">How Browser Signal Estimation Works</h2>
            <p className="hs-section-desc">
              Instead of wearing chest straps or external sensors, HeartSight samples subtle optical
              color shifts in facial pixels via webcam landmarks and frequency filtering. Select
              any stage below to inspect the experimental flow.
            </p>
          </div>

          <div className="hs-pipeline-rail" role="tablist" aria-label="Webcam rPPG signal pipeline stages">
            {HEARTSIGHT_RPPG_PIPELINE.map((stage, idx) => {
              const isSelected = idx === stageIdx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`hs-pipeline-node ${isSelected ? 'is-active' : ''}`}
                  onClick={() => {
                    setIsPlaying(false);
                    setStageIdx(idx);
                  }}
                >
                  <span className="hs-pipeline-step">{stage.step}</span>
                  <strong>{stage.label}</strong>
                  <small>{stage.techTag}</small>
                </button>
              );
            })}
          </div>

          <div className="hs-pipeline-stage" role="tabpanel" aria-live="polite">
            <div className="hs-pipeline-copy">
              <div className="hs-card-head">
                <span className="hs-kicker">
                  STAGE {activeStage.step} // {activeStage.techTag}
                </span>
                <span className="hs-pill hs-pill--coral">Experimental Non-Clinical Feature</span>
              </div>
              <h3 className="hs-pipeline-title">{activeStage.label}</h3>
              <p className="hs-pipeline-desc">{activeStage.summary}</p>
              <p className="hs-signal-badge">{activeStage.signalNote}</p>
            </div>

            <div className="hs-svg-box">
              <svg
                viewBox="0 0 420 170"
                className="hs-svg"
                role="img"
                aria-label="Illustrative RGB green-channel waveform extracted from forehead ROI"
              >
                <rect x="0" y="0" width="420" height="170" rx="10" fill="#10171C" />
                <text x="16" y="24" fill="#A6B2B4" fontSize="10" letterSpacing="0.08em">
                  ILLUSTRATIVE RGB PULSATILE TRACE (GREEN CHANNEL FOCUS)
                </text>
                {/* Faint grid */}
                <line x1="16" y1="88" x2="404" y2="88" stroke="rgba(166,178,180,0.16)" strokeDasharray="4 4" />
                {/* Red / Blue noisy channels */}
                <path
                  d="M16 96 Q 60 88, 104 94 T 192 90 T 280 95 T 368 91 L 404 93"
                  fill="none"
                  stroke="rgba(233,130,121,0.32)"
                  strokeWidth="1.4"
                />
                {/* Dominant green pulsatile peak curve */}
                <path
                  d="M16 92 C 36 92, 44 52, 62 52 C 78 52, 86 122, 102 122 C 118 122, 128 54, 146 54 C 164 54, 174 120, 190 120 C 208 120, 218 52, 236 52 C 254 52, 264 122, 282 122 C 300 122, 310 54, 328 54 C 346 54, 356 118, 374 118 C 386 118, 396 86, 404 86"
                  fill="none"
                  stroke="#91BBA7"
                  strokeWidth="2.4"
                />
                <text x="16" y="152" fill="#91BBA7" fontSize="10">
                  Illustrative Simulation · Lighting, skin motion &amp; camera FPS affect real readings
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
