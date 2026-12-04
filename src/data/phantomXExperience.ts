export interface CapabilityDetail {
  id: string;
  label: string;
  explanation: string;
}

export interface StackGroup {
  id: string;
  layer: string;
  role: string;
  items: readonly string[];
}

export interface EngineeringHighlight {
  id: string;
  code: string;
  title: string;
  detail: string;
}

export const PHANTOM_X_REPO_URL = 'https://github.com/Rushikesh743-maker/PHANTOM_X';
export const PHANTOM_X_COMMIT_URL =
  'https://github.com/Rushikesh743-maker/PHANTOM_X/commit/d1ced8388a46fe73d1739b1e3f8f665958512478';

export const PHANTOM_X_ARCHITECTURE_STAGES = [
  {
    id: 'observations',
    step: '01',
    title: 'Application Observations',
    summary: 'Sanitized HTTP traffic records, hashed session tokens, status codes, and latency telemetry.',
    detail:
      'Captures normalized API paths and structural schemas while stripping secrets, bearer headers, cookies, and credentials into [REDACTED] placeholders before storage.',
  },
  {
    id: 'modeling',
    step: '02',
    title: 'Behavioral Modeling',
    summary: 'Normalized endpoints, inferred payload schemas, statistical latency profiles, and Markov transitions.',
    detail:
      'Compiles repeatable empirical baselines (DRAFT -> ACTIVE -> SUPERSEDED) with sample-count gating so transient noise does not establish premature baselines.',
  },
  {
    id: 'intelligence',
    step: '03',
    title: 'Application Intelligence',
    summary: 'Workflow journey graphs plus declared-vs-observed role and resource mappings.',
    detail:
      'Member 1 scope (Features 04–06): connects behavioral baselines with reconstructed session workflows and provenance-separated role/resource graphs.',
  },
  {
    id: 'testing',
    step: '04',
    title: 'Controlled Security Assessment',
    summary: 'Scoped asynchronous task queues evaluating candidate attack paths with HTTPX boundaries.',
    detail:
      'Uses behavioral, workflow, and discrepancy context so security testing workflows target meaningful application state rather than blind endpoint lists.',
  },
  {
    id: 'evidence',
    step: '05',
    title: 'Evidence & Reporting',
    summary: 'Traceable observation references, audit trails, and clear analytical boundary disclaimers.',
    detail:
      'Links deviations and discrepancies back to sanitized evidence UUIDs while distinguishing statistical drift from confirmed vulnerabilities.',
  },
] as const;

export const FEATURE_04_CAPABILITIES: readonly CapabilityDetail[] = [
  {
    id: 'obs-sanitize',
    label: 'Behavioral observation ingestion & sanitization',
    explanation:
      'Validates incoming API telemetry and strips sensitive keys (tokens, passwords, session cookies) to [REDACTED] prior to persistence.',
  },
  {
    id: 'ep-norm',
    label: 'Endpoint normalization & profiling',
    explanation:
      'Collapses UUIDs and integer IDs into parameterized routes (METHOD:/resource/{id}) to group observations cleanly by logical endpoint.',
  },
  {
    id: 'schema-inf',
    label: 'Request & response schema inference',
    explanation:
      'Extracts structural field shapes and value types across observed payloads without indexing confidential field contents.',
  },
  {
    id: 'status-latency',
    label: 'Status-code distribution & latency statistics',
    explanation:
      'Tracks status code frequency breakdowns (2xx, 4xx, 5xx) alongside min, average, max, and P95 latency statistics.',
  },
  {
    id: 'markov-prob',
    label: 'Endpoint transition learning (Markov probabilities)',
    explanation:
      'Computes conditional transition likelihoods P(next | current) from sequential endpoint calls within session groups.',
  },
  {
    id: 'version-baseline',
    label: 'Versioned behavioral baseline management',
    explanation:
      'Manages baseline lifecycle (DRAFT, ACTIVE, SUPERSEDED, ARCHIVED) with evidence gating (N >= 5, confidence >= 0.2) and a single-active invariant.',
  },
  {
    id: 'drift-eval',
    label: 'Drift & anomaly evaluation',
    explanation:
      'Compares recent observations against the active versioned baseline profile on demand via /api/v1/behavioral-twin/drift/evaluate.',
  },
  {
    id: 'drift-types',
    label: 'Status-code, schema, sequence & latency drift detection',
    explanation:
      'Identifies unexpected status shifts, structural payload field changes, unmodeled step transitions, and P95 latency regressions.',
  },
  {
    id: 'anomaly-lifecycle',
    label: 'Anomaly lifecycle management',
    explanation:
      'Supports operator review states (OPEN, ACKNOWLEDGED, RESOLVED) with audit notes and explicit statistical-anomaly notices.',
  },
];

export const FEATURE_05_CAPABILITIES: readonly CapabilityDetail[] = [
  {
    id: 'session-hash',
    label: 'Session grouping via hashed session identifiers',
    explanation:
      'Groups traffic using SHA-256 session_token_hash values; unattributed requests remain isolated single-event traces to prevent false merging.',
  },
  {
    id: 'chrono-recon',
    label: 'Chronological journey reconstruction',
    explanation:
      'Orders observations by observed_at timestamps inside each session trace to assemble clean step-by-step sequences.',
  },
  {
    id: 'prefix-cluster',
    label: 'Path clustering & shared-prefix discovery',
    explanation:
      'Groups recurring endpoint sequences and identifies shared multi-step entry prefixes across multiple independent sessions.',
  },
  {
    id: 'branching-id',
    label: 'Branching workflow identification',
    explanation:
      'Detects sessions that share a common multi-step prefix (e.g., 2+ shared steps) before diverging across distinct downstream routes.',
  },
  {
    id: 'cyclic-detect',
    label: 'Cyclic workflow detection',
    explanation:
      'Recognizes repeating steps within a session trace and flags interactive loop patterns under WorkflowType.CYCLIC.',
  },
  {
    id: 'dropout-detect',
    label: 'Abandoned journey & dropout-step detection',
    explanation:
      'Flags shorter paths that form proper prefixes of frequent longer workflows as ABANDONED and indexes the exact dropout_step_index.',
  },
  {
    id: 'confidence-score',
    label: 'Sample-based confidence calculation',
    explanation:
      'Combines logarithmic sample saturation (log(1 + sample_count) / log(1 + 10)) with step reliability (1 - error_rate * 0.5).',
  },
  {
    id: 'directed-graph',
    label: 'Interactive directed workflow graph generation',
    explanation:
      'Compiles backend WorkflowNodeSchema and WorkflowEdgeSchema structures directly rendered through @xyflow/react in the UI.',
  },
  {
    id: 'supporting-evidence',
    label: 'Supporting observation evidence',
    explanation:
      'Links workflow steps and edges to sanitized telemetry records via /api/v1/workflows/{workflow_id}/evidence.',
  },
];

export const FEATURE_06_CAPABILITIES: readonly CapabilityDetail[] = [
  {
    id: 'declared-ingest',
    label: 'Declared role & resource relationship ingestion',
    explanation:
      'Ingests configured ApplicationRole permissions and declared ResourceRelationship specifications with source provenance marked DECLARED.',
  },
  {
    id: 'observed-role-ep',
    label: 'Observed role-endpoint relationship discovery',
    explanation:
      'Extracts empirical links between role claims and accessed endpoints alongside separated 2xx / 4xx / 5xx telemetry counters.',
  },
  {
    id: 'identity-role',
    label: 'Identity-role relationship discovery',
    explanation:
      'Associates SHA-256 hashed session/identity tokens (IDENTITY_ASSIGNED_ROLE) with role labels observed in sanitized traffic.',
  },
  {
    id: 'resource-map',
    label: 'Resource relationship mapping',
    explanation:
      'Connects roles and endpoints to domain entities cleanly across REST exploration views and graph nodes.',
  },
  {
    id: 'url-containment',
    label: 'Structural containment inference from URL hierarchies',
    explanation:
      'Infers hierarchical STRUCTURAL_CONTAINMENT relationships from nested API paths (/{parent}/{id}/{child}) with confidence capped at 0.60 and zero ownership claims.',
  },
  {
    id: 'access-overlap',
    label: 'Observed access-overlap analysis',
    explanation:
      'Computes Jaccard endpoint-set overlap between roles as OBSERVED_ACCESS_OVERLAP (capped at 0.65) without ever inferring formal role inheritance.',
  },
  {
    id: 'discrepancy-analysis',
    label: 'Declared-vs-observed discrepancy analysis',
    explanation:
      'Classifies policy alignment neutrally (ALIGNED, DECLARED_NOT_OBSERVED, OBSERVED_NOT_DECLARED, EVIDENCE_INSUFFICIENT) rather than declaring automatic flaws.',
  },
  {
    id: 'evidence-inspect',
    label: 'Evidence inspection & sanitization',
    explanation:
      'Surfaces request outcomes, request-scoped HTTP 403 disclaimers, and redacted telemetry schemas in EvidenceDetailModal.tsx.',
  },
  {
    id: 'rel-graph',
    label: 'Interactive relationship graph visualization',
    explanation:
      'Separates Roles, Identities, Resources, and Endpoints cleanly via distinct @xyflow/react nodes and solid/animated/dashed provenance edges.',
  },
];

/**
 * Verified exclusively against `PHANTOM_X/frontend/package.json`,
 * `PHANTOM_X/backend/requirements.txt`, and `PHANTOM_X/docker-compose.yml`.
 */
export const PHANTOM_X_STACK_GROUPS: readonly StackGroup[] = [
  {
    id: 'frontend',
    layer: 'LAYER 01 // FRONTEND CONSOLE',
    role: 'Reactive security UI, graph visualizations, and cached query state',
    items: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'TanStack Query',
      'React Flow (@xyflow/react)',
      'Lucide React',
    ],
  },
  {
    id: 'backend',
    layer: 'LAYER 02 // INTELLIGENCE API & ENGINE',
    role: 'Async FastAPI services, domain models, and statistical analysis engines',
    items: ['Python', 'FastAPI', 'Pydantic', 'SQLAlchemy'],
  },
  {
    id: 'infra',
    layer: 'LAYER 03 // PERSISTENCE & ASYNC WORKERS',
    role: 'Relational migrations, isolated test DB, broker queues, and container orchestration',
    items: [
      'PostgreSQL',
      'SQLite (aiosqlite)',
      'Alembic',
      'Redis',
      'Celery',
      'Docker / Docker Compose',
    ],
  },
  {
    id: 'security-comms',
    layer: 'LAYER 04 // SECURITY & COMMUNICATION',
    role: 'Tenant authorization boundaries, real-time sockets, and bounded probing',
    items: [
      'JWT (python-jose)',
      'Role-Based Access Control',
      'REST APIs',
      'WebSockets',
      'Controlled HTTPX execution',
    ],
  },
];

export const PHANTOM_X_ENGINEERING_DECISIONS: readonly EngineeringHighlight[] = [
  {
    id: 'tenant-isolation',
    code: 'DECISION // 01',
    title: 'Multi-tenant isolation at the organization boundary',
    detail:
      'All digital twin, workflow, and mapping queries filter strictly by current_user.organization_id; foreign-tenant lookups return HTTP 404 to prevent ID enumeration.',
  },
  {
    id: 'evidence-sanitization',
    code: 'DECISION // 02',
    title: 'Recursive sanitization of sensitive evidence',
    detail:
      'Credentials, JWTs, bearer headers, passwords, and session keys are recursively scrubbed to [REDACTED] before telemetry is stored or returned.',
  },
  {
    id: 'hashed-identifiers',
    code: 'DECISION // 03',
    title: 'SHA-256 hashed session and identity identifiers',
    detail:
      'Session grouping and identity mapping use deterministic session_token_hash digests rather than raw session secrets or unredacted user tokens.',
  },
  {
    id: 'empirical-confidence',
    code: 'DECISION // 04',
    title: 'Bounded empirical confidence scoring',
    detail:
      'Workflows use logarithmic sample-size saturation; inferred structural containment (<= 0.60) and access overlap (<= 0.65) stay strictly capped below certainty.',
  },
  {
    id: 'versioned-baselines',
    code: 'DECISION // 05',
    title: 'Versioned behavioral baselines with evidence gating',
    detail:
      'Baselines require minimum evidence thresholds before activation (N >= 5, confidence >= 0.2) and enforce a single-active invariant per application.',
  },
  {
    id: 'observed-vs-policy',
    code: 'DECISION // 06',
    title: 'Explicit split between observed traffic & confirmed policy',
    detail:
      'HTTP 2xx outcomes never imply EXPLICIT_ALLOW, and HTTP 403 denials are scoped strictly to the tested request context.',
  },
  {
    id: 'neutral-discrepancies',
    code: 'DECISION // 07',
    title: 'Evidence-backed discrepancy classification',
    detail:
      'Deltas between declared specifications and runtime observations are surfaced as neutral categories (ALIGNED, DECLARED_NOT_OBSERVED, OBSERVED_NOT_DECLARED) rather than automatic exploit verdicts.',
  },
  {
    id: 'provenance-separation',
    code: 'DECISION // 08',
    title: 'Provenance separation across relationship graphs',
    detail:
      'Role, identity, endpoint, and resource links preserve their exact provenance (Declared, Observed, or Inferred) so structural URL nesting or endpoint overlap is never misread as ownership or formal role inheritance.',
  },
];
