import { useState } from 'react';
import { FEATURE_04_CAPABILITIES } from '../../../data/phantomXExperience';

type TwinViewMode = 'baseline' | 'drift';

interface EndpointNodeSpec {
  id: string;
  method: 'POST' | 'GET';
  path: string;
  x: number;
  y: number;
  baselineStatus: string;
  driftStatus: string;
  hasDrift?: boolean;
  note: string;
}

const ENDPOINT_NODES: readonly EndpointNodeSpec[] = [
  {
    id: 'auth',
    method: 'POST',
    path: '/api/v1/auth/session',
    x: 115,
    y: 120,
    baselineStatus: '200: 96% · p95 42ms',
    driftStatus: '200: 96% · p95 44ms',
    note: 'Entry session bootstrap endpoint with schema keys `{ email, password:[REDACTED] }`.',
  },
  {
    id: 'catalog',
    method: 'GET',
    path: '/api/v1/orders',
    x: 335,
    y: 72,
    baselineStatus: '200: 98% · p95 36ms',
    driftStatus: '200: 71% · 500: 29% · p95 218ms',
    hasDrift: true,
    note: 'Baseline expects 2xx list schema; illustrative drift flags status shift & P95 latency delta.',
  },
  {
    id: 'detail',
    method: 'GET',
    path: '/api/v1/orders/{id}',
    x: 335,
    y: 174,
    baselineStatus: '200: 91% · 404: 9%',
    driftStatus: '200: 90% · schema +1 field',
    hasDrift: true,
    note: 'UUID parameterizer normalizes `/orders/9214` -> `/orders/{id}` and detects response schema addition.',
  },
  {
    id: 'audit',
    method: 'GET',
    path: '/api/v1/audit/events',
    x: 555,
    y: 120,
    baselineStatus: '200: 99% · p95 28ms',
    driftStatus: 'Sequence deviation flagged',
    hasDrift: true,
    note: 'Markov edge weight P(audit | orders) dropped below versioned baseline threshold.',
  },
];

/**
 * Interactive Feature 04 visual explaining empirical endpoint normalization,
 * Markov transition probabilities, versioned baselines, and non-vulnerability drift checks.
 */
export function Feature04DigitalTwinVisual() {
  const [viewMode, setViewMode] = useState<TwinViewMode>('baseline');
  const [activeCapId, setActiveCapId] = useState<string>(FEATURE_04_CAPABILITIES[0].id);
  const [selectedNodeId, setSelectedNodeId] = useState<string>('catalog');

  const activeCap =
    FEATURE_04_CAPABILITIES.find((c) => c.id === activeCapId) ?? FEATURE_04_CAPABILITIES[0];
  const activeNode =
    ENDPOINT_NODES.find((n) => n.id === selectedNodeId) ?? ENDPOINT_NODES[0];

  const isDrift = viewMode === 'drift';

  return (
    <article className="px-feature-card" aria-labelledby="px-f04-title">
      <div className="px-feature-card__head">
        <div>
          <span className="px-feature-card__kicker">04 / APPLICATION INTELLIGENCE</span>
          <h3 id="px-f04-title" className="px-feature-card__title">
            FEATURE 04 — BEHAVIORAL DIGITAL TWIN
          </h3>
        </div>
        <div className="px-mode-switch" role="group" aria-label="Digital twin state comparison">
          <button
            type="button"
            className={`px-mode-switch__btn ${!isDrift ? 'is-active' : ''}`}
            onClick={() => setViewMode('baseline')}
          >
            Baseline v1.0 (Active)
          </button>
          <button
            type="button"
            className={`px-mode-switch__btn px-mode-switch__btn--alert ${
              isDrift ? 'is-active' : ''
            }`}
            onClick={() => setViewMode('drift')}
          >
            Evaluate Drift Sample
          </button>
        </div>
      </div>

      <p className="px-feature-card__desc">
        Builds an empirical model of application behavior from observed API traffic, allowing
        security teams to compare new behavior against established application baselines.
      </p>

      <div className="px-feature-split">
        {/* Interactive Endpoint & Markov Transition Diagram */}
        <div className="px-diagram-box">
          <div className="px-diagram-box__bar">
            <span>ILLUSTRATIVE EMPIRICAL STATE MODEL</span>
            <span className={isDrift ? 'px-tag px-tag--red' : 'px-tag px-tag--cyan'}>
              {isDrift ? 'DEVIATIONS DETECTED (STATISTICAL)' : 'BASELINE INVARIANT NOMINAL'}
            </span>
          </div>

          <svg
            viewBox="0 0 660 232"
            className="px-svg-graph"
            role="img"
            aria-label="Behavioral Digital Twin endpoint transition model with baseline and drift indicators"
          >
            <defs>
              <marker
                id="px-f04-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto"
              >
                <path d="M 0 1 L 8 5 L 0 9 z" fill="#55C6D9" />
              </marker>
              <marker
                id="px-f04-arrow-red"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto"
              >
                <path d="M 0 1 L 8 5 L 0 9 z" fill="#E05252" />
              </marker>
            </defs>

            {/* Observed Markov transition edges */}
            <path
              d="M 185 110 C 230 92, 240 78, 265 74"
              className="px-edge px-edge--cyan px-edge--animated"
              markerEnd="url(#px-f04-arrow)"
            />
            <text x="210" y="79" className="px-edge-label">
              P = 0.72
            </text>

            <path
              d="M 185 130 C 230 148, 240 164, 265 170"
              className="px-edge px-edge--cyan"
              markerEnd="url(#px-f04-arrow)"
            />
            <text x="210" y="168" className="px-edge-label">
              P = 0.28
            </text>

            <path
              d="M 405 74 C 445 78, 465 96, 488 110"
              className={`px-edge ${isDrift ? 'px-edge--red px-edge--dashed' : 'px-edge--cyan'}`}
              markerEnd={isDrift ? 'url(#px-f04-arrow-red)' : 'url(#px-f04-arrow)'}
            />
            <text x="434" y="79" className="px-edge-label">
              {isDrift ? 'seq drift' : 'P = 0.64'}
            </text>

            <path
              d="M 405 174 C 445 168, 465 148, 488 134"
              className="px-edge px-edge--cyan"
              markerEnd="url(#px-f04-arrow)"
            />
            <text x="434" y="170" className="px-edge-label">
              P = 0.81
            </text>

            {ENDPOINT_NODES.map((node) => {
              const selected = node.id === selectedNodeId;
              const flagged = isDrift && Boolean(node.hasDrift);
              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x - 86}, ${node.y - 30})`}
                  className={`px-node-group ${selected ? 'is-selected' : ''} ${
                    flagged ? 'is-flagged' : ''
                  }`}
                  onClick={() => setSelectedNodeId(node.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect endpoint ${node.method} ${node.path}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedNodeId(node.id);
                    }
                  }}
                >
                  <rect width="172" height="60" rx="6" className="px-node-rect" />
                  <text x="10" y="19" className="px-node-method">
                    {node.method}
                  </text>
                  <text x="46" y="19" className="px-node-path">
                    {node.path}
                  </text>
                  <text x="10" y="42" className="px-node-meta">
                    {isDrift ? node.driftStatus : node.baselineStatus}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="px-diagram-inspector">
            <span className="px-diagram-inspector__tag">
              {activeNode.method} {activeNode.path}
            </span>
            <p className="px-diagram-inspector__copy">{activeNode.note}</p>
            <p className="px-analytical-note">
              Statistical baseline deviations signal behavioral changes for review and do not
              by themselves prove a confirmed vulnerability.
            </p>
          </div>
        </div>

        {/* Interactive Implemented Capabilities List */}
        <div className="px-cap-panel">
          <div className="px-cap-panel__head">IMPLEMENTED CAPABILITIES (SELECT TO INSPECT)</div>
          <ul className="px-cap-list">
            {FEATURE_04_CAPABILITIES.map((cap, idx) => {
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
