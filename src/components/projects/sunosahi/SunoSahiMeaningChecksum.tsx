import { useState } from 'react';
import {
  SUNOSAHI_CHECKSUM_FACTS,
  SUNOSAHI_INBOX_FORMATS,
  type SunoSahiChecksumFact,
} from '../../../data/sunosahiExperience';

interface SunoSahiMeaningChecksumProps {
  HeadingTag: 'h2' | 'h3';
}

const LANGUAGE_OPTIONS = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी (Hindi)' },
  { code: 'mr', label: 'मराठी (Marathi)' },
] as const;

const STATUS_CONNECTOR_Y: Record<number, number> = {
  0: 28,
  1: 72,
  2: 116,
  3: 160,
  4: 204,
  5: 248,
  6: 292,
  7: 336,
};

/**
 * Sections 05 & 06: Voice Inbox intake station followed by the signature
 * split-screen Meaning Checksum Semantic Verification Engine.
 */
export function SunoSahiMeaningChecksum({ HeadingTag }: SunoSahiMeaningChecksumProps) {
  const [inboxLang, setInboxLang] = useState<'en' | 'hi' | 'mr'>('en');
  const [gnaniConfiguredView, setGnaniConfiguredView] = useState<'unconfigured' | 'ready'>(
    'unconfigured',
  );
  const [selectedFactId, setSelectedFactId] = useState<string>('dosage');
  const [patternLang, setPatternLang] = useState<'en' | 'hi' | 'mr'>('en');

  const selectedFact: SunoSahiChecksumFact =
    SUNOSAHI_CHECKSUM_FACTS.find((f) => f.id === selectedFactId) ??
    SUNOSAHI_CHECKSUM_FACTS[0];

  return (
    <>
      {/* SECTION 05: VOICE INBOX — THE ENTRY POINT */}
      <section
        id="ss-inbox"
        className="ss-section"
        aria-labelledby="ss-inbox-heading"
      >
        <div className="ss-container">
          <div className="ss-section-head">
            <span className="ss-kicker">03 // VOICE INBOX — THE ENTRY POINT</span>
            <HeadingTag id="ss-inbox-heading" className="ss-section-title">
              AUDIO INTAKE &amp; HONEST SPEECH RECOGNITION
            </HeadingTag>
            <p className="ss-section-lead">
              Recordings enter through validated upload or speakerphone intake pipelines with
              strict format parsing, seekable playback controls, and transparent ASR state
              reporting via Gnani Prisma.
            </p>
          </div>

          <div className="ss-inbox-station">
            <div className="ss-inbox-station__meta">
              <div>
                <span className="ss-micro-label ss-micro-label--teal">
                  ILLUSTRATIVE INTAKE STATION // NOT LIVE RECORDING DATA
                </span>
                <h3 className="ss-inbox-station__title">
                  OPD Follow-Up Audio Intake (Illustrative Clip)
                </h3>
              </div>

              <div className="ss-lang-pills" role="group" aria-label="Select transcription language">
                {LANGUAGE_OPTIONS.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    className={`ss-chip ${inboxLang === lang.code ? 'is-active' : ''}`}
                    onClick={() => setInboxLang(lang.code)}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="ss-inbox-grid">
              {/* Left: Audio File Card + Static Waveform */}
              <div className="ss-card ss-inbox-player">
                <div className="ss-inbox-player__specs">
                  <span className="ss-spec-pill">FORMAT: WAV / 44.1 kHz</span>
                  <span className="ss-spec-pill">DURATION: 00:42</span>
                  <span className="ss-spec-pill">LIMIT: 25 MB (Multer)</span>
                </div>

                <div className="ss-static-bars" aria-hidden="true">
                  {[
                    24, 42, 68, 52, 82, 38, 60, 92, 46, 74, 58, 86, 40, 64, 78, 34, 54, 70, 48,
                    32, 62, 80, 44, 28,
                  ].map((h, i) => (
                    <span
                      key={i}
                      className={`ss-static-bar ${i < 11 ? 'is-played' : ''}`}
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>

                <div className="ss-format-strip">
                  <span className="ss-micro-label">VALIDATED AUDIO FORMATS (music-metadata)</span>
                  <div className="ss-format-pills">
                    {SUNOSAHI_INBOX_FORMATS.map((fmt) => (
                      <span key={fmt} className="ss-spec-pill">
                        {fmt}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Honest ASR State Switch + Transcript Separation */}
              <div className="ss-card ss-inbox-asr">
                <div className="ss-inbox-asr__top">
                  <span className="ss-micro-label ss-micro-label--amber">
                    GNANI PRISMA ASR STATE SIMULATION
                  </span>
                  <div className="ss-toggle-pair">
                    <button
                      type="button"
                      className={`ss-chip ${gnaniConfiguredView === 'unconfigured' ? 'is-active' : ''}`}
                      onClick={() => setGnaniConfiguredView('unconfigured')}
                    >
                      Keys Missing
                    </button>
                    <button
                      type="button"
                      className={`ss-chip ${gnaniConfiguredView === 'ready' ? 'is-active' : ''}`}
                      onClick={() => setGnaniConfiguredView('ready')}
                    >
                      API Configured
                    </button>
                  </div>
                </div>

                {gnaniConfiguredView === 'unconfigured' ? (
                  <div className="ss-honesty-box ss-honesty-box--coral">
                    <strong>Zero Pretending / Honest ASR Failure Handling</strong>
                    <p>
                      When <code>GNANI_API_KEY</code> or upstream credentials are absent in{' '}
                      <code>server/.env</code>, SunoSahi refuses to fabricate transcripts and
                      explicitly surfaces status <code>failed</code> with the upstream reason.
                    </p>
                  </div>
                ) : (
                  <div className="ss-honesty-box ss-honesty-box--teal">
                    <strong>
                      Verbatim Transcript Preserved ({inboxLang.toUpperCase()} Selector)
                    </strong>
                    <p>
                      Gnani Prisma performs acoustic speech-to-text only. Raw ASR output stays
                      strictly separated from reviewer corrections and extracted fact summaries.
                    </p>
                  </div>
                )}

                <ul className="ss-check-list">
                  <li>Backend-only secrets stored strictly on server environment</li>
                  <li>File validation via Multer middleware + music-metadata header parser</li>
                  <li>Seeking waveform player integrated for transcript audit</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06: THE MEANING CHECKSUM — SIGNATURE FEATURE */}
      <section
        id="ss-checksum"
        className="ss-section ss-checksum-section"
        aria-labelledby="ss-checksum-heading"
      >
        <div className="ss-container">
          <div className="ss-section-head">
            <span className="ss-kicker">04 // SIGNATURE FEATURE — MEANING CHECKSUM</span>
            <HeadingTag id="ss-checksum-heading" className="ss-section-title">
              THE MEANING VERIFICATION ENGINE
            </HeadingTag>
            <p className="ss-section-lead">
              Compares an original clinical instruction against a receiver&apos;s understanding
              across eight clinical dimensions—distinguishing{' '}
              <span className="ss-inline-status ss-inline-status--preserved">PRESERVED</span>,{' '}
              <span className="ss-inline-status ss-inline-status--mismatch">MISMATCH</span>,{' '}
              <span className="ss-inline-status ss-inline-status--missing">MISSING</span>, and{' '}
              <span className="ss-inline-status ss-inline-status--ambiguous">AMBIGUOUS</span>{' '}
              states. Click any row to inspect supporting evidence.
            </p>
          </div>

          <div className="ss-checksum-banner">
            <span>ILLUSTRATIVE CLINICAL COMPARISON EXAMPLE // RULE-BASED DETERMINISTIC ENGINE</span>
            <div className="ss-lang-pills" role="group" aria-label="View language pattern examples">
              {LANGUAGE_OPTIONS.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  className={`ss-chip ${patternLang === lang.code ? 'is-active' : ''}`}
                  onClick={() => setPatternLang(lang.code)}
                >
                  Pattern: {lang.label}
                </button>
              ))}
            </div>
          </div>

          {/* Dramatic Split-Screen Checksum Mechanism */}
          <div className="ss-checksum-board">
            {/* LEFT: Original Clinician Instruction */}
            <div className="ss-checksum-col ss-checksum-col--left">
              <div className="ss-checksum-col__head">
                <span className="ss-micro-label ss-micro-label--teal">
                  ORIGINAL INSTRUCTION
                </span>
                <span className="ss-micro-meta">Consultation Source</span>
              </div>

              <div className="ss-checksum-list" role="tablist" aria-label="Meaning checksum items">
                {SUNOSAHI_CHECKSUM_FACTS.map((fact) => {
                  const isSelected = fact.id === selectedFact.id;
                  return (
                    <button
                      key={fact.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      className={`ss-checksum-node ss-checksum-node--${fact.status.toLowerCase()} ${
                        isSelected ? 'is-selected' : ''
                      }`}
                      onClick={() => setSelectedFactId(fact.id)}
                    >
                      <span className="ss-checksum-node__type">{fact.entityType}</span>
                      <span className="ss-checksum-node__phrase">{fact.originalPhrase}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CENTER: Animated Semantic Verification Bridge SVG */}
            <div className="ss-checksum-bridge" aria-hidden="true">
              <svg viewBox="0 0 180 368" preserveAspectRatio="none" className="ss-bridge-svg">
                {SUNOSAHI_CHECKSUM_FACTS.map((fact, idx) => {
                  const y = STATUS_CONNECTOR_Y[idx];
                  const isSelected = fact.id === selectedFact.id;
                  const statusClass = `ss-thread ss-thread--${fact.status.toLowerCase()} ${
                    isSelected ? 'is-selected' : ''
                  }`;

                  if (fact.status === 'PRESERVED') {
                    return (
                      <g key={fact.id} className={statusClass}>
                        <path d={`M 0 ${y} C 60 ${y}, 120 ${y}, 180 ${y}`} />
                        <circle cx="90" cy={y} r={isSelected ? 6 : 4} />
                      </g>
                    );
                  }
                  if (fact.status === 'MISMATCH') {
                    return (
                      <g key={fact.id} className={statusClass}>
                        <path d={`M 0 ${y} C 50 ${y}, 74 ${y - 11}, 90 ${y}`} />
                        <path d={`M 90 ${y} C 106 ${y + 11}, 130 ${y}, 180 ${y}`} />
                        <circle cx="90" cy={y} r={isSelected ? 7 : 5} />
                      </g>
                    );
                  }
                  if (fact.status === 'MISSING') {
                    return (
                      <g key={fact.id} className={statusClass}>
                        <line x1="0" y1={y} x2="96" y2={y} />
                        <line x1="92" y1={y - 6} x2="100" y2={y + 6} strokeWidth="2" />
                        <line x1="100" y1={y - 6} x2="92" y2={y + 6} strokeWidth="2" />
                      </g>
                    );
                  }
                  return (
                    <g key={fact.id} className={statusClass}>
                      <line x1="0" y1={y} x2="180" y2={y} strokeDasharray="4 4" />
                      <circle cx="90" cy={y} r={isSelected ? 6 : 4.5} />
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* RIGHT: Receiver's Understanding */}
            <div className="ss-checksum-col ss-checksum-col--right">
              <div className="ss-checksum-col__head">
                <span className="ss-micro-label ss-micro-label--amber">
                  RECEIVER&apos;S UNDERSTANDING
                </span>
                <span className="ss-micro-meta">Patient / Relay Note</span>
              </div>

              <div className="ss-checksum-list">
                {SUNOSAHI_CHECKSUM_FACTS.map((fact) => {
                  const isSelected = fact.id === selectedFact.id;
                  return (
                    <button
                      key={fact.id}
                      type="button"
                      className={`ss-checksum-node ss-checksum-node--${fact.status.toLowerCase()} ${
                        isSelected ? 'is-selected' : ''
                      }`}
                      onClick={() => setSelectedFactId(fact.id)}
                    >
                      <span
                        className={`ss-status-badge ss-status-badge--${fact.status.toLowerCase()}`}
                      >
                        {fact.status}
                      </span>
                      <span className="ss-checksum-node__phrase">{fact.receiverPhrase}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Interactive Selected Comparison Evidence Inspector */}
          <div className="ss-checksum-inspector" role="tabpanel" aria-live="polite">
            <div className="ss-inspector-head">
              <div>
                <span className="ss-micro-label ss-micro-label--teal">
                  VERIFICATION EVIDENCE INSPECTOR // {selectedFact.entityType.toUpperCase()}
                </span>
                <h4 className="ss-inspector-title">{selectedFact.extractedValue}</h4>
              </div>
              <span
                className={`ss-status-badge ss-status-badge--${selectedFact.status.toLowerCase()}`}
              >
                {selectedFact.status}
              </span>
            </div>

            <div className="ss-inspector-grid">
              <div className="ss-inspector-cell">
                <span className="ss-micro-label">ORIGINAL PHRASE</span>
                <p>{selectedFact.originalPhrase}</p>
              </div>
              <div className="ss-inspector-cell">
                <span className="ss-micro-label">RECEIVER PHRASE</span>
                <p>{selectedFact.receiverPhrase}</p>
              </div>
              <div className="ss-inspector-cell">
                <span className="ss-micro-label">COMPARISON RESULT</span>
                <p>{selectedFact.comparisonResult}</p>
              </div>
              <div className="ss-inspector-cell">
                <span className="ss-micro-label">SUPPORTING EVIDENCE</span>
                <p>{selectedFact.supportingEvidence}</p>
              </div>
            </div>

            <div className="ss-inspector-lang-pattern">
              <span className="ss-micro-label ss-micro-label--sage">
                SUPPORTED PATTERN ({patternLang.toUpperCase()} RULE SET)
              </span>
              <p lang={patternLang}>{selectedFact.multilingualPatterns[patternLang]}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
