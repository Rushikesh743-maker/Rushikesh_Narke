import { useState } from 'react';
import { FEATURE_06_CAPABILITIES } from '../../../data/phantomXExperience';

type ProvenanceFilter = 'all' | 'declared' | 'observed' | 'inferred';

const PROVENANCE_NOTES: Record<ProvenanceFilter, string> = {
  all: 'Separates DECLARED specs (solid), OBSERVED traffic edges (cyan dashed), and bounded INFERRED heuristics (dotted) across Identity, Role, Endpoint, and Resource nodes.',
  declared: 'Solid edges: explicitly configured `ApplicationRole` & `ResourceRelationship` specifications (`confidence = 1.0`, category `ALIGNED` or `DECLARED_NOT_OBSERVED`).',
  observed: 'Cyan dashed edges: derived from sanitized traffic observations (`IDENTITY_ASSIGNED_ROLE`, `ROLE_ACCESSES_ENDPOINT`) with `2xx != EXPLICIT_ALLOW` and request-scoped `403`.',
  inferred: 'Dotted heuristic edges: URL path `STRUCTURAL_CONTAINMENT` (`confidence <= 0.60`) and `OBSERVED_ACCESS_OVERLAP` (`<= 0.65`) — strictly never equated with ownership or role inheritance.',
};

/**
 * Interactive Feature 06 provenance-separated Role & Resource relationship graph
 * highlighting explicit analytical boundaries against overclaiming inheritance or ownership.
 */
export function Feature06RoleResourceVisual() {
  const [provenance, setProvenance] = useState<ProvenanceFilter>('all');
  const [activeCapId, setActiveCapId] = useState<string>(FEATURE_06_CAPABILITIES[0].id);

  const activeCap =
    FEATURE_06_CAPABILITIES.find((c) => c.id === activeCapId) ?? FEATURE_06_CAPABILITIES[0];

  const show = (kind: Exclude<ProvenanceFilter, 'all'>) =>
    provenance === 'all' || provenance === kind;

  return (
    <article className="px-feature-card" aria-labelledby="px-f06-title">
      <div className="px-feature-card__head">
        <div>
          <span className="px-feature-card__kicker">06 / APPLICATION INTELLIGENCE</span>
          <h3 id="px-f06-title" className="px-feature-card__title">
            FEATURE 06 — ROLE &amp; RESOURCE RELATIONSHIP MAPPING
          </h3>
        </div>
        <div className="px-mode-switch" role="group" aria-label="Provenance edge filter">
          {(
            [
              ['all', 'All Provenance'],
              ['declared', 'Declared (Solid)'],
              ['observed', 'Observed (Traffic)'],
              ['inferred', 'Inferred (Bounded)'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`px-mode-switch__btn ${provenance === id ? 'is-active' : ''}`}
              onClick={() => setProvenance(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <p className="px-feature-card__desc">
        Maps declared application roles and resources against relationships observed in sanitized
        application traffic, helping identify discrepancies between intended and observed access
        behavior.
      </p>

      <div className="px-feature-split">
        <div className="px-diagram-box">
          <div className="px-diagram-box__bar">
            <span>PROVENANCE-SEPARATED ACCESS GRAPH</span>
            <span className="px-tag px-tag--platinum">ANALYTICAL BOUNDARY ENFORCED</span>
          </div>

          <svg
            viewBox="0 0 660 250"
            className="px-svg-graph"
            role="img"
            aria-label="Role, identity, endpoint, and resource graph differentiating declared, observed, and inferred relationships"
          >
            {/* Observed: Identity -> Role */}
            <line
              x1="138"
              y1="78"
              x2="205"
              y2="78"
              className={`px-edge ${show('observed') ? 'px-edge--cyan px-edge--dashed' : 'px-edge--dim'}`}
            />
            <text x="148" y="69" className="px-edge-label">
              OBS: ROLE
            </text>

            {/* Declared: Role -> Endpoint */}
            <line
              x1="316"
              y1="72"
              x2="386"
              y2="64"
              className={`px-edge ${show('declared') ? 'px-edge--emerald' : 'px-edge--dim'}`}
            />
            <text x="322" y="50" className="px-edge-label">
              DECLARED
            </text>

            {/* Observed: Role -> Secondary Endpoint (OBSERVED_NOT_DECLARED) */}
            <path
              d="M 316 90 C 348 116, 360 132, 386 142"
              className={`px-edge ${show('observed') ? 'px-edge--cyan px-edge--dashed' : 'px-edge--dim'}`}
            />
            <text x="312" y="132" className="px-edge-label">
              OBS DELTA
            </text>

            {/* Inferred: Role Overlap (NOT inheritance) */}
            <line
              x1="260"
              y1="106"
              x2="260"
              y2="162"
              className={`px-edge ${show('inferred') ? 'px-edge--red px-edge--dotted' : 'px-edge--dim'}`}
            />
            <text x="132" y="142" className="px-edge-label px-edge-label--red">
              OVERLAP &lt;=0.65 (no inheritance)
            </text>

            {/* Structural Containment Endpoint -> Domain Resource */}
            <line
              x1="514"
              y1="64"
              x2="554"
              y2="92"
              className={`px-edge ${show('inferred') ? 'px-edge--red px-edge--dotted' : 'px-edge--dim'}`}
            />

            <line
              x1="514"
              y1="146"
              x2="554"
              y2="118"
              className={`px-edge ${show('declared') ? 'px-edge--emerald' : 'px-edge--dim'}`}
            />

            {/* Nodes */}
            <g transform="translate(18, 52)" className="px-rr-node px-rr-node--identity">
              <rect width="120" height="52" rx="26" />
              <text x="16" y="21" className="px-wf-node__tag">
                IDENTITY (SHA-256)
              </text>
              <text x="16" y="38" className="px-wf-node__name">
                hash: 9f4c...a2
              </text>
            </g>

            <g transform="translate(206, 52)" className="px-rr-node px-rr-node--role">
              <rect width="110" height="52" rx="6" />
              <text x="10" y="21" className="px-wf-node__tag">
                ROLE NODE
              </text>
              <text x="10" y="38" className="px-wf-node__name">
                role: analyst
              </text>
            </g>

            <g transform="translate(206, 162)" className="px-rr-node px-rr-node--role">
              <rect width="110" height="52" rx="6" />
              <text x="10" y="21" className="px-wf-node__tag">
                ROLE NODE
              </text>
              <text x="10" y="38" className="px-wf-node__name">
                role: operator
              </text>
            </g>

            <g transform="translate(386, 38)" className="px-rr-node px-rr-node--endpoint">
              <rect width="128" height="52" rx="6" />
              <text x="10" y="21" className="px-wf-node__tag">
                ENDPOINT · ALIGNED
              </text>
              <text x="10" y="38" className="px-wf-node__name">
                GET /v1/reports
              </text>
            </g>

            <g transform="translate(386, 122)" className="px-rr-node px-rr-node--endpoint">
              <rect width="128" height="52" rx="6" />
              <text x="10" y="21" className="px-wf-node__tag">
                ENDPOINT · DELTA
              </text>
              <text x="10" y="38" className="px-wf-node__name">
                GET /v1/accounts/..
              </text>
            </g>

            <g transform="translate(554, 78)" className="px-rr-node px-rr-node--resource">
              <polygon points="10,0 82,0 92,28 82,56 10,56 0,28" />
              <text x="14" y="23" className="px-wf-node__tag">
                RESOURCE
              </text>
              <text x="14" y="40" className="px-wf-node__name">
                Account
              </text>
            </g>
          </svg>

          <div className="px-diagram-inspector">
            <span className="px-diagram-inspector__tag">
              PROVENANCE // {provenance.toUpperCase()}
            </span>
            <p className="px-diagram-inspector__copy">{PROVENANCE_NOTES[provenance]}</p>

            <div className="px-boundary-rules">
              <span className="px-boundary-rules__head">DESIGN BOUNDARIES ENFORCED IN CODE</span>
              <ul>
                <li>Observed access overlap is not formal role inheritance.</li>
                <li>URL hierarchy (STRUCTURAL_CONTAINMENT) is not resource ownership.</li>
                <li>
                  Discrepancies are empirical evidence deltas, never automatic vulnerability claims.
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="px-cap-panel">
          <div className="px-cap-panel__head">IMPLEMENTED CAPABILITIES (SELECT TO INSPECT)</div>
          <ul className="px-cap-list">
            {FEATURE_06_CAPABILITIES.map((cap, idx) => {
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
