import { useMemo, useState } from 'react';
import {
  findConfirmedShortestPath,
  NEXUS_ENGINE_EDGES,
  NEXUS_ENGINE_NODES,
  type NexusEntityKind,
} from '../../../data/nexusExperience';
import { renderNodeShape } from './NexusCaseWallHero';

interface NexusConnectionEngineProps {
  HeadingTag: 'h2' | 'h3';
}

const ENGINE_KIND_COLOR: Record<NexusEntityKind, string> = {
  case: '#D9A85F',
  person: '#65BDD0',
  vehicle: '#91B49B',
  location: '#D9A85F',
  organization: '#E9EEF1',
  document: '#A0ADB5',
  evidence: '#D47D72',
};

const NETWORK_CAPABILITIES = [
  {
    title: 'Shortest Confirmed Paths',
    detail: 'Bounded breadth-first search running in-process via NetworkX over approved edges only.',
  },
  {
    title: 'Bridge Entities',
    detail: 'Measures graph connectivity and centrality to identify key broker or conduit nodes.',
  },
  {
    title: 'Connected Groups & Clusters',
    detail: 'Groups dense verified subgraphs without spilling unconfirmed candidates across cases.',
  },
  {
    title: 'Cross-Case Entity Links',
    detail: 'Flags confirmed entities recurring across isolated workspaces (e.g., Meridian Freight Ltd.).',
  },
  {
    title: 'Entity Connectivity Metrics',
    detail: 'Surfaces degree, neighbor support density, and evidence-backed edge weight totals.',
  },
  {
    title: 'Evidence-Supported Exploration',
    detail: 'Every displayed path step cites its originating PDF, TXT, or CSV exhibit anchor.',
  },
] as const;

/**
 * Section 06: Interactive NetworkX Connection Engine + Bounded BFS Path Explorer.
 */
export function NexusConnectionEngine({ HeadingTag }: NexusConnectionEngineProps) {
  const [sourceId, setSourceId] = useState<string>('nx-arjun');
  const [targetId, setTargetId] = useState<string>('nx-kavita');

  const pathResult = useMemo(
    () => findConfirmedShortestPath(sourceId, targetId),
    [sourceId, targetId],
  );

  const sourceNode = NEXUS_ENGINE_NODES.find((n) => n.id === sourceId)!;
  const targetNode = NEXUS_ENGINE_NODES.find((n) => n.id === targetId)!;

  return (
    <section id="nx-network" className="nx-section" aria-labelledby="nx-network-heading">
      <div className="nx-container">
        <div className="nx-section-head">
          <span className="nx-kicker">04 // NETWORK INTELLIGENCE — THE CONNECTION ENGINE</span>
          <HeadingTag id="nx-network-heading" className="nx-section-title">
            IN-PROCESS NETWORKX ANALYSIS OVER CONFIRMED GRAPH RECORDS
          </HeadingTag>
          <p className="nx-section-lead">
            Distinct node geometry separates People, Vehicles, Locations, Organizations, and
            Evidence. Select any two synthetic entities below to run a bounded BFS shortest-path
            query—including unlinked entities where NEXUS shows an honest empty path.
          </p>
        </div>

        {/* Bounded BFS Path Query Controls */}
        <div className="nx-bfs-toolbar">
          <div className="nx-bfs-selectors">
            <label className="nx-select-group">
              <span>SOURCE ENTITY</span>
              <select
                value={sourceId}
                onChange={(e) => setSourceId(e.target.value)}
                aria-label="Select source entity for shortest path query"
              >
                {NEXUS_ENGINE_NODES.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.label} ({n.sublabel})
                  </option>
                ))}
              </select>
            </label>

            <span className="nx-bfs-arrow" aria-hidden="true">
              ⇄
            </span>

            <label className="nx-select-group">
              <span>TARGET ENTITY</span>
              <select
                value={targetId}
                onChange={(e) => setTargetId(e.target.value)}
                aria-label="Select target entity for shortest path query"
              >
                {NEXUS_ENGINE_NODES.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.label} ({n.sublabel})
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="nx-bfs-presets">
            <button
              type="button"
              className={`nx-chip ${
                sourceId === 'nx-arjun' && targetId === 'nx-kavita' ? 'is-active' : ''
              }`}
              onClick={() => {
                setSourceId('nx-arjun');
                setTargetId('nx-kavita');
              }}
            >
              Bridge Path Example
            </button>
            <button
              type="button"
              className={`nx-chip ${
                sourceId === 'nx-arjun' && targetId === 'nx-rao' ? 'is-active' : ''
              }`}
              onClick={() => {
                setSourceId('nx-arjun');
                setTargetId('nx-rao');
              }}
            >
              Unlinked Entity (Empty Path)
            </button>
          </div>
        </div>

        <div className="nx-engine-layout">
          {/* Interactive Graph Canvas */}
          <div className="nx-engine-canvas">
            <svg
              viewBox="0 0 845 350"
              className="nx-engine-svg"
              role="img"
              aria-label="NetworkX entity connection graph showing confirmed entities, clusters, and unlinked node"
            >
              {NEXUS_ENGINE_EDGES.map((edge) => {
                const a = NEXUS_ENGINE_NODES.find((n) => n.id === edge.from)!;
                const b = NEXUS_ENGINE_NODES.find((n) => n.id === edge.to)!;
                const inPath = Boolean(pathResult?.edgeIds.includes(edge.id));
                const mx = (a.x + b.x) / 2;
                const my = (a.y + b.y) / 2 - 8;

                return (
                  <g key={edge.id} className={inPath ? 'nx-bfs-edge is-path' : 'nx-bfs-edge'}>
                    <line
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke={inPath ? '#65BDD0' : 'rgba(160, 173, 181, 0.25)'}
                      strokeWidth={inPath ? 2.8 : 1.3}
                      strokeDasharray={inPath ? undefined : '4 4'}
                    />
                    <text
                      x={mx}
                      y={my}
                      textAnchor="middle"
                      className={`nx-engine-edge-label ${inPath ? 'is-path' : ''}`}
                    >
                      {edge.relation}
                    </text>
                  </g>
                );
              })}

              {NEXUS_ENGINE_NODES.map((node) => {
                const inPath = Boolean(pathResult?.nodeIds.includes(node.id));
                const color = ENGINE_KIND_COLOR[node.kind];

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    className={`nx-engine-node ${inPath ? 'is-path' : ''}`}
                  >
                    {node.isBridge && (
                      <circle
                        r="24"
                        fill="none"
                        stroke="rgba(217, 168, 95, 0.45)"
                        strokeDasharray="3 3"
                      />
                    )}
                    {renderNodeShape(node.kind, color, inPath)}
                    <text y="33" textAnchor="middle" className="nx-node-label">
                      {node.label}
                    </text>
                    {node.crossCaseTag && (
                      <text y="-24" textAnchor="middle" className="nx-node-badge">
                        {node.crossCaseTag}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Bounded BFS Result Panel */}
          <aside className="nx-bfs-readout" aria-live="polite">
            {pathResult ? (
              <>
                <div className="nx-bfs-readout__head">
                  <span className="nx-micro-label nx-micro-label--cyan">
                    CONFIRMED PATH LOCATED (BOUNDED BFS)
                  </span>
                  <span className="nx-status-pill nx-status-pill--sage">
                    HOP COUNT: {pathResult.edgeIds.length}
                  </span>
                </div>
                <p className="nx-bfs-route-summary">
                  <strong>{sourceNode.label}</strong> →{' '}
                  {pathResult.nodeIds.map((nid, idx) => {
                    const label = NEXUS_ENGINE_NODES.find((n) => n.id === nid)?.label;
                    return (
                      <span key={nid}>
                        {label}
                        {idx < pathResult.nodeIds.length - 1 ? ' → ' : ''}
                      </span>
                    );
                  })}
                </p>
                <div className="nx-bfs-steps">
                  {pathResult.edgeIds.map((eid) => {
                    const e = NEXUS_ENGINE_EDGES.find((x) => x.id === eid)!;
                    const fromLabel = NEXUS_ENGINE_NODES.find((x) => x.id === e.from)?.label;
                    const toLabel = NEXUS_ENGINE_NODES.find((x) => x.id === e.to)?.label;
                    return (
                      <div key={eid} className="nx-bfs-step">
                        <strong>
                          {fromLabel} —[{e.relation}]→ {toLabel}
                        </strong>
                        <span>Provenance: {e.evidenceRef}</span>
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="nx-bfs-empty">
                <span className="nx-micro-label nx-micro-label--coral">
                  NO CONFIRMED PATH FOUND // HONEST EMPTY STATE
                </span>
                <h4>
                  No verified path links {sourceNode.label} to {targetNode.label}
                </h4>
                <p>
                  Because NEXUS restricts NetworkX traversal strictly to human-confirmed
                  relationships, disjoint or unverified leads stay unconnected rather than inventing
                  plausible paths.
                </p>
              </div>
            )}
          </aside>
        </div>

        {/* Capabilities Strip */}
        <div className="nx-cap-grid">
          {NETWORK_CAPABILITIES.map((cap) => (
            <article key={cap.title} className="nx-card">
              <h3 className="nx-card__title">{cap.title}</h3>
              <p className="nx-card__copy">{cap.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
