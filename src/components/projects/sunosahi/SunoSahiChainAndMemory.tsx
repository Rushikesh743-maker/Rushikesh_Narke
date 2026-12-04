import { useState } from 'react';
import {
  SUNOSAHI_ASK_RESPONSES,
  SUNOSAHI_MEANING_CHAIN_NODES,
  SUNOSAHI_MEMORY_RECORDS,
} from '../../../data/sunosahiExperience';

interface SunoSahiChainAndMemoryProps {
  HeadingTag: 'h2' | 'h3';
}

/**
 * Sections 07, 08, 09:
 * - Multi-hop Meaning Chain (DOCTOR -> CHARGE NURSE -> DUTY ATTENDANT -> PATIENT)
 * - Living Conversation Memory Archive (consent-aware, de-duplicated, secret-filtered)
 * - Ask SunoSahi conversational evidence interface (EN / HI / MR)
 */
export function SunoSahiChainAndMemory({ HeadingTag }: SunoSahiChainAndMemoryProps) {
  const [selectedChainId, setSelectedChainId] = useState<string>('chain-doctor');
  const [selectedMemoryId, setSelectedMemoryId] = useState<string>('mem-med');
  const [askLang, setAskLang] = useState<'en' | 'hi' | 'mr'>('en');
  const [askEvidenceOpen, setAskEvidenceOpen] = useState<boolean>(true);
  const [askQueryMode, setAskQueryMode] = useState<'text' | 'voice'>('text');

  const selectedChain =
    SUNOSAHI_MEANING_CHAIN_NODES.find((n) => n.id === selectedChainId) ??
    SUNOSAHI_MEANING_CHAIN_NODES[0];

  const selectedMemory =
    SUNOSAHI_MEMORY_RECORDS.find((m) => m.id === selectedMemoryId) ??
    SUNOSAHI_MEMORY_RECORDS[0];

  const activeAsk =
    SUNOSAHI_ASK_RESPONSES.find((a) => a.lang === askLang) ??
    SUNOSAHI_ASK_RESPONSES[0];

  return (
    <>
      {/* SECTION 07: MEANING CHAIN — FOLLOW THE INSTRUCTION */}
      <section id="ss-chain" className="ss-section" aria-labelledby="ss-chain-heading">
        <div className="ss-container">
          <div className="ss-section-head">
            <span className="ss-kicker">05 // MEANING CHAIN — HANDOVER AUDIT TRAIL</span>
            <HeadingTag id="ss-chain-heading" className="ss-section-title">
              FOLLOW AN INSTRUCTION ACROSS COMMUNICATION STAGES
            </HeadingTag>
            <p className="ss-section-lead">
              Traces how key instructions travel from Doctor → Charge Nurse → Duty Attendant →
              Patient. Select any handover node to inspect what held firm, what dropped, and its
              anchor back to the source recording.
            </p>
          </div>

          <div className="ss-honesty-note">
            <span>
              <strong>ILLUSTRATIVE HANDOVER EXAMPLE:</strong> Not a live patient case. Voice
              acoustics alone do not verify human speaker identity; speaker labels stay unverified
              unless explicitly attested.
            </span>
          </div>

          {/* Horizontal curved connected handover path */}
          <div className="ss-chain-rail">
            <svg
              className="ss-chain-curve"
              viewBox="0 0 920 68"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M 70 36 Q 230 8, 340 36 T 590 36 T 850 36"
                fill="none"
                stroke="rgba(103, 197, 183, 0.38)"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
            </svg>

            <div className="ss-chain-nodes" role="tablist" aria-label="Meaning chain stages">
              {SUNOSAHI_MEANING_CHAIN_NODES.map((node) => {
                const isSelected = node.id === selectedChain.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`ss-chain-node ss-chain-node--${node.tone} ${
                      isSelected ? 'is-selected' : ''
                    }`}
                    onClick={() => setSelectedChainId(node.id)}
                  >
                    <span className="ss-chain-node__step">{node.step}</span>
                    <span className="ss-chain-node__role">{node.role}</span>
                    <span className="ss-chain-node__label">{node.handoffLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Handover Detail Card */}
          <div className="ss-chain-detail" role="tabpanel" aria-live="polite">
            <div className="ss-chain-detail__top">
              <div>
                <span className="ss-micro-label ss-micro-label--teal">
                  {selectedChain.step} // {selectedChain.role.toUpperCase()}
                </span>
                <h3 className="ss-chain-detail__title">{selectedChain.handoffLabel}</h3>
              </div>
              <span className="ss-spec-pill">{selectedChain.traceAnchor}</span>
            </div>

            <blockquote className="ss-chain-quote">
              &ldquo;{selectedChain.instructionReceived}&rdquo;
            </blockquote>

            <div className="ss-chain-diff-grid">
              <div className="ss-card">
                <span className="ss-micro-label ss-micro-label--teal">
                  PRESERVED INFORMATION
                </span>
                <ul className="ss-bullet-list">
                  {selectedChain.preservedItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="ss-card">
                <span className="ss-micro-label ss-micro-label--amber">
                  CHANGED / MISSING AT THIS STAGE
                </span>
                <ul className="ss-bullet-list">
                  {selectedChain.changedOrMissing.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08 & 09: LIVING MEMORY ARCHIVE & ASK SUNOSAHI */}
      <section id="ss-memory" className="ss-section" aria-labelledby="ss-memory-heading">
        <div className="ss-container">
          <div className="ss-section-head">
            <span className="ss-kicker">06 // CONVERSATION MEMORY &amp; ASK SUNOSAHI</span>
            <HeadingTag id="ss-memory-heading" className="ss-section-title">
              INFORMATION THAT CAN BE FOUND AGAIN
            </HeadingTag>
            <p className="ss-section-lead">
              Useful facts are indexed with explicit consent, secret filtering (OTP, PIN, password,
              CVV redaction), de-duplication, and direct quote anchors — never buried inside one
              unsearchable blob.
            </p>
          </div>

          <div className="ss-memory-layout">
            {/* Memory Entries Grid */}
            <div className="ss-memory-archive">
              <div className="ss-memory-archive__head">
                <span className="ss-micro-label ss-micro-label--sage">
                  CONSENT-AWARE MEMORY ARCHIVE (ILLUSTRATIVE ENTRIES)
                </span>
                <span className="ss-spec-pill">Cross-Conversation Retrieval</span>
              </div>

              <div className="ss-memory-cards">
                {SUNOSAHI_MEMORY_RECORDS.map((rec) => {
                  const isActive = rec.id === selectedMemory.id;
                  const isRelated = selectedMemory.relatedIds.includes(rec.id);
                  return (
                    <button
                      key={rec.id}
                      type="button"
                      className={`ss-memory-card ${isActive ? 'is-active' : ''} ${
                        isRelated ? 'is-related' : ''
                      }`}
                      onClick={() => setSelectedMemoryId(rec.id)}
                    >
                      <div className="ss-memory-card__top">
                        <span className="ss-micro-label ss-micro-label--teal">
                          {rec.categoryLabel}
                        </span>
                        <span className="ss-status-badge ss-status-badge--preserved">
                          {rec.consentStatus}
                        </span>
                      </div>
                      <strong className="ss-memory-card__fact">{rec.extractedFact}</strong>
                      <span className="ss-memory-card__source">
                        {rec.sourceConversation} · {rec.contextLabel}
                      </span>
                      <span className="ss-memory-card__quote">{rec.evidenceQuote}</span>
                      <span className="ss-memory-card__note">
                        {rec.redactionNote}
                        {isRelated ? ' · Connected to active selection' : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Section 09: Ask SunoSahi Preview */}
            <aside id="ss-ask" className="ss-ask-panel" aria-label="Ask SunoSahi preview">
              <div className="ss-ask-panel__head">
                <div>
                  <span className="ss-micro-label ss-micro-label--amber">
                    ASK SUNOSAHI // EVIDENCE-GROUNDED RETRIEVAL
                  </span>
                  <h3 className="ss-ask-panel__quote-title">
                    &ldquo;Answers should be traceable to what was actually said.&rdquo;
                  </h3>
                </div>

                <div className="ss-toggle-pair">
                  <button
                    type="button"
                    className={`ss-chip ${askQueryMode === 'text' ? 'is-active' : ''}`}
                    onClick={() => setAskQueryMode('text')}
                  >
                    Text Query
                  </button>
                  <button
                    type="button"
                    className={`ss-chip ${askQueryMode === 'voice' ? 'is-active' : ''}`}
                    onClick={() => setAskQueryMode('voice')}
                  >
                    Voice Query (ASR)
                  </button>
                </div>
              </div>

              <div className="ss-lang-pills" role="group" aria-label="Select Ask SunoSahi language">
                {SUNOSAHI_ASK_RESPONSES.map((item) => (
                  <button
                    key={item.lang}
                    type="button"
                    className={`ss-chip ${askLang === item.lang ? 'is-active' : ''}`}
                    onClick={() => setAskLang(item.lang)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="ss-ask-question-box">
                <span className="ss-micro-label">
                  {askQueryMode === 'voice'
                    ? 'VOICE QUERY VIA GNANI PRISMA (/api/ask/voice)'
                    : 'NATURAL LANGUAGE QUERY (/api/ask)'}
                </span>
                <p className="ss-ask-question-text" lang={activeAsk.lang}>
                  &ldquo;{activeAsk.questionDisplay}&rdquo;
                </p>
              </div>

              <div className="ss-ask-answer-box">
                <div className="ss-ask-answer-box__meta">
                  <span className="ss-micro-label ss-micro-label--teal">
                    GROUNDED RESPONSE (ILLUSTRATIVE)
                  </span>
                  <span className="ss-spec-pill">{activeAsk.sourceRef}</span>
                </div>
                <p className="ss-ask-answer-text" lang={activeAsk.lang}>
                  {activeAsk.answer}
                </p>

                <button
                  type="button"
                  className="ss-evidence-toggle"
                  aria-expanded={askEvidenceOpen}
                  onClick={() => setAskEvidenceOpen((prev) => !prev)}
                >
                  <span>
                    {askEvidenceOpen
                      ? 'Hide Supporting Evidence & Uncertainty'
                      : 'Show Supporting Evidence & Uncertainty'}
                  </span>
                  <span aria-hidden="true">{askEvidenceOpen ? '−' : '+'}</span>
                </button>

                {askEvidenceOpen && (
                  <div className="ss-evidence-drawer">
                    <p className="ss-evidence-drawer__quote">
                      <strong>Source Quote:</strong> {activeAsk.evidenceExcerpt}
                    </p>
                    <p className="ss-evidence-drawer__disclaimer" lang={activeAsk.lang}>
                      <strong>Disclosure:</strong> {activeAsk.uncertaintyNote} Does not invoke an
                      unverified external LLM to hallucinate facts.
                    </p>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
