import { useState } from 'react';
import {
  NEXUS_CASE_WALL_EDGES,
  NEXUS_CASE_WALL_NODES,
  type NexusEntityKind,
  type NexusGraphEdge,
  type NexusGraphNode,
} from '../../../data/nexusExperience';

const KIND_COLOR: Record<NexusEntityKind, string> = {
  case: '#D9A85F',
  person: '#65BDD0',
  vehicle: '#91B49B',
  location: '#D9A85F',
  organization: '#E9EEF1',
  document: '#A0ADB5',
  evidence: '#D47D72',
};

const KIND_LABEL: Record<NexusEntityKind, string> = {
  case: 'Confirmed Case',
  person: 'Person',
  vehicle: 'Vehicle',
  location: 'Location',
  organization: 'Organization',
  document: 'Document',
  evidence: 'Evidence Exhibit',
};

export function renderNodeShape(kind: NexusEntityKind, color: string, selected: boolean) {
  const strokeWidth = selected ? 2.6 : 1.7;
  const fill = '#111920';

  switch (kind) {
    case 'case':
      return (
        <polygon
          points="0,-24 21,-12 21,12 0,24 -21,12 -21,-12"
          fill="#172129"
          stroke={color}
          strokeWidth={strokeWidth}
        />
      );
    case 'vehicle':
      return (
        <polygon
          points="0,-18 18,0 0,18 -18,0"
          fill={fill}
          stroke={color}
          strokeWidth={strokeWidth}
        />
      );
    case 'location':
      return (
        <polygon
          points="0,-19 17,14 -17,14"
          fill={fill}
          stroke={color}
          strokeWidth={strokeWidth}
        />
      );
    case 'organization':
      return (
        <rect
          x="-15"
          y="-15"
          width="30"
          height="30"
          rx="4"
          fill={fill}
          stroke={color}
          strokeWidth={strokeWidth}
        />
      );
    case 'document':
    case 'evidence':
      return (
        <rect
          x="-17"
          y="-13"
          width="34"
          height="26"
          rx="2"
          fill={fill}
          stroke={color}
          strokeWidth={strokeWidth}
        />
      );
    case 'person':
    default:
      return (
        <circle
          r="16"
          fill={fill}
          stroke={color}
          strokeWidth={strokeWidth}
        />
      );
  }
}

/**
 * Opening Centerpiece: Interactive Synthetic Case Wall Network.
 * Hovering reveals type/description; clicking nodes or edges isolates evidence paths.
 */
export function NexusCaseWallHero() {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  const selectedNode: NexusGraphNode | null =
    NEXUS_CASE_WALL_NODES.find((n) => n.id === selectedNodeId) ?? null;
  const selectedEdge: NexusGraphEdge | null =
    NEXUS_CASE_WALL_EDGES.find((e) => e.id === selectedEdgeId) ?? null;
  const hoveredNode: NexusGraphNode | null =
    NEXUS_CASE_WALL_NODES.find((n) => n.id === hoveredNodeId) ?? null;

  const isEdgeHighlighted = (edge: NexusGraphEdge) => {
    if (selectedEdgeId) return edge.id === selectedEdgeId;
    if (selectedNodeId) return edge.from === selectedNodeId || edge.to === selectedNodeId;
    return false;
  };

  const isNodeHighlighted = (nodeId: string) => {
    if (!selectedNodeId && !selectedEdgeId) return true;
    if (selectedNodeId) {
      if (nodeId === selectedNodeId) return true;
      return NEXUS_CASE_WALL_EDGES.some(
        (e) =>
          (e.from === selectedNodeId && e.to === nodeId) ||
          (e.to === selectedNodeId && e.from === nodeId),
      );
    }
    if (selectedEdge) {
      return nodeId === selectedEdge.from || nodeId === selectedEdge.to;
    }
    return true;
  };

  const resetGraph = () => {
    setSelectedNodeId(null);
    setSelectedEdgeId(null);
    setHoveredNodeId(null);
  };

  const activeInspectionNode = hoveredNode ?? selectedNode;

  return (
    <div className="nx-case-wall" aria-label="Interactive Synthetic Investigation Case Wall">
      <div className="nx-case-wall__bar">
        <div className="nx-case-wall__meta">
          <span className="nx-micro-label nx-micro-label--amber">
            COMMAND ROOM // SYNTHETIC CASE WALL
          </span>
          <span className="nx-spec-badge">CLICK NODE OR RELATIONSHIP LINE TO INSPECT</span>
        </div>

        {(selectedNodeId || selectedEdgeId) && (
          <button type="button" className="nx-reset-btn" onClick={resetGraph}>
            Reset Graph
          </button>
        )}
      </div>

      {/* Interactive SVG Case Network over Restrained Geographic Grid */}
      <div className="nx-case-wall__canvas">
        <svg
          viewBox="0 0 820 375"
          className="nx-wall-svg"
          role="img"
          aria-label="Synthetic case network connecting case hub, people, vehicle, location, organization, document, and evidence"
        >
          {/* Subtle geographic sector contour backdrop */}
          <g className="nx-geo-backdrop" aria-hidden="true">
            <path
              d="M 30 90 Q 220 45, 420 110 T 790 85"
              fill="none"
              stroke="rgba(101, 189, 208, 0.08)"
              strokeDasharray="6 8"
            />
            <path
              d="M 40 285 Q 250 235, 435 280 T 785 260"
              fill="none"
              stroke="rgba(217, 168, 95, 0.08)"
              strokeDasharray="4 7"
            />
            <circle
              cx="410"
              cy="185"
              r="142"
              fill="none"
              stroke="rgba(160, 173, 181, 0.08)"
              strokeDasharray="3 6"
            />
          </g>

          {/* Relationship Lines */}
          {NEXUS_CASE_WALL_EDGES.map((edge) => {
            const fromNode = NEXUS_CASE_WALL_NODES.find((n) => n.id === edge.from);
            const toNode = NEXUS_CASE_WALL_NODES.find((n) => n.id === edge.to);
            if (!fromNode || !toNode) return null;
            const highlighted = isEdgeHighlighted(edge);
            const dimmed = Boolean(selectedNodeId || selectedEdgeId) && !highlighted;
            const midX = (fromNode.x + toNode.x) / 2;
            const midY = (fromNode.y + toNode.y) / 2;

            return (
              <g
                key={edge.id}
                className={`nx-edge-group ${highlighted ? 'is-highlighted' : ''} ${
                  dimmed ? 'is-dimmed' : ''
                }`}
                onClick={() => {
                  setSelectedNodeId(null);
                  setSelectedEdgeId(edge.id);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedNodeId(null);
                    setSelectedEdgeId(edge.id);
                  }
                }}
                aria-label={`Inspect relationship ${edge.relation}: ${edge.evidenceRef}`}
              >
                <line
                  x1={fromNode.x}
                  y1={fromNode.y}
                  x2={toNode.x}
                  y2={toNode.y}
                  className="nx-edge-hit"
                />
                <line
                  x1={fromNode.x}
                  y1={fromNode.y}
                  x2={toNode.x}
                  y2={toNode.y}
                  className={`nx-edge-line ${highlighted ? 'is-active' : ''}`}
                />
                <circle
                  cx={midX}
                  cy={midY}
                  r={highlighted ? 4.5 : 3}
                  className="nx-edge-evidence-dot"
                />
              </g>
            );
          })}

          {/* Confirmed Entity Nodes */}
          {NEXUS_CASE_WALL_NODES.map((node) => {
            const color = KIND_COLOR[node.kind];
            const selected = node.id === selectedNodeId;
            const activeInSelection = isNodeHighlighted(node.id);

            return (
              <g
                key={node.id}
                className={`nx-node-group ${selected ? 'is-selected' : ''} ${
                  activeInSelection ? '' : 'is-dimmed'
                }`}
                transform={`translate(${node.x}, ${node.y})`}
                onMouseEnter={() => setHoveredNodeId(node.id)}
                onMouseLeave={() => setHoveredNodeId(null)}
                onClick={() => {
                  setSelectedEdgeId(null);
                  setSelectedNodeId((prev) => (prev === node.id ? null : node.id));
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedEdgeId(null);
                    setSelectedNodeId((prev) => (prev === node.id ? null : node.id));
                  }
                }}
                tabIndex={0}
                role="button"
                aria-pressed={selected}
                aria-label={`${KIND_LABEL[node.kind]}: ${node.label}`}
              >
                {renderNodeShape(node.kind, color, selected)}
                <text y="34" textAnchor="middle" className="nx-node-label">
                  {node.label}
                </text>
                <text y="45" textAnchor="middle" className="nx-node-kind">
                  {KIND_LABEL[node.kind]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Live Inspection Readout */}
      <div className="nx-case-wall__inspector" role="status" aria-live="polite">
        {selectedEdge ? (
          <div>
            <span className="nx-micro-label nx-micro-label--cyan">
              SELECTED RELATIONSHIP // {selectedEdge.relation}
            </span>
            <p className="nx-inspector-line">
              <strong>Supporting Evidence:</strong> {selectedEdge.evidenceRef} ({selectedEdge.weightLabel})
            </p>
          </div>
        ) : activeInspectionNode ? (
          <div>
            <span className="nx-micro-label nx-micro-label--amber">
              {hoveredNode ? 'HOVERED ENTITY' : 'SELECTED ENTITY'} //{' '}
              {KIND_LABEL[activeInspectionNode.kind].toUpperCase()}
              {activeInspectionNode.crossCaseTag ? ` · ${activeInspectionNode.crossCaseTag}` : ''}
            </span>
            <p className="nx-inspector-line">
              <strong>{activeInspectionNode.label}:</strong> {activeInspectionNode.description}
            </p>
          </div>
        ) : (
          <div>
            <span className="nx-micro-label nx-micro-label--sage">
              CONFIRMED GRAPH READY // 8 SYNTHETIC NODES · 9 EVIDENCE-BOUND EDGES
            </span>
            <p className="nx-inspector-line">
              Hover any entity to preview its confirmed metadata, select a node to isolate connected
              links, or click an edge marker to inspect document provenance.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
