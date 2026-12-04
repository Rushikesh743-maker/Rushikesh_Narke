export type NexusEntityKind =
  | 'case'
  | 'person'
  | 'vehicle'
  | 'location'
  | 'organization'
  | 'document'
  | 'evidence';

export interface NexusGraphNode {
  id: string;
  kind: NexusEntityKind;
  label: string;
  sublabel: string;
  description: string;
  x: number;
  y: number;
  isBridge?: boolean;
  crossCaseTag?: string;
}

export interface NexusGraphEdge {
  id: string;
  from: string;
  to: string;
  relation: string;
  evidenceRef: string;
  weightLabel: string;
}

export interface NexusPipelineStage {
  id: string;
  step: string;
  title: string;
  summary: string;
  details: string;
  artifacts: string;
}

export interface NexusContradictionItem {
  id: string;
  kind: 'Timeline' | 'Location' | 'Relationship' | 'Evidence Claim';
  title: string;
  statementA: string;
  statementB: string;
  sourceRefs: string;
  statusNote: string;
}

export interface NexusHypothesisItem {
  id: string;
  code: string;
  title: string;
  supportPoints: number;
  pathScore: number;
  conflictPenalty: number;
  summary: string;
  citations: readonly string[];
}

export interface NexusTimelineEvent {
  id: string;
  timeLabel: string;
  dateLabel: string;
  title: string;
  locationId: string | null;
  locationLabel: string;
  evidenceRef: string;
  note: string;
  gapAfter?: string;
}

export interface NexusGeoMarker {
  id: string;
  label: string;
  sector: string;
  x: number;
  y: number;
  linkedEventIds: readonly string[];
  evidenceRef: string;
}

export interface NexusCandidateItem {
  id: string;
  sourceDoc: string;
  snippetRef: string;
  snippet: string;
  candidateLabel: string;
  relationHint: string;
  defaultDecision: 'confirmed' | 'candidate' | 'rejected';
  rationale: string;
}

export interface NexusCopilotLocale {
  code: 'en' | 'hi' | 'mr' | 'ur';
  label: string;
  dir: 'ltr' | 'rtl';
  question: string;
  intent: string;
  confidenceBasis: string;
  answer: string;
  citations: readonly string[];
  linkedRecords: readonly string[];
}

export const NEXUS_REPO_URL = 'https://github.com/Rushikesh743-maker/Nexus_2.0';

export const NEXUS_CASE_WALL_NODES: readonly NexusGraphNode[] = [
  {
    id: 'cw-case',
    kind: 'case',
    label: 'CASE // SYN-04',
    sublabel: 'Primary Confirmed Workspace',
    description: 'Synthetic port transit discrepancy investigation containing 4 confirmed documents.',
    x: 410,
    y: 185,
  },
  {
    id: 'cw-arjun',
    kind: 'person',
    label: 'A. Deshmukh',
    sublabel: 'Person · Confirmed Dispatch Lead',
    description: 'Named in two signed gate manifests; confirmed reviewer-verified node.',
    x: 225,
    y: 96,
    isBridge: true,
  },
  {
    id: 'cw-kavita',
    kind: 'person',
    label: 'K. Solanki',
    sublabel: 'Person · Confirmed Broker',
    description: 'Listed as customs signatory across freight voucher entries.',
    x: 595,
    y: 96,
  },
  {
    id: 'cw-org',
    kind: 'organization',
    label: 'Meridian Freight Ltd.',
    sublabel: 'Organization · Cross-Case Node',
    description: 'Appears in synthetic Case SYN-04 and Case SYN-09 vendor registries.',
    x: 645,
    y: 235,
    crossCaseTag: 'Linked to SYN-09',
  },
  {
    id: 'cw-vehicle',
    kind: 'vehicle',
    label: 'TRK-SYN-409',
    sublabel: 'Vehicle · Flatbed Carrier',
    description: 'Recorded at Dockyard Gate B inside CSV telemetry ledger.',
    x: 175,
    y: 245,
  },
  {
    id: 'cw-location',
    kind: 'location',
    label: 'Warehouse Berth 04',
    sublabel: 'Location · Confirmed Site',
    description: 'Geo-referenced synthetic berth extracted from facility inspection PDF.',
    x: 410,
    y: 52,
  },
  {
    id: 'cw-doc',
    kind: 'document',
    label: 'Manifest_04B.csv',
    sublabel: 'Document · Row-Indexed Source',
    description: 'SHA-256 deduplicated CSV holding 18 timestamped gate dispatch entries.',
    x: 270,
    y: 318,
  },
  {
    id: 'cw-ev',
    kind: 'evidence',
    label: 'EV-12 // Seal Audit',
    sublabel: 'Evidence · Verified Exhibit',
    description: 'High-impact exhibit bridging Berth 04 arrival and Carrier TRK-SYN-409.',
    x: 555,
    y: 318,
  },
];

export const NEXUS_CASE_WALL_EDGES: readonly NexusGraphEdge[] = [
  {
    id: 'e-case-arjun',
    from: 'cw-case',
    to: 'cw-arjun',
    relation: 'SUBJECT_IN',
    evidenceRef: 'PDF Affidavit p.2 / ln.14',
    weightLabel: 'Confirmed · Primary',
  },
  {
    id: 'e-arjun-loc',
    from: 'cw-arjun',
    to: 'cw-location',
    relation: 'SIGNED_ACCESS_AT',
    evidenceRef: 'EV-12 // Gate Registry #108',
    weightLabel: 'Confirmed · Timestamped',
  },
  {
    id: 'e-arjun-veh',
    from: 'cw-arjun',
    to: 'cw-vehicle',
    relation: 'DISPATCHED',
    evidenceRef: 'Manifest_04B.csv · Row 12',
    weightLabel: 'Confirmed · Direct',
  },
  {
    id: 'e-case-kavita',
    from: 'cw-case',
    to: 'cw-kavita',
    relation: 'BROKER_OF_RECORD',
    evidenceRef: 'Customs Voucher TXT ln.41',
    weightLabel: 'Confirmed · Primary',
  },
  {
    id: 'e-kavita-org',
    from: 'cw-kavita',
    to: 'cw-org',
    relation: 'REPRESENTED',
    evidenceRef: 'Vendor Schedule PDF p.4',
    weightLabel: 'Confirmed · Cross-Case',
  },
  {
    id: 'e-org-ev',
    from: 'cw-org',
    to: 'cw-ev',
    relation: 'CONSIGNEE_ON',
    evidenceRef: 'EV-12 // Seal Inspection p.1',
    weightLabel: 'Confirmed · Exhibit Link',
  },
  {
    id: 'e-veh-doc',
    from: 'cw-vehicle',
    to: 'cw-doc',
    relation: 'LOGGED_IN',
    evidenceRef: 'Manifest_04B.csv · Row 12–15',
    weightLabel: 'Confirmed · Telemetry Row',
  },
  {
    id: 'e-ev-case',
    from: 'cw-ev',
    to: 'cw-case',
    relation: 'ATTACHED_TO',
    evidenceRef: 'Case Evidence Register #E-12',
    weightLabel: 'Confirmed · Critical Node',
  },
  {
    id: 'e-loc-kavita',
    from: 'cw-location',
    to: 'cw-kavita',
    relation: 'INSPECTED_DURING',
    evidenceRef: 'Inspection Memo TXT ln.19',
    weightLabel: 'Confirmed · Same Window',
  },
];

export const NEXUS_FRAGMENT_ITEMS = [
  { id: 'f-docs', label: 'Documents', raw: 'PDF_04.pdf · Row_12.csv', context: 'Source-hashed & line-indexed' },
  { id: 'f-people', label: 'People', raw: '2 unlinked mentions', context: 'Reviewer-confirmed roles' },
  { id: 'f-rel', label: 'Relationships', raw: 'Ambiguous association', context: 'Evidence-bound directed edge' },
  { id: 'f-veh', label: 'Vehicles', raw: 'TRK-SYN-409', context: 'Linked to gate log & handler' },
  { id: 'f-loc', label: 'Locations', raw: 'Berth 04 (unmapped text)', context: 'Explicit coordinates when given' },
  { id: 'f-time', label: 'Timelines', raw: 'Scattered timestamps', context: 'Chronology & 4h 15m gap view' },
  { id: 'f-ev', label: 'Evidence', raw: 'Seal discrepancy note', context: 'Traceable impact & audit log' },
] as const;

export const NEXUS_PIPELINE_STAGES: readonly NexusPipelineStage[] = [
  {
    id: 'intake',
    step: '01',
    title: 'CASE INTAKE',
    summary: 'Create and isolate an investigative case workspace.',
    details:
      'Establishes case ownership, RBAC permissions, and immutable audit logging across the 17-tab workspace before any record enters analysis.',
    artifacts: 'Case Record · Owner Scope · RBAC Policy',
  },
  {
    id: 'ingestion',
    step: '02',
    title: 'DOCUMENT INGESTION',
    summary: 'Upload PDF, TXT, and CSV source files safely.',
    details:
      'Computes content hashes to detect duplicate uploads, validates file encodings, extracts text/rows, and records processing outcomes transparently.',
    artifacts: 'PDF / TXT / CSV · Page/Line/Row Snippets · Hash Check',
  },
  {
    id: 'extraction',
    step: '03',
    title: 'ENTITY EXTRACTION',
    summary: 'Identify candidate people, vehicles, locations, organizations & links.',
    details:
      'Runs deterministic rule-based extraction by default (with optional LLM provider support) and tags every candidate with exact character offsets.',
    artifacts: 'Candidate Entities · Candidate Edges · Source Offsets',
  },
  {
    id: 'review',
    step: '04',
    title: 'INVESTIGATOR REVIEW',
    summary: 'Accept or reject every candidate explicitly before confirmation.',
    details:
      'NEXUS never promotes raw extraction silently. Analysts confirm, edit, or reject each candidate with provenance inspection prior to graph inclusion.',
    artifacts: 'CONFIRMED · REJECTED · UNRESOLVED Audit Decision',
  },
  {
    id: 'graph',
    step: '05',
    title: 'CASE GRAPH',
    summary: 'Build an in-process NetworkX graph over confirmed facts only.',
    details:
      'Constructs versioned in-process graphs directly inside Python/FastAPI using NetworkX—avoiding separate graph-database dependencies while tracking stale findings.',
    artifacts: 'NetworkX In-Process Graph · Freshness Version Stamp',
  },
  {
    id: 'intelligence',
    step: '06',
    title: 'INTELLIGENCE ANALYSIS',
    summary: 'Compute paths, bridges, contradictions, hypotheses, gaps & timelines.',
    details:
      'Runs bounded BFS shortest paths, bridge centrality, clustering, cross-case links, contradiction rules, impact removal simulations, and geospatial views.',
    artifacts: 'Network Metrics · Conflicts · Hypotheses · Timeline/Map',
  },
  {
    id: 'reports',
    step: '07',
    title: 'INVESTIGATION REPORTS',
    summary: 'Inspect explainable findings anchored to verified evidence.',
    details:
      'Delivers deterministic copilot answers (EN/HI/MR/UR) and structured evidence summaries where every claim points directly to its reviewed source.',
    artifacts: 'Verified Citations · Multilingual Copilot · Audit History',
  },
];

export const NEXUS_ENGINE_NODES: readonly NexusGraphNode[] = [
  {
    id: 'nx-arjun',
    kind: 'person',
    label: 'A. Deshmukh',
    sublabel: 'Person · Bridge Entity',
    description: 'High betweenness bridge linking dispatch records to Berth 04 movement.',
    x: 140,
    y: 120,
    isBridge: true,
  },
  {
    id: 'nx-truck',
    kind: 'vehicle',
    label: 'TRK-SYN-409',
    sublabel: 'Vehicle · Transport Unit',
    description: 'Confirmed carrier asset logged in Manifest_04B.csv.',
    x: 140,
    y: 265,
  },
  {
    id: 'nx-berth',
    kind: 'location',
    label: 'Warehouse Berth 04',
    sublabel: 'Location · Facility Zone',
    description: 'Confirmed synthetic port dock location across 2 source documents.',
    x: 345,
    y: 120,
  },
  {
    id: 'nx-seal',
    kind: 'evidence',
    label: 'EV-12 // Seal Audit',
    sublabel: 'Evidence · Exhibit Record',
    description: 'Confirmed audit finding connecting transport timing to consignee.',
    x: 345,
    y: 265,
  },
  {
    id: 'nx-meridian',
    kind: 'organization',
    label: 'Meridian Freight Ltd.',
    sublabel: 'Organization · Cluster B / SYN-09',
    description: 'Shared across synthetic Case SYN-04 and Case SYN-09.',
    x: 560,
    y: 120,
    crossCaseTag: 'Cross-case entity (SYN-09)',
  },
  {
    id: 'nx-kavita',
    kind: 'person',
    label: 'K. Solanki',
    sublabel: 'Person · Confirmed Broker',
    description: 'Confirmed signatory linked to Meridian Freight vouchers.',
    x: 560,
    y: 265,
  },
  {
    id: 'nx-rao',
    kind: 'person',
    label: 'K. Rao (Unlinked)',
    sublabel: 'Person · Isolated Record',
    description: 'Mentioned in Case Intake note without any confirmed connecting relationship yet.',
    x: 745,
    y: 192,
  },
];

export const NEXUS_ENGINE_EDGES: readonly NexusGraphEdge[] = [
  {
    id: 'ne-1',
    from: 'nx-arjun',
    to: 'nx-berth',
    relation: 'SIGNED_ACCESS_AT',
    evidenceRef: 'Gate Registry #108',
    weightLabel: 'Cluster A',
  },
  {
    id: 'ne-2',
    from: 'nx-arjun',
    to: 'nx-truck',
    relation: 'DISPATCHED',
    evidenceRef: 'Manifest_04B.csv Row 12',
    weightLabel: 'Cluster A',
  },
  {
    id: 'ne-3',
    from: 'nx-truck',
    to: 'nx-seal',
    relation: 'SUBJECT_OF_AUDIT',
    evidenceRef: 'EV-12 p.1 ln.8',
    weightLabel: 'Bridge Edge',
  },
  {
    id: 'ne-4',
    from: 'nx-berth',
    to: 'nx-meridian',
    relation: 'LEASED_SLOT',
    evidenceRef: 'Lease Addendum p.3',
    weightLabel: 'Cluster A ↔ B',
  },
  {
    id: 'ne-5',
    from: 'nx-seal',
    to: 'nx-kavita',
    relation: 'COUNTERSIGNED_BY',
    evidenceRef: 'Customs Voucher ln.41',
    weightLabel: 'Cluster B',
  },
  {
    id: 'ne-6',
    from: 'nx-meridian',
    to: 'nx-kavita',
    relation: 'RETAINED_BROKER',
    evidenceRef: 'Vendor Schedule p.4',
    weightLabel: 'Cross-Case Link',
  },
];

/**
 * Bounded BFS over confirmed edges only — never fabricates a path when disjoint.
 */
export function findConfirmedShortestPath(
  sourceId: string,
  targetId: string,
): { nodeIds: string[]; edgeIds: string[] } | null {
  if (sourceId === targetId) return { nodeIds: [sourceId], edgeIds: [] };

  const adj = new Map<string, Array<{ next: string; edgeId: string }>>();
  for (const edge of NEXUS_ENGINE_EDGES) {
    if (!adj.has(edge.from)) adj.set(edge.from, []);
    if (!adj.has(edge.to)) adj.set(edge.to, []);
    adj.get(edge.from)!.push({ next: edge.to, edgeId: edge.id });
    adj.get(edge.to)!.push({ next: edge.from, edgeId: edge.id });
  }

  const queue: Array<{ node: string; nodes: string[]; edges: string[] }> = [
    { node: sourceId, nodes: [sourceId], edges: [] },
  ];
  const visited = new Set<string>([sourceId]);

  while (queue.length > 0) {
    const current = queue.shift()!;
    for (const neighbor of adj.get(current.node) ?? []) {
      if (visited.has(neighbor.next)) continue;
      const nextNodes = [...current.nodes, neighbor.next];
      const nextEdges = [...current.edges, neighbor.edgeId];
      if (neighbor.next === targetId) {
        return { nodeIds: nextNodes, edgeIds: nextEdges };
      }
      visited.add(neighbor.next);
      queue.push({ node: neighbor.next, nodes: nextNodes, edges: nextEdges });
    }
  }

  return null;
}

export const NEXUS_CONTRADICTIONS: readonly NexusContradictionItem[] = [
  {
    id: 'c-time',
    kind: 'Timeline',
    title: 'Gate Exit Recorded Prior to Dock Seal Check',
    statementA: 'Manifest_04B.csv (Row 12): TRK-SYN-409 cleared Outbound Gate at 14:10.',
    statementB: 'EV-12 Inspection PDF (p.1): Seal verification timed at Berth 04 at 14:42.',
    sourceRefs: 'Manifest_04B.csv · EV-12 p.1',
    statusNote: '32-minute temporal inversion flagged for human clock/manual entry check.',
  },
  {
    id: 'c-loc',
    kind: 'Location',
    title: 'Simultaneous Presence in Two Dock Zones',
    statementA: 'Gate Registry #108: Signatory badge swiped at North Gate Checkpoint.',
    statementB: 'Inspection Memo TXT (ln.19): Same signatory recorded inside Berth 04 office.',
    sourceRefs: 'Registry #108 · Memo ln.19',
    statusNote: 'Co-location conflict detected across same 10-minute interval.',
  },
  {
    id: 'c-rel',
    kind: 'Relationship',
    title: 'Unmatched Subcontractor Authorization Scope',
    statementA: 'Vendor Schedule p.4: Meridian Freight restricted to Cold Storage Block.',
    statementB: 'Voucher TXT ln.41: Consignee entry claims General Berth 04 clearance.',
    sourceRefs: 'Schedule p.4 · Voucher ln.41',
    statusNote: 'Permitted scope vs observed transfer relationship diverges.',
  },
  {
    id: 'c-ev',
    kind: 'Evidence Claim',
    title: 'Container Weight Variance Between Two Exhibits',
    statementA: 'EV-07 Weighbridge Slip: Gross payload recorded as 14.2 tonnes.',
    statementB: 'Manifest_04B.csv (Row 14): Declared net + tare logged as 11.6 tonnes.',
    sourceRefs: 'EV-07 · Manifest_04B.csv',
    statusNote: '2.6-tonne discrepancy isolated as structured claim conflict.',
  },
];

export const NEXUS_HYPOTHESES: readonly NexusHypothesisItem[] = [
  {
    id: 'hyp-a',
    code: 'HYP-A',
    title: 'Post-Clearance Backdated Paperwork Entry',
    supportPoints: 68,
    pathScore: 22,
    conflictPenalty: 12,
    summary:
      'Explains both the 14:10 gate timestamp vs 14:42 manual stamp and weighbridge discrepancy if inspection paperwork was logged retroactively.',
    citations: ['EV-12 p.1', 'Manifest_04B.csv Row 12', 'Registry #108'],
  },
  {
    id: 'hyp-b',
    code: 'HYP-B',
    title: 'Split-Shift Clerical Transcription & Clock Drift',
    supportPoints: 54,
    pathScore: 18,
    conflictPenalty: 18,
    summary:
      'Accounts for manual CSV time entry drift between two terminal gates while leaving the 2.6-tonne payload variance unresolved.',
    citations: ['Memo TXT ln.19', 'EV-07 Slip'],
  },
  {
    id: 'hyp-ambig',
    code: 'UNRESOLVED',
    title: 'Insufficient Corroboration Between Gate & Weighbridge',
    supportPoints: 49,
    pathScore: 14,
    conflictPenalty: 8,
    summary:
      'Documents explicitly acknowledge missing intermediate dock logs during the 4h 15m window, keeping competing explanations close.',
    citations: ['Investigation Gap #GAP-02'],
  },
];

export const NEXUS_GAPS = [
  {
    id: 'gap-1',
    type: 'Missing Evidence Around Connected Entities',
    detail: 'Customs signatory K. Solanki connects to Meridian Freight without an uploaded retainer contract.',
  },
  {
    id: 'gap-2',
    type: 'Timeline Gap Detected',
    detail: '4h 15m unrecorded window between 09:55 Inbound Dock Arrival and 14:10 Outbound Manifest.',
  },
  {
    id: 'gap-3',
    type: 'Potential Missing Direct Edge',
    detail: 'TRK-SYN-409 and Meridian Freight co-occur across 2 records but lack a reviewed direct carrier edge.',
  },
  {
    id: 'gap-4',
    type: 'Incomplete Identity Metadata',
    detail: 'Record "K. Rao (Unlinked)" lists surname & initial only; awaiting source clarification.',
  },
] as const;

export const NEXUS_GEO_MARKERS: readonly NexusGeoMarker[] = [
  {
    id: 'loc-north',
    label: 'North Gate Checkpoint',
    sector: 'Sector N-1 · Entry Control',
    x: 115,
    y: 78,
    linkedEventIds: ['ev-t1', 'ev-t3'],
    evidenceRef: 'Registry #108',
  },
  {
    id: 'loc-berth',
    label: 'Warehouse Berth 04',
    sector: 'Sector D-4 · Bonded Storage',
    x: 315,
    y: 122,
    linkedEventIds: ['ev-t2', 'ev-t4'],
    evidenceRef: 'EV-12 Inspection PDF',
  },
  {
    id: 'loc-weigh',
    label: 'Yard Weighbridge',
    sector: 'Sector W-2 · Axle Scale',
    x: 205,
    y: 204,
    linkedEventIds: ['ev-t3'],
    evidenceRef: 'EV-07 Weighbridge Slip',
  },
];

export const NEXUS_TIMELINE_EVENTS: readonly NexusTimelineEvent[] = [
  {
    id: 'ev-t1',
    timeLabel: '09:55',
    dateLabel: 'Day 01 (Synthetic)',
    title: 'TRK-SYN-409 Inbound Gate Check-In',
    locationId: 'loc-north',
    locationLabel: 'North Gate Checkpoint',
    evidenceRef: 'Gate Registry #104',
    note: 'Baseline confirmed arrival timestamp.',
    gapAfter: '4h 15m Timeline Gap (Unlogged Interval)',
  },
  {
    id: 'ev-t2',
    timeLabel: '14:10',
    dateLabel: 'Day 01 (Synthetic)',
    title: 'Outbound Manifest Row Logged',
    locationId: 'loc-berth',
    locationLabel: 'Warehouse Berth 04',
    evidenceRef: 'Manifest_04B.csv Row 12',
    note: 'Precedes Seal Audit stamp by 32m — contradiction active.',
  },
  {
    id: 'ev-t3',
    timeLabel: '14:18',
    dateLabel: 'Day 01 (Synthetic)',
    title: 'Scale Measurement & Gate Proximity',
    locationId: 'loc-weigh',
    locationLabel: 'Yard Weighbridge',
    evidenceRef: 'EV-07 Weighbridge Slip',
    note: 'Temporal proximity within 8 minutes across nearby yard zones.',
  },
  {
    id: 'ev-t4',
    timeLabel: '14:42',
    dateLabel: 'Day 01 (Synthetic)',
    title: 'Seal Audit Exhibit Recorded',
    locationId: 'loc-berth',
    locationLabel: 'Warehouse Berth 04',
    evidenceRef: 'EV-12 Inspection p.1',
    note: 'Confirmed co-location overlap under investigation review.',
  },
  {
    id: 'ev-t5',
    timeLabel: '16:05',
    dateLabel: 'Day 01 (Synthetic)',
    title: 'Secondary Inquiry Memo Filed',
    locationId: null,
    locationLabel: 'Coordinates Unavailable (Omitted by Source Document)',
    evidenceRef: 'Memo TXT ln.29',
    note: 'Demonstrates honest handling: coordinates are left blank when source text omits location geometry.',
  },
];

export const NEXUS_CANDIDATE_SAMPLES: readonly NexusCandidateItem[] = [
  {
    id: 'cand-1',
    sourceDoc: 'Manifest_04B.csv',
    snippetRef: 'Row 12 · Col 4–6',
    snippet: '"TRK-SYN-409 released under dispatch auth A. Deshmukh at 14:10 hrs."',
    candidateLabel: 'A. Deshmukh —[DISPATCHED]→ TRK-SYN-409',
    relationHint: 'Confirmed carrier link with CSV row anchor',
    defaultDecision: 'confirmed',
    rationale: 'Backed by verifiable CSV row & matching gate registry timestamp.',
  },
  {
    id: 'cand-2',
    sourceDoc: 'Inspection_Note.txt',
    snippetRef: 'Line 29 · Free-text',
    snippet: '"Clerk K. Rao possibly contacted external haulier regarding delay."',
    candidateLabel: 'K. Rao —[CONTACTED]→ Unknown Haulier',
    relationHint: 'Ambiguous hearsay mention ("possibly")',
    defaultDecision: 'candidate',
    rationale: 'Held in Candidate Review queue — excluded from confirmed NetworkX graph until corroborated.',
  },
  {
    id: 'cand-3',
    sourceDoc: 'OCR_Header_Fragment.txt',
    snippetRef: 'Line 02 · Noise Header',
    snippet: '"PORT DEPT CODE: B-04 / SERIAL #0091"',
    candidateLabel: 'B-04 Portal —[ORGANIZATION]→ Unknown',
    relationHint: 'False-positive alphanumeric extraction noise',
    defaultDecision: 'rejected',
    rationale: 'Explicitly rejected during human review so code fragments never pollute case intelligence.',
  },
];

export const NEXUS_COPILOT_LOCALES: readonly NexusCopilotLocale[] = [
  {
    code: 'en',
    label: 'English',
    dir: 'ltr',
    question: 'What links A. Deshmukh to Meridian Freight Ltd. in confirmed records?',
    intent: 'shortest_confirmed_path + evidence_citation',
    confidenceBasis: 'High grounded support (2 confirmed 3-hop paths across approved exhibits)',
    answer:
      'In confirmed synthetic records, A. Deshmukh connects to Meridian Freight Ltd. across a 2-hop confirmed path via Warehouse Berth 04 (lease slot addendum) and a 3-hop path through TRK-SYN-409 → EV-12 Seal Audit → K. Solanki.',
    citations: ['Gate Registry #108', 'Lease Addendum p.3', 'EV-12 p.1', 'Vendor Schedule p.4'],
    linkedRecords: ['A. Deshmukh', 'Warehouse Berth 04', 'Meridian Freight Ltd.', 'EV-12'],
  },
  {
    code: 'hi',
    label: 'हिन्दी (Hindi)',
    dir: 'ltr',
    question: 'पुष्ट रिकॉर्ड्स में A. Deshmukh और Meridian Freight Ltd. के बीच क्या संबंध है?',
    intent: 'shortest_confirmed_path + evidence_citation',
    confidenceBasis: 'उच्च प्रमाणित आधार (स्वीकृत दस्तावेज़ों में 2-हॉप पुष्ट पथ)',
    answer:
      'पुष्ट सिंथेटिक रिकॉर्ड्स के अनुसार A. Deshmukh, Warehouse Berth 04 (लीज़ स्लॉट रिकॉर्ड) के माध्यम से 2-हॉप पथ द्वारा Meridian Freight Ltd. से जुड़े हैं, और EV-12 व K. Solanki के माध्यम से 3-हॉप साक्ष्य श्रृंखला मौजूद है।',
    citations: ['Gate Registry #108', 'Lease Addendum p.3', 'EV-12 p.1'],
    linkedRecords: ['A. Deshmukh', 'Warehouse Berth 04', 'Meridian Freight Ltd.'],
  },
  {
    code: 'mr',
    label: 'मराठी (Marathi)',
    dir: 'ltr',
    question: 'पुष्ट नोंदींमध्ये A. Deshmukh आणि Meridian Freight Ltd. यांचा संबंध काय आहे?',
    intent: 'shortest_confirmed_path + evidence_citation',
    confidenceBasis: 'भक्कम पुष्टीकृत आधार (मंजूर दस्तऐवजांमध्ये २-हॉप दुवा)',
    answer:
      'मंजूर सिंथेटिक नोंदींनुसार A. Deshmukh हे Warehouse Berth 04 (लीझ नोंद) मार्गे २-हॉप पुष्ट मार्गाने Meridian Freight Ltd. शी जोडलेले आहेत; तसेच TRK-SYN-409 व EV-12 द्वारे अतिरिक्त ३-हॉप साक्ष्य दुवा उपलब्ध आहे.',
    citations: ['Gate Registry #108', 'Lease Addendum p.3', 'Vendor Schedule p.4'],
    linkedRecords: ['A. Deshmukh', 'Warehouse Berth 04', 'Meridian Freight Ltd.'],
  },
  {
    code: 'ur',
    label: 'اردو (Urdu)',
    dir: 'rtl',
    question: 'تصدیق شدہ ریکارڈ میں A. Deshmukh اور Meridian Freight Ltd. کے درمیان کیا تعلق ہے؟',
    intent: 'shortest_confirmed_path + evidence_citation',
    confidenceBasis: 'مضبوط شواہد پر مبنی بنیاد (منظور شدہ دستاویزات میں 2-ہاپ تصدیق شدہ راستہ)',
    answer:
      'تصدیق شدہ مصنوعی ریکارڈ کے مطابق A. Deshmukh، Warehouse Berth 04 کے ذریعے دو مراحل کے تصدیق شدہ راستے سے Meridian Freight Ltd. سے جڑے ہوئے ہیں، جبکہ EV-12 اور K. Solanki کے ذریعے تین مراحل کا اضافی شواہد سلسلہ بھی موجود ہے۔',
    citations: ['Gate Registry #108', 'Lease Addendum p.3', 'EV-12 p.1'],
    linkedRecords: ['A. Deshmukh', 'Warehouse Berth 04', 'Meridian Freight Ltd.'],
  },
];

export const NEXUS_ACCOUNTABILITY_CONTROLS = [
  'JWT Authentication & Session Claims',
  'Role-Based Access Control (RBAC)',
  'Strict Case Ownership & Data Isolation',
  'Explicit Investigator Accept / Reject Review Gate',
  'Confirmed-Data-Only In-Process Graph Analysis',
  'Exact Document Snippet / Page / Line / Row Provenance',
  'Immutable Action Audit Trail',
  'Versioned Graph Analysis Snapshots',
  'Stale Finding Preservation Across Graph Edits',
  '17-Tab Unified Case Workspace',
] as const;

export const NEXUS_ARCHITECTURE_TIERS = [
  {
    id: 'frontend',
    layer: '01 // FRONTEND COMMAND WORKSPACE',
    summary: '17-tab case analysis workspace with spatial network, timeline, map, and chart tooling.',
    items: ['React 18', 'JavaScript', 'Vite', 'Tailwind CSS', 'React Flow', 'D3', 'Leaflet', 'Recharts'],
  },
  {
    id: 'backend',
    layer: '02 // API & GOVERNANCE LAYER',
    summary: 'Modular Python REST services enforcing JWT auth, case ownership, and review workflows.',
    items: ['Python', 'FastAPI', 'Pydantic', 'SQLAlchemy', 'REST APIs', 'JWT Authentication'],
  },
  {
    id: 'data',
    layer: '03 // PERSISTENCE & IN-PROCESS INTELLIGENCE',
    summary: 'Relational storage paired with in-process NetworkX analytics (no external graph DB required) and rule-first copilot.',
    items: [
      'PostgreSQL / Supabase',
      'NetworkX (In-Process Graph Engine)',
      'Deterministic Analytical Engines',
      'Deterministic-First Extraction (+ Optional LLM Provider)',
      'Optional Gemini Prose Re-Renderer',
    ],
  },
] as const;

export const NEXUS_SCREENSHOT_SLOTS = [
  'Case Overview & Workspace',
  'Document Ingestion & Review Queue',
  'Entity Relationship Graph (React Flow / D3)',
  'Network Intelligence (Paths & Bridges)',
  'Contradictions, Hypotheses & Impact Analysis',
  'Timeline & Geospatial Intelligence (Leaflet)',
  'Multilingual Deterministic Copilot',
  'Evidence Provenance & Reports',
] as const;
