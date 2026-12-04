import { useState } from 'react';
import {
  NEXUS_CANDIDATE_SAMPLES,
  NEXUS_COPILOT_LOCALES,
} from '../../../data/nexusExperience';

interface NexusProvenanceCopilotProps {
  HeadingTag: 'h2' | 'h3';
}

const PROVENANCE_STEPS = [
  'SOURCE DOCUMENT',
  'EXTRACTED CANDIDATES',
  'INVESTIGATOR DECISION',
  'CONFIRMED RECORD',
  'EVIDENCE-LINKED GRAPH',
] as const;

/**
 * Sections 09 & 10:
 * - Document Intelligence & Evidence Provenance with explicit Human Review Gate
 * - Deterministic Multilingual Investigation Copilot (EN / HI / MR / UR)
 */
export function NexusProvenanceCopilot({ HeadingTag }: NexusProvenanceCopilotProps) {
  const [decisions, setDecisions] = useState<
    Record<string, 'confirmed' | 'candidate' | 'rejected'>
  >({
    'cand-1': 'confirmed',
    'cand-2': 'candidate',
    'cand-3': 'rejected',
  });
  const [copilotLang, setCopilotLang] = useState<'en' | 'hi' | 'mr' | 'ur'>('en');

  const activeCopilot =
    NEXUS_COPILOT_LOCALES.find((l) => l.code === copilotLang) ?? NEXUS_COPILOT_LOCALES[0];

  return (
    <>
      {/* SECTION 09: DOCUMENT INTELLIGENCE & EVIDENCE PROVENANCE */}
      <section
        id="nx-provenance"
        className="nx-section"
        aria-labelledby="nx-provenance-heading"
      >
        <div className="nx-container">
          <div className="nx-section-head">
            <span className="nx-kicker">07 // DOCUMENT INTELLIGENCE &amp; HUMAN REVIEW GATE</span>
            <HeadingTag id="nx-provenance-heading" className="nx-section-title">
              EXTRACTED CANDIDATES NEVER BECOME CONFIRMED FACTS SILENTLY
            </HeadingTag>
            <p className="nx-section-lead">
              NEXUS ingests PDF, TXT, and CSV records with SHA-256 duplicate upload detection and
              exact page/line/row snippet provenance. Investigators explicitly accept or reject
              extracted candidates before anything enters NetworkX analysis.
            </p>
          </div>

          <div className="nx-sequence-bar" aria-label="Document provenance lifecycle">
            {PROVENANCE_STEPS.map((step, i) => (
              <div key={step} className="nx-sequence-step">
                <span>{step}</span>
                {i < PROVENANCE_STEPS.length - 1 && <em aria-hidden="true">→</em>}
              </div>
            ))}
          </div>

          {/* Interactive Candidate vs Confirmed Gate */}
          <div className="nx-provenance-list">
            {NEXUS_CANDIDATE_SAMPLES.map((item) => {
              const decision = decisions[item.id] ?? item.defaultDecision;
              return (
                <article
                  key={item.id}
                  className={`nx-card nx-provenance-row nx-provenance-row--${decision}`}
                >
                  <div className="nx-provenance-row__source">
                    <span className="nx-micro-label nx-micro-label--cyan">
                      {item.sourceDoc} // {item.snippetRef}
                    </span>
                    <blockquote className="nx-snippet-quote">{item.snippet}</blockquote>
                  </div>

                  <div className="nx-provenance-row__candidate">
                    <span className="nx-micro-label">EXTRACTED CANDIDATE</span>
                    <strong>{item.candidateLabel}</strong>
                    <p>{item.rationale}</p>
                  </div>

                  <div className="nx-provenance-row__decision">
                    <span
                      className={`nx-status-pill ${
                        decision === 'confirmed'
                          ? 'nx-status-pill--sage'
                          : decision === 'rejected'
                          ? 'nx-status-pill--coral'
                          : 'nx-status-pill--amber'
                      }`}
                    >
                      {decision === 'confirmed'
                        ? 'IN CONFIRMED GRAPH'
                        : decision === 'rejected'
                        ? 'REJECTED (EXCLUDED)'
                        : 'CANDIDATE QUEUE ONLY'}
                    </span>

                    <div className="nx-decision-btns" role="group" aria-label="Review decision">
                      {(['confirmed', 'candidate', 'rejected'] as const).map((state) => (
                        <button
                          key={state}
                          type="button"
                          className={`nx-chip ${decision === state ? 'is-active' : ''}`}
                          onClick={() =>
                            setDecisions((prev) => ({ ...prev, [item.id]: state }))
                          }
                        >
                          {state.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 10: MULTILINGUAL INVESTIGATION COPILOT */}
      <section id="nx-copilot" className="nx-section" aria-labelledby="nx-copilot-heading">
        <div className="nx-container">
          <div className="nx-section-head">
            <span className="nx-kicker">08 // DETERMINISTIC MULTILINGUAL COPILOT</span>
            <HeadingTag id="nx-copilot-heading" className="nx-section-title">
              QUERY CONFIRMED CASE INTELLIGENCE ACROSS FOUR LANGUAGES
            </HeadingTag>
            <p className="nx-section-lead">
              Operates via deterministic intent classification and graph/evidence retrieval over
              confirmed records in English, Hindi, Marathi, and Urdu. An optional Gemini prose
              provider may re-phrase output style when configured—never originating facts.
            </p>
          </div>

          <div className="nx-copilot-frame">
            <div className="nx-copilot-frame__top">
              <div className="nx-copilot-badges">
                <span className="nx-status-pill nx-status-pill--amber">SYNTHETIC EXAMPLE</span>
                <span className="nx-spec-badge">
                  Optional Gemini Prose Provider: Inactive Unless Configured
                </span>
              </div>

              <div className="nx-copilot-langs" role="tablist" aria-label="Copilot response language">
                {NEXUS_COPILOT_LOCALES.map((loc) => (
                  <button
                    key={loc.code}
                    type="button"
                    role="tab"
                    aria-selected={copilotLang === loc.code}
                    className={`nx-chip ${copilotLang === loc.code ? 'is-active' : ''}`}
                    onClick={() => setCopilotLang(loc.code)}
                  >
                    {loc.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="nx-copilot-body" dir={activeCopilot.dir} lang={activeCopilot.code}>
              <div className="nx-copilot-question">
                <span className="nx-micro-label nx-micro-label--cyan">
                  CLASSIFIED INTENT: {activeCopilot.intent}
                </span>
                <p className="nx-copilot-question__text">&ldquo;{activeCopilot.question}&rdquo;</p>
              </div>

              <div className="nx-copilot-answer">
                <p className="nx-copilot-answer__text">{activeCopilot.answer}</p>
                <div className="nx-copilot-confidence">
                  <strong>Confidence Basis:</strong> {activeCopilot.confidenceBasis}
                </div>
              </div>

              <div className="nx-copilot-refs">
                <div>
                  <span className="nx-micro-label">VERIFIED CITATIONS</span>
                  <div className="nx-citation-row">
                    {activeCopilot.citations.map((cit) => (
                      <span key={cit} className="nx-spec-badge">
                        {cit}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="nx-micro-label">LINKED CASE RECORDS</span>
                  <div className="nx-citation-row">
                    {activeCopilot.linkedRecords.map((rec) => (
                      <span key={rec} className="nx-spec-badge">
                        {rec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
