import { useEffect, useState } from 'react';
import { SUNOSAHI_HERO_SEQUENCE } from '../../../data/sunosahiExperience';

interface SunoSahiWaveHeroProps {
  activeStageIndex?: number;
}

/**
 * Organic waveform-to-meaning centerpiece. Visually demonstrates voice transforming
 * across 5 stages (Voice -> Transcript -> Highlighted Facts -> Meaning Verification -> Memory)
 * without audio playback, honoring prefers-reduced-motion.
 */
export function SunoSahiWaveHero(_props: SunoSahiWaveHeroProps) {
  const [stageIdx, setStageIdx] = useState<number>(0);
  const [autoCycle, setAutoCycle] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!autoCycle) return undefined;
    const timer = window.setInterval(() => {
      setStageIdx((prev) => (prev + 1) % SUNOSAHI_HERO_SEQUENCE.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [autoCycle]);

  const activeStage = SUNOSAHI_HERO_SEQUENCE[stageIdx];

  return (
    <div className="ss-wave-stage" aria-label="Voice to Meaning interactive progression">
      <div className="ss-wave-stage__head">
        <span className="ss-micro-label ss-micro-label--teal">
          LIVING ARCHIVE MONITOR // {activeStage.step} OF 05
        </span>
        <button
          type="button"
          className="ss-cycle-toggle"
          onClick={() => setAutoCycle((prev) => !prev)}
          aria-pressed={autoCycle}
        >
          {autoCycle ? 'Pause progression' : 'Auto-advance'}
        </button>
      </div>

      {/* Organic flowing acoustic SVG layers */}
      <div className="ss-waveform-box" data-stage={activeStage.id}>
        <svg
          className="ss-waveform-svg"
          viewBox="0 0 620 148"
          role="img"
          aria-label="Acoustic waveform resolving into structured communication memory"
        >
          <defs>
            <linearGradient id="ssWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9BB9A2" stopOpacity="0.35" />
              <stop offset="48%" stopColor="#67C5B7" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#D9A96C" stopOpacity="0.85" />
            </linearGradient>
          </defs>

          {/* Subtle horizontal center hairline */}
          <line
            x1="18"
            y1="74"
            x2="602"
            y2="74"
            stroke="rgba(168, 173, 162, 0.22)"
            strokeDasharray="4 6"
          />

          {/* Whisper secondary ribbon */}
          <path
            className="ss-wave-path ss-wave-path--secondary"
            d="M 20 74 C 72 44, 108 104, 158 72 C 208 40, 244 108, 294 74 C 344 42, 386 106, 438 74 C 488 46, 534 98, 600 74"
            fill="none"
            stroke="rgba(155, 185, 162, 0.36)"
            strokeWidth="1.5"
          />

          {/* Primary voice wave */}
          <path
            className="ss-wave-path ss-wave-path--primary"
            d="M 20 74 C 52 24, 88 126, 124 74 C 158 24, 194 128, 228 74 C 266 18, 304 130, 344 74 C 384 22, 424 122, 464 74 C 504 34, 550 108, 600 74"
            fill="none"
            stroke="url(#ssWaveGrad)"
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          {/* Anchored semantic markers appearing along the trajectory */}
          <g className={`ss-wave-nodes ${stageIdx >= 2 ? 'is-visible' : ''}`}>
            <circle cx="124" cy="74" r="5" fill="#67C5B7" />
            <text x="124" y="132" textAnchor="middle" className="ss-wave-node-label">
              Amoxicillin
            </text>

            <circle cx="228" cy="74" r="5" fill="#D9A96C" />
            <text x="228" y="24" textAnchor="middle" className="ss-wave-node-label">
              500mg
            </text>

            <circle cx="344" cy="74" r="5" fill="#67C5B7" />
            <text x="344" y="132" textAnchor="middle" className="ss-wave-node-label">
              After Meals
            </text>

            <circle cx="464" cy="74" r="5" fill="#D98578" />
            <text x="464" y="24" textAnchor="middle" className="ss-wave-node-label">
              5 Days Caution
            </text>
          </g>
        </svg>
      </div>

      {/* Progressive Morph Resolution Card */}
      <div className="ss-morph-card" aria-live="polite">
        {stageIdx === 0 && (
          <div className="ss-morph-layer">
            <span className="ss-micro-label ss-micro-label--sage">
              01 // CAPTURED SPOKEN WAVEFORM
            </span>
            <p className="ss-morph-quote">
              Illustrative spoken clinical audio enters SunoSahi preserving duration, container
              metadata, and acoustic boundaries without autoplaying sound.
            </p>
          </div>
        )}

        {stageIdx === 1 && (
          <div className="ss-morph-layer">
            <span className="ss-micro-label ss-micro-label--teal">
              02 // VERBATIM ASR TRANSCRIPT (SEPARATED FROM SUMMARY)
            </span>
            <p className="ss-morph-transcript">
              [00:08] Speaker 1 (Unverified): &ldquo;Start Amoxicillin 500mg twice daily strictly
              after meals for five days. Do not discontinue early if fever settles.&rdquo;
            </p>
          </div>
        )}

        {stageIdx === 2 && (
          <div className="ss-morph-layer">
            <span className="ss-micro-label ss-micro-label--teal">
              03 // DETERMINISTIC HIGHLIGHTED FACTS
            </span>
            <p className="ss-morph-transcript">
              Start{' '}
              <mark className="ss-mark ss-mark--teal">Amoxicillin</mark>{' '}
              <mark className="ss-mark ss-mark--amber">500mg</mark>{' '}
              <mark className="ss-mark ss-mark--teal">twice daily after meals</mark> for{' '}
              <mark className="ss-mark ss-mark--teal">5 days</mark>.{' '}
              <mark className="ss-mark ss-mark--coral">Do not discontinue early</mark>.
            </p>
          </div>
        )}

        {stageIdx === 3 && (
          <div className="ss-morph-layer">
            <span className="ss-micro-label ss-micro-label--amber">
              04 // MEANING CHECKSUM VERIFICATION
            </span>
            <div className="ss-morph-pills">
              <span className="ss-pill ss-pill--preserved">Medication: PRESERVED</span>
              <span className="ss-pill ss-pill--mismatch">Dosage (250mg vs 500mg): MISMATCH</span>
              <span className="ss-pill ss-pill--missing">Early-Stop Caution: MISSING</span>
              <span className="ss-pill ss-pill--ambiguous">Meal Timing: AMBIGUOUS</span>
            </div>
          </div>
        )}

        {stageIdx === 4 && (
          <div className="ss-morph-layer">
            <span className="ss-micro-label ss-micro-label--sage">
              05 // STRUCTURED CONVERSATION MEMORY RECORD
            </span>
            <p className="ss-morph-transcript">
              Consent-indexed memory node saved with quote evidence, redaction filtering, and
              selective Family Connect readiness.
            </p>
          </div>
        )}
      </div>

      {/* Stage Step Scrubber */}
      <div className="ss-stage-tabs" role="tablist" aria-label="Waveform transformation stages">
        {SUNOSAHI_HERO_SEQUENCE.map((stage, idx) => {
          const active = idx === stageIdx;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`ss-stage-tab ${active ? 'is-active' : ''}`}
              onClick={() => {
                setAutoCycle(false);
                setStageIdx(idx);
              }}
            >
              <span className="ss-stage-tab__step">{stage.step}</span>
              <span className="ss-stage-tab__label">{stage.label}</span>
            </button>
          );
        })}
      </div>

      <p className="ss-stage-caption">
        <strong>{activeStage.caption}:</strong> {activeStage.detail}
      </p>
    </div>
  );
}
