import { useState } from 'react';
import {
  SUNOSAHI_GRAPH_EDGES,
  SUNOSAHI_GRAPH_NODES,
  type SunoSahiGraphNode,
} from '../../../data/sunosahiExperience';

interface SunoSahiFamilyAccessibilityGraphProps {
  HeadingTag: 'h2' | 'h3';
}

const NODE_COLORS: Record<SunoSahiGraphNode['kind'], string> = {
  person: '#67C5B7',
  organization: '#D9A96C',
  conversation: '#9BB9A2',
  instruction: '#F1EBDD',
  action: '#D98578',
  outcome: '#67C5B7',
};

const NODE_KIND_LABELS: Record<SunoSahiGraphNode['kind'], string> = {
  person: 'People',
  organization: 'Organizations',
  conversation: 'Conversations',
  instruction: 'Instructions',
  action: 'Actions',
  outcome: 'Outcomes',
};

/**
 * Sections 10, 11, 12:
 * - Family Connect controlled consent boundary
 * - Accessible Viewer Before vs After Devanagari & clarity showcase
 * - Connected Intelligence Graph across all 6 repository node types
 */
export function SunoSahiFamilyAccessibilityGraph({
  HeadingTag,
}: SunoSahiFamilyAccessibilityGraphProps) {
  // Family Connect interactive selective sharing toggles
  const [shareSummary, setShareSummary] = useState(true);
  const [shareDosageFact, setShareDosageFact] = useState(true);
  const [shareEvidenceQuote, setShareEvidenceQuote] = useState(false);

  // Accessibility studio live interactive preferences
  const [accFontScale, setAccFontScale] = useState<'normal' | 'large' | 'xlarge'>('large');
  const [accHighContrast, setAccHighContrast] = useState(false);
  const [accDevanagariFont, setAccDevanagariFont] = useState(true);
  const [accHighlightFacts, setAccHighlightFacts] = useState(true);
  const [accSpeed, setAccSpeed] = useState<'0.85x' | '1.0x' | '1.25x'>('1.0x');

  // Connected Intelligence Graph selected node
  const [selectedNodeId, setSelectedNodeId] = useState<string>('n-conv');

  const selectedNode =
    SUNOSAHI_GRAPH_NODES.find((n) => n.id === selectedNodeId) ?? SUNOSAHI_GRAPH_NODES[0];

  const isEdgeConnected = (from: string, to: string) =>
    from === selectedNode.id || to === selectedNode.id;

  return (
    <>
      {/* SECTION 10: FAMILY CONNECT — SHARE ONLY WHEN YOU CHOOSE */}
      <section id="ss-family" className="ss-section" aria-labelledby="ss-family-heading">
        <div className="ss-container">
          <div className="ss-section-head">
            <span className="ss-kicker">07 // FAMILY CONNECT — CONSENTED SHARING</span>
            <HeadingTag id="ss-family-heading" className="ss-section-title">
              SHARE ONLY WHAT YOU CHOOSE
            </HeadingTag>
            <p className="ss-section-lead">
              Trusted contact sharing keeps ownership strictly with the user: selective facts,
              optional evidence quotes, expiring share links, sharing history, and honest contact
              verification states.
            </p>
          </div>

          <div className="ss-family-flow">
            {/* Left: Owner Selective Boundary Controls */}
            <div className="ss-card ss-family-controls">
              <span className="ss-micro-label ss-micro-label--teal">
                01 // OWNER SELECTIVE BOUNDARY
              </span>
              <h3 className="ss-card-title">Choose Shared Payload Elements</h3>

              <div className="ss-family-checks">
                <label className="ss-check-row">
                  <input
                    type="checkbox"
                    checked={shareSummary}
                    onChange={(e) => setShareSummary(e.target.checked)}
                  />
                  <span>Plain-language summary</span>
                </label>

                <label className="ss-check-row">
                  <input
                    type="checkbox"
                    checked={shareDosageFact}
                    onChange={(e) => setShareDosageFact(e.target.checked)}
                  />
                  <span>Medication &amp; timing facts (Amoxicillin 500mg BD)</span>
                </label>

                <label className="ss-check-row">
                  <input
                    type="checkbox"
                    checked={shareEvidenceQuote}
                    onChange={(e) => setShareEvidenceQuote(e.target.checked)}
                  />
                  <span>Attach verbatim source quote</span>
                </label>
              </div>

              <div className="ss-privacy-notice">
                <span className="ss-micro-label ss-micro-label--coral">
                  HONEST CONTACT VERIFICATION NOTICE
                </span>
                <p>
                  External SMS/OTP providers are checked explicitly via{' '}
                  <code>/api/family/verification-status</code>. Unconfigured contacts are never
                  badged as verified, and manual expiring link sharing does not claim automatic
                  delivery.
                </p>
              </div>
            </div>

            {/* Center: Privacy Gate & Token Connector */}
            <div className="ss-family-gate" aria-hidden="true">
              <div className="ss-gate-badge">
                <span>EXPIRING SHARE LINK</span>
                <strong>48H TOKEN GATE</strong>
                <small>Logged to Share History</small>
              </div>
            </div>

            {/* Right: Recipient Preview */}
            <div className="ss-card ss-family-preview">
              <div className="ss-family-preview__head">
                <div>
                  <span className="ss-micro-label ss-micro-label--amber">
                    02 // RECIPIENT SHARED VIEW (ILLUSTRATIVE)
                  </span>
                  <h3 className="ss-card-title">Caregiver Contact · Relationship: Family</h3>
                </div>
                <span className="ss-spec-pill">Verification: Provider Unconfigured</span>
              </div>

              <div className="ss-shared-envelope">
                {shareSummary ? (
                  <p className="ss-shared-item">
                    <strong>Summary:</strong> Post-meal Amoxicillin schedule for 5 days with fever
                    review instructions.
                  </p>
                ) : (
                  <p className="ss-shared-item is-muted">Summary excluded by owner.</p>
                )}

                {shareDosageFact ? (
                  <p className="ss-shared-item">
                    <strong>Extracted Facts:</strong> Amoxicillin · 500mg · Twice daily after
                    meals
                  </p>
                ) : (
                  <p className="ss-shared-item is-muted">Medication facts excluded by owner.</p>
                )}

                {shareEvidenceQuote ? (
                  <p className="ss-shared-item">
                    <strong>Evidence Quote:</strong> &ldquo;Start Amoxicillin 500mg twice daily
                    strictly after meals for five days...&rdquo;
                  </p>
                ) : (
                  <p className="ss-shared-item is-muted">
                    Source audio quotes kept private unless toggled on.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: ACCESSIBILITY — DESIGNED TO BE UNDERSTOOD */}
      <section
        id="ss-accessibility"
        className="ss-section"
        aria-labelledby="ss-accessibility-heading"
      >
        <div className="ss-container">
          <div className="ss-section-head">
            <span className="ss-kicker">08 // ACCESSIBLE VIEWER (EASY READING)</span>
            <HeadingTag id="ss-accessibility-heading" className="ss-section-title">
              TECHNOLOGY SHOULD MAKE IMPORTANT INFORMATION EASIER TO UNDERSTAND — FOR EVERYONE.
            </HeadingTag>
            <p className="ss-section-lead">
              Accessibility is core to SunoSahi&apos;s design: adjustable typography, high-contrast
              mode, line spacing, Devanagari-friendly rendering, audio playback speed, and explicit
              transcript correction review alongside uncertainty highlights.
            </p>
          </div>

          <div className="ss-acc-controls">
            <div className="ss-acc-group">
              <span className="ss-micro-label">FONT SIZE</span>
              <div className="ss-toggle-pair">
                {(['normal', 'large', 'xlarge'] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    className={`ss-chip ${accFontScale === sz ? 'is-active' : ''}`}
                    onClick={() => setAccFontScale(sz)}
                  >
                    {sz === 'normal' ? 'Standard' : sz === 'large' ? 'Large' : 'XL'}
                  </button>
                ))}
              </div>
            </div>

            <div className="ss-acc-group">
              <span className="ss-micro-label">READING PREFERENCES</span>
              <div className="ss-toggle-pair">
                <button
                  type="button"
                  className={`ss-chip ${accHighContrast ? 'is-active' : ''}`}
                  onClick={() => setAccHighContrast((p) => !p)}
                >
                  High Contrast
                </button>
                <button
                  type="button"
                  className={`ss-chip ${accDevanagariFont ? 'is-active' : ''}`}
                  onClick={() => setAccDevanagariFont((p) => !p)}
                >
                  Devanagari Support
                </button>
                <button
                  type="button"
                  className={`ss-chip ${accHighlightFacts ? 'is-active' : ''}`}
                  onClick={() => setAccHighlightFacts((p) => !p)}
                >
                  Highlight Facts &amp; Gaps
                </button>
              </div>
            </div>

            <div className="ss-acc-group">
              <span className="ss-micro-label">PLAYBACK SPEED</span>
              <div className="ss-toggle-pair">
                {(['0.85x', '1.0x', '1.25x'] as const).map((sp) => (
                  <button
                    key={sp}
                    type="button"
                    className={`ss-chip ${accSpeed === sp ? 'is-active' : ''}`}
                    onClick={() => setAccSpeed(sp)}
                  >
                    {sp}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="ss-acc-compare">
            {/* BEFORE */}
            <div className="ss-acc-pane ss-acc-pane--before">
              <span className="ss-micro-label ss-micro-label--coral">
                BEFORE // DENSE UNSTRUCTURED RAW TRANSCRIPT
              </span>
              <p className="ss-acc-before-text">
                speaker_1 okay start amoxicillin five hundred mg bd after meals five days dont stop
                early even if fever comes down check temperature come back opd if above one zero one
                khane ke baad lena hai...
              </p>
            </div>

            {/* AFTER */}
            <div
              className={`ss-acc-pane ss-acc-pane--after is-font-${accFontScale} ${
                accHighContrast ? 'is-high-contrast' : ''
              } ${accDevanagariFont ? 'is-devanagari' : ''}`}
            >
              <div className="ss-acc-pane__bar">
                <span className="ss-micro-label ss-micro-label--teal">
                  AFTER // ACCESSIBLE READING VIEW · PLAYBACK {accSpeed}
                </span>
                <span className="ss-spec-pill">Correction Layer Tracked Separately</span>
              </div>

              <div className="ss-acc-reading-body">
                <p>
                  <strong>Speaker 1 (Clinician Note · Review Tagged):</strong> Take{' '}
                  {accHighlightFacts ? (
                    <mark className="ss-mark ss-mark--teal">Amoxicillin 500mg</mark>
                  ) : (
                    'Amoxicillin 500mg'
                  )}{' '}
                  twice a day after meals for 5 days. Do not discontinue early if temperature drops.
                </p>
                <p lang="hi">
                  <strong>सरल हिन्दी सारांश:</strong>{' '}
                  {accHighlightFacts ? (
                    <mark className="ss-mark ss-mark--amber">
                      5 दिनों तक भोजन के बाद दिन में दो बार
                    </mark>
                  ) : (
                    '5 दिनों तक भोजन के बाद दिन में दो बार'
                  )}{' '}
                  दवा लें और{' '}
                  {accHighlightFacts ? (
                    <mark className="ss-mark ss-mark--coral">
                      अनिश्चित विवरण होने पर मूल ऑडियो ({accSpeed}) दोबारा सुनें
                    </mark>
                  ) : (
                    'अनिश्चित विवरण होने पर मूल ऑडियो दोबारा सुनें'
                  )}
                  ।
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: THE CONNECTED INTELLIGENCE GRAPH */}
      <section id="ss-graph" className="ss-section" aria-labelledby="ss-graph-heading">
        <div className="ss-container">
          <div className="ss-section-head">
            <span className="ss-kicker">09 // CONNECTED INTELLIGENCE GRAPH</span>
            <HeadingTag id="ss-graph-heading" className="ss-section-title">
              ENTITIES, CONVERSATIONS &amp; OUTCOMES LINKED BY EVIDENCE
            </HeadingTag>
            <p className="ss-section-lead">
              Maps relationships across People, Organizations, Conversations, Instructions, Actions,
              and Outcomes. Click any node below to inspect linked details (illustrative example —
              relationships require review rather than assuming automatic identity verification).
            </p>
          </div>

          {/* 6 Entity Type Legend */}
          <div className="ss-graph-legend">
            {(Object.keys(NODE_KIND_LABELS) as SunoSahiGraphNode['kind'][]).map((kind) => (
              <span key={kind} className="ss-legend-chip">
                <span
                  className="ss-legend-dot"
                  style={{ background: NODE_COLORS[kind] }}
                  aria-hidden="true"
                />
                <span>{NODE_KIND_LABELS[kind]}</span>
              </span>
            ))}
          </div>

          <div className="ss-graph-stage">
            <div className="ss-graph-canvas">
              <svg
                viewBox="0 0 885 320"
                className="ss-graph-svg"
                role="img"
                aria-label="Interactive SunoSahi communication intelligence graph across six entity types"
              >
                {SUNOSAHI_GRAPH_EDGES.map((edge) => {
                  const fromNode = SUNOSAHI_GRAPH_NODES.find((n) => n.id === edge.from);
                  const toNode = SUNOSAHI_GRAPH_NODES.find((n) => n.id === edge.to);
                  if (!fromNode || !toNode) return null;
                  const active = isEdgeConnected(edge.from, edge.to);
                  const midX = (fromNode.x + toNode.x) / 2;
                  const midY = (fromNode.y + toNode.y) / 2 - 8;

                  return (
                    <g key={`${edge.from}-${edge.to}`}>
                      <line
                        x1={fromNode.x}
                        y1={fromNode.y}
                        x2={toNode.x}
                        y2={toNode.y}
                        stroke={active ? '#67C5B7' : 'rgba(168, 173, 162, 0.28)'}
                        strokeWidth={active ? 2.2 : 1.2}
                        strokeDasharray={active ? undefined : '4 4'}
                      />
                      <text
                        x={midX}
                        y={midY}
                        textAnchor="middle"
                        className={`ss-edge-label ${active ? 'is-active' : ''}`}
                      >
                        {edge.relation}
                      </text>
                    </g>
                  );
                })}

                {SUNOSAHI_GRAPH_NODES.map((node) => {
                  const selected = node.id === selectedNode.id;
                  const color = NODE_COLORS[node.kind];
                  return (
                    <g
                      key={node.id}
                      className={`ss-graph-node ${selected ? 'is-selected' : ''}`}
                      transform={`translate(${node.x}, ${node.y})`}
                      onClick={() => setSelectedNodeId(node.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedNodeId(node.id);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-pressed={selected}
                      aria-label={`${node.label} (${NODE_KIND_LABELS[node.kind]})`}
                    >
                      <circle
                        r={selected ? 22 : 17}
                        fill="#172526"
                        stroke={color}
                        strokeWidth={selected ? 3 : 1.8}
                      />
                      <text y="34" textAnchor="middle" className="ss-node-title">
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <aside className="ss-graph-inspector" aria-live="polite">
              <span className="ss-micro-label ss-micro-label--teal">
                ILLUSTRATIVE GRAPH NODE // {NODE_KIND_LABELS[selectedNode.kind].toUpperCase()}
              </span>
              <h3 className="ss-graph-inspector__title">{selectedNode.label}</h3>
              <p className="ss-graph-inspector__sub">{selectedNode.sublabel}</p>
              <p className="ss-graph-inspector__detail">{selectedNode.detail}</p>
              <span className="ss-spec-pill">Source Context: {selectedNode.sourceRef}</span>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
