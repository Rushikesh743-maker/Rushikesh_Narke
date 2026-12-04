import { useState } from 'react';
import { FEATURE_05_CAPABILITIES } from '../../../data/phantomXExperience';

type WorkflowFilter = 'all' | 'standard' | 'branched' | 'cyclic' | 'abandoned';

const WORKFLOW_NOTES: Record<WorkflowFilter, string> = {
  all: 'Displays how multi-session traces reconstruct entry points, intermediate steps, branching routes, interactive cycles, and incomplete dropout steps.',
  standard: 'Canonical completed trace: /auth/login -> /catalog -> /cart/update -> /checkout/card -> /orders/confirm (confidence 0.89).',
  branched: 'Shared 3-step entry prefix diverges across alternative downstream checkout routes based on session transitions.',
  cyclic: 'Captures repeating navigation loops between `/catalog` and `/cart/update` inside an active user session.',
  abandoned: 'Proper prefix ending prematurely at Step 03 (`/cart/update`) flagged under `WorkflowType.ABANDONED` (`is_incomplete = true`).',
};

/**
 * Interactive Feature 05 directed journey graph illustrating session-ordered workflow
 * reconstruction across entry, intermediate, branched, cyclic, terminal, and dropout states.
 */
export function Feature05WorkflowVisual() {
  const [filter, setFilter] = useState<WorkflowFilter>('all');
  const [activeCapId, setActiveCapId] = useState<string>(FEATURE_05_CAPABILITIES[0].id);

  const activeCap =
    FEATURE_05_CAPABILITIES.find((c) => c.id === activeCapId) ?? FEATURE_05_CAPABILITIES[0];

  const isHighlighted = (groups: readonly WorkflowFilter[]) =>
    filter === 'all' || groups.includes(filter);

  return (
    <article className="px-feature-card" aria-labelledby="px-f05-title">
      <div className="px-feature-card__head">
        <div>
          <span className="px-feature-card__kicker">05 / APPLICATION INTELLIGENCE</span>
          <h3 id="px-f05-title" className="px-feature-card__title">
            FEATURE 05 — APPLICATION WORKFLOW DISCOVERY
          </h3>
        </div>
        <div className="px-mode-switch" role="group" aria-label="Workflow pattern filter">
          {(
            [
              ['all', 'All Paths'],
              ['standard', 'Standard'],
              ['branched', 'Branched'],
              ['cyclic', 'Cyclic'],
              ['abandoned', 'Dropout'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`px-mode-switch__btn ${filter === id ? 'is-active' : ''}`}
              onClick={() => setFilter(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <p className="px-feature-card__desc">
        Reconstructs application journeys from session-ordered API observations to identify
        common workflows, alternative paths, cycles, and incomplete user journeys.
      </p>

      <div className="px-feature-split">
        <div className="px-diagram-box">
          <div className="px-diagram-box__bar">
            <span>ILLUSTRATIVE RECONSTRUCTED WORKFLOW GRAPH</span>
            <span className="px-tag px-tag--cyan">HASHED SESSION CLUSTERING</span>
          </div>

          <svg
            viewBox="0 0 660 250"
            className="px-svg-graph"
            role="img"
            aria-label="Interactive directed workflow graph displaying entry, intermediate, branched, cyclic, terminal, and dropout states"
          >
            <defs>
              <marker
                id="px-f05-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto"
              >
                <path d="M 0 1 L 8 5 L 0 9 z" fill="#C8D0D8" />
              </marker>
              <marker
                id="px-f05-arrow-cyan"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto"
              >
                <path d="M 0 1 L 8 5 L 0 9 z" fill="#55C6D9" />
              </marker>
              <marker
                id="px-f05-arrow-red"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto"
              >
                <path d="M 0 1 L 8 5 L 0 9 z" fill="#E05252" />
              </marker>
            </defs>

            {/* Primary Journey Backbone */}
            <line
              x1="138"
              y1="96"
              x2="176"
              y2="96"
              className={`px-edge ${
                isHighlighted(['standard', 'branched', 'cyclic', 'abandoned'])
                  ? 'px-edge--cyan px-edge--animated'
                  : 'px-edge--dim'
              }`}
              markerEnd="url(#px-f05-arrow-cyan)"
            />
            <text x="145" y="88" className="px-edge-label">
              0.94
            </text>

            <line
              x1="286"
              y1="96"
              x2="324"
              y2="96"
              className={`px-edge ${
                isHighlighted(['standard', 'branched', 'cyclic', 'abandoned'])
                  ? 'px-edge--cyan px-edge--animated'
                  : 'px-edge--dim'
              }`}
              markerEnd="url(#px-f05-arrow-cyan)"
            />
            <text x="293" y="88" className="px-edge-label">
              0.81
            </text>

            {/* Cyclic loop edge between Catalog and Cart */}
            <path
              d="M 358 68 C 358 32, 232 32, 232 68"
              className={`px-edge ${
                isHighlighted(['cyclic']) ? 'px-edge--platinum px-edge--dashed' : 'px-edge--dim'
              }`}
              markerEnd="url(#px-f05-arrow)"
            />
            <text x="262" y="34" className="px-edge-label">
              cycle loop (0.19)
            </text>

            {/* Branching Paths from Cart -> Card vs Invoice */}
            <path
              d="M 436 92 C 455 82, 464 68, 476 62"
              className={`px-edge ${
                isHighlighted(['standard', 'branched'])
                  ? 'px-edge--cyan px-edge--animated'
                  : 'px-edge--dim'
              }`}
              markerEnd="url(#px-f05-arrow-cyan)"
            />
            <text x="442" y="64" className="px-edge-label">
              0.68
            </text>

            <path
              d="M 436 106 C 455 120, 464 134, 476 142"
              className={`px-edge ${
                isHighlighted(['branched']) ? 'px-edge--platinum' : 'px-edge--dim'
              }`}
              markerEnd="url(#px-f05-arrow)"
            />
            <text x="442" y="138" className="px-edge-label">
              0.32
            </text>

            {/* Checkout -> Terminal Confirmation */}
            <path
              d="M 594 62 C 618 76, 618 118, 594 198"
              className={`px-edge ${
                isHighlighted(['standard', 'branched']) ? 'px-edge--cyan' : 'px-edge--dim'
              }`}
              markerEnd="url(#px-f05-arrow-cyan)"
            />

            <line
              x1="535"
              y1="168"
              x2="535"
              y2="188"
              className={`px-edge ${isHighlighted(['branched']) ? 'px-edge--platinum' : 'px-edge--dim'}`}
              markerEnd="url(#px-f05-arrow)"
            />

            {/* Dropout Off-ramp from Cart */}
            <path
              d="M 380 124 L 380 186"
              className={`px-edge ${
                isHighlighted(['abandoned']) ? 'px-edge--red px-edge--dashed' : 'px-edge--dim'
              }`}
              markerEnd="url(#px-f05-arrow-red)"
            />
            <text x="387" y="162" className="px-edge-label px-edge-label--red">
              drop 0.24
            </text>

            {/* Nodes */}
            <g transform="translate(18, 70)" className="px-wf-node px-wf-node--entry">
              <rect width="120" height="52" rx="6" />
              <text x="10" y="18" className="px-wf-node__tag">
                ENTRY · STEP 01
              </text>
              <text x="10" y="37" className="px-wf-node__name">
                /auth/login
              </text>
            </g>

            <g transform="translate(178, 70)" className="px-wf-node px-wf-node--step">
              <rect width="108" height="52" rx="6" />
              <text x="10" y="18" className="px-wf-node__tag">
                STEP 02
              </text>
              <text x="10" y="37" className="px-wf-node__name">
                /catalog
              </text>
            </g>

            <g transform="translate(326, 70)" className="px-wf-node px-wf-node--step">
              <rect width="110" height="52" rx="6" />
              <text x="10" y="18" className="px-wf-node__tag">
                STEP 03
              </text>
              <text x="10" y="37" className="px-wf-node__name">
                /cart/update
              </text>
            </g>

            <g transform="translate(476, 36)" className="px-wf-node px-wf-node--branch">
              <rect width="118" height="50" rx="6" />
              <text x="10" y="17" className="px-wf-node__tag">
                BRANCH A
              </text>
              <text x="10" y="36" className="px-wf-node__name">
                /checkout/card
              </text>
            </g>

            <g transform="translate(476, 118)" className="px-wf-node px-wf-node--branch">
              <rect width="118" height="50" rx="6" />
              <text x="10" y="17" className="px-wf-node__tag">
                BRANCH B
              </text>
              <text x="10" y="36" className="px-wf-node__name">
                /checkout/invoice
              </text>
            </g>

            <g transform="translate(476, 190)" className="px-wf-node px-wf-node--terminal">
              <rect width="118" height="46" rx="6" />
              <text x="10" y="16" className="px-wf-node__tag">
                TERMINAL
              </text>
              <text x="10" y="34" className="px-wf-node__name">
                /orders/confirm
              </text>
            </g>

            <g transform="translate(310, 190)" className="px-wf-node px-wf-node--dropout">
              <rect width="142" height="46" rx="6" />
              <text x="10" y="16" className="px-wf-node__tag">
                DROPOUT · ABANDONED
              </text>
              <text x="10" y="34" className="px-wf-node__name">
                dropout_step_index: 2
              </text>
            </g>
          </svg>

          <div className="px-diagram-inspector">
            <span className="px-diagram-inspector__tag">
              PATTERN VIEW // {filter.toUpperCase()}
            </span>
            <p className="px-diagram-inspector__copy">{WORKFLOW_NOTES[filter]}</p>
            <p className="px-analytical-note">
              Illustrative pattern only — not live user telemetry. Variations and incomplete paths
              represent empirical navigation behavior rather than confirmed security defects.
            </p>
          </div>
        </div>

        <div className="px-cap-panel">
          <div className="px-cap-panel__head">IMPLEMENTED CAPABILITIES (SELECT TO INSPECT)</div>
          <ul className="px-cap-list">
            {FEATURE_05_CAPABILITIES.map((cap, idx) => {
              const active = cap.id === activeCapId;
              return (
                <li key={cap.id}>
                  <button
                    type="button"
                    className={`px-cap-btn ${active ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveCapId(cap.id)}
                    onClick={() => setActiveCapId(cap.id)}
                  >
                    <span className="px-cap-btn__num">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="px-cap-btn__text">{cap.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="px-cap-detail" role="status" aria-live="polite">
            <span className="px-cap-detail__title">{activeCap.label}</span>
            <p className="px-cap-detail__body">{activeCap.explanation}</p>
          </div>
        </div>
      </div>
    </article>
  );
}
