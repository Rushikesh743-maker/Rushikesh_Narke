export interface AutoValuePipelineStage {
  id: string;
  step: string;
  title: string;
  shortNote: string;
  explanation: string;
}

export interface AutoValueShapDriver {
  id: string;
  label: string;
  direction: 'positive' | 'negative' | 'bidirectional';
  roleNote: string;
}

export interface AutoValueLifecycleOutcome {
  code: 'BUY' | 'KEEP' | 'SELL_NOW' | 'WAIT' | 'REPLACE' | 'INSUFFICIENT_EVIDENCE';
  tone: 'cyan' | 'amber' | 'neutral';
  summary: string;
  triggers: string;
}

export interface AutoValueGarageCapability {
  id: string;
  title: string;
  detail: string;
}

export interface AutoValueStackLayer {
  id: string;
  layer: string;
  focus: string;
  items: readonly string[];
}

export const AUTOVALUE_REPO_URL = 'https://github.com/Rushikesh743-maker/AutoValue';
export const AUTOVALUE_LIVE_URL = 'https://autovalue.antideploy.app/';

export const AUTOVALUE_METHODOLOGICAL_NOTE =
  'AutoValue estimates market value from observed listing asking prices. Actual negotiated transaction prices may differ.';

export const AUTOVALUE_PRICING_CHALLENGES = [
  {
    id: 'inconsistent-text',
    label: 'Inconsistent listing descriptions',
    implication:
      'Raw seller titles and free-text specs frequently mix trim names, fuel variants, and formatting across marketplaces.',
  },
  {
    id: 'asking-spread',
    label: 'Wide asking-price variance',
    implication:
      'Vehicles sharing the same model year often carry noticeably different asking prices depending on listing condition and market supply.',
  },
  {
    id: 'multi-factor',
    label: 'Multi-variable interactions',
    implication:
      'Mileage, manufacturing age, trim variant, engine displacement, and regional city demand interact nonlinearly.',
  },
  {
    id: 'unexplained-number',
    label: 'Beyond a single opaque estimate',
    implication:
      'Buyers and sellers need uncertainty ranges, comparable listings, and clear explanations rather than an unsupported point estimate.',
  },
  {
    id: 'asking-vs-closed',
    label: 'Asking prices vs. completed transactions',
    implication:
      'Public listing prices capture advertised asks rather than final negotiated private or dealer sale figures.',
  },
] as const;

export const AUTOVALUE_PIPELINE_STAGES: readonly AutoValuePipelineStage[] = [
  {
    id: 'ingestion',
    step: '01',
    title: 'MARKET DATA INGESTION',
    shortNote: 'Collect vehicle listings from configured legitimate sources.',
    explanation:
      'Adapter modules gather structured pre-owned vehicle advertisements from configured sources while preserving listing provenance and capture timestamps.',
  },
  {
    id: 'standardization',
    step: '02',
    title: 'DATA STANDARDIZATION',
    shortNote: 'Normalize identity, price, mileage, fuel, transmission, and specs.',
    explanation:
      'Canonicalizes brand names, model strings, variant badges, fuel types, transmission categories, odometer readings, and regional city fields into one schema.',
  },
  {
    id: 'dedup',
    step: '03',
    title: 'DEDUPLICATION & VALIDATION',
    shortNote: 'Identify duplicate candidates and validate records before modeling.',
    explanation:
      'Detects cross-listed or repeated entries and checks numeric bounds and completeness before records enter training datasets or comparable search.',
  },
  {
    id: 'features',
    step: '04',
    title: 'FEATURE ENGINEERING',
    shortNote: 'Prepare vehicle attributes and derived features for machine learning.',
    explanation:
      'Builds structured preprocessing pipelines combining vehicle age, usage intensity, trim encoding, engine displacement, and city signals.',
  },
  {
    id: 'valuation-ml',
    step: '05',
    title: 'MACHINE LEARNING VALUATION',
    shortNote: 'Generate estimates via the tuned XGBoost regression model.',
    explanation:
      'Scores candidate vehicles through a versioned XGBoost regressor paired with conformal empirical residual intervals.',
  },
  {
    id: 'comparables',
    step: '06',
    title: 'COMPARABLE VEHICLES',
    shortNote: 'Identify similar listings and surface real market context.',
    explanation:
      'Ranks matching listings by attribute similarity alongside transparency into listing source and distributional statistics.',
  },
  {
    id: 'explainable',
    step: '07',
    title: 'EXPLAINABLE RESULTS',
    shortNote: 'Present SHAP attribution, uncertainty bounds, and supporting evidence.',
    explanation:
      'Surfaces positive and negative feature drivers alongside 80% conformal bounds, forecast corridors, and ownership recommendations.',
  },
];

export const AUTOVALUE_COMPARABLE_METRICS = [
  {
    id: 'similarity',
    label: 'Vehicle Similarity Matching',
    detail:
      'Scores processed listings against target vehicle brand, model, variant, fuel type, transmission, manufacturing year, and odometer distance.',
  },
  {
    id: 'percentiles',
    label: 'Asking-Price Distribution & Percentiles',
    detail:
      'Computes median, mean, 25th percentile, 75th percentile, minimum, and maximum across matched comparables without hiding outliers.',
  },
  {
    id: 'transparency',
    label: 'Source & Sample Provenance',
    detail:
      'Tracks processed market source origins and warns transparently when rare segments have sparse comparable evidence.',
  },
] as const;

export const AUTOVALUE_SHAP_DRIVERS: readonly AutoValueShapDriver[] = [
  {
    id: 'age',
    label: 'Vehicle Age',
    direction: 'bidirectional',
    roleNote:
      'Captures how newer manufacturing cohorts retain baseline value while advancing age shifts expected depreciation relative to the dataset mean.',
  },
  {
    id: 'odometer',
    label: 'Odometer Reading',
    direction: 'bidirectional',
    roleNote:
      'Reflects cumulative wear intensity; lower-than-average mileage for a cohort pushes valuations upward, while heavier usage pulls downward.',
  },
  {
    id: 'brand-model',
    label: 'Brand & Model',
    direction: 'bidirectional',
    roleNote:
      'Encodes segment positioning and empirical resale demand across manufacturers and core vehicle platforms observed in training data.',
  },
  {
    id: 'variant',
    label: 'Trim Variant',
    direction: 'positive',
    roleNote:
      'Distinguishes base, mid-tier, and flagship trim packages paired with equipment and powertrain differences.',
  },
  {
    id: 'displacement',
    label: 'Engine Displacement (cc)',
    direction: 'bidirectional',
    roleNote:
      'Represents engine tier and performance class alongside fuel and transmission pairing.',
  },
  {
    id: 'location',
    label: 'City & Regional Market',
    direction: 'bidirectional',
    roleNote:
      'Accounts for localized regional supply, demand, and asking-price dispersion across supported cities.',
  },
];

export const AUTOVALUE_FORECAST_HORIZONS = [
  {
    id: '30d',
    label: '30-Day Horizon',
    shortLabel: '30D',
    focus: 'Short-term seasonal pricing movement & immediate market timing signal.',
  },
  {
    id: '90d',
    label: '90-Day Horizon',
    shortLabel: '90D',
    focus: 'Quarter-ahead trajectory highlighting short-horizon hold vs list timing.',
  },
  {
    id: '180d',
    label: '180-Day Horizon',
    shortLabel: '180D',
    focus: 'Mid-horizon depreciation curve with widening uncertainty corridor bounds.',
  },
  {
    id: '365d',
    label: '365-Day Horizon',
    shortLabel: '365D',
    focus: 'One-year annual depreciation envelope across conservative, base & optimistic paths.',
  },
] as const;

export const AUTOVALUE_LIFECYCLE_OUTCOMES: readonly AutoValueLifecycleOutcome[] = [
  {
    code: 'BUY',
    tone: 'cyan',
    summary: 'Favorable entry timing when target pricing sits well inside comparable market benchmarks and near-term depreciation pressure is bounded.',
    triggers: 'Valuation discount relative to comparables + supportive timing alignment',
  },
  {
    code: 'KEEP',
    tone: 'cyan',
    summary: 'Remaining utility and moderate ongoing ownership costs outweigh immediate replacement or liquidation economics.',
    triggers: 'Stabilized annual depreciation + manageable 5-year TCO trajectory',
  },
  {
    code: 'SELL_NOW',
    tone: 'amber',
    summary: 'Current market strength or impending depreciation inflections make realizing present market value preferable to holding longer.',
    triggers: 'Strong sell-timing indicator + rising projected cost per kilometre',
  },
  {
    code: 'WAIT',
    tone: 'neutral',
    summary: 'Decision margins between acting immediately and deferring remain narrow or volatile, favoring patience until clearer signals emerge.',
    triggers: 'Elevated volatility band + narrow counterfactual margin',
  },
  {
    code: 'REPLACE',
    tone: 'amber',
    summary: 'Transitioning into an alternative candidate vehicle improves long-term ownership economics within an acceptable break-even window.',
    triggers: 'Candidate replacement offers lower projected TCO / higher utility ratio',
  },
  {
    code: 'INSUFFICIENT_EVIDENCE',
    tone: 'neutral',
    summary: 'Explicit refusal state returned when historical coverage or comparable evidence is too thin for a defensible lifecycle recommendation.',
    triggers: 'Sparse comparable segment or limited temporal observations',
  },
];

export const AUTOVALUE_GARAGE_CAPABILITIES: readonly AutoValueGarageCapability[] = [
  {
    id: 'agg-value',
    title: 'Aggregate Estimated Market Value',
    detail:
      'Combines individual ML valuations across all vehicles held inside a personal garage portfolio into one consolidated market baseline.',
  },
  {
    id: 'tco-5y',
    title: 'Five-Year Total Cost of Ownership',
    detail:
      'Models projected 5-year ownership costs spanning depreciation, fuel usage, maintenance overhead, and fixed holding expenses.',
  },
  {
    id: 'cost-km',
    title: 'Cost per Kilometre Analysis',
    detail:
      'Normalizes ongoing ownership expense by annual driving distance so heavily driven and idle vehicles can be compared fairly.',
  },
  {
    id: 'priority-rank',
    title: 'Sell-First & Keep-First Prioritization',
    detail:
      'Ranks multi-vehicle holdings to highlight which vehicles deliver strong ongoing value versus which are candidates for liquidation.',
  },
  {
    id: 'redundancy',
    title: 'Vehicle Redundancy Analysis',
    detail:
      'Identifies pairwise functional overlap across garage vehicles serving similar seating, powertrain, or commute profiles.',
  },
  {
    id: 'replacement-breakeven',
    title: 'Replacement Opportunities & Break-Even',
    detail:
      'Evaluates deterministic replacement break-even horizons and interactive what-if ownership scenarios (hold, consolidate, or swap).',
  },
];

/**
 * Verified strictly against `AutoValue/requirements.txt`,
 * `AutoValue/frontend/package.json`, and `AutoValue/docker-compose.yml`.
 */
export const AUTOVALUE_STACK_GROUPS: readonly AutoValueStackLayer[] = [
  {
    id: 'ml',
    layer: '01 // MACHINE LEARNING & DATA SCIENCE',
    focus: 'Regression modeling, conformal intervals, SHAP attributions & preprocessing',
    items: ['Python', 'XGBoost', 'scikit-learn', 'SHAP', 'Pandas', 'NumPy'],
  },
  {
    id: 'backend',
    layer: '02 // BACKEND SERVICES & API',
    focus: 'Typed valuation, forecast, lifecycle, garage & shareable report endpoints',
    items: ['FastAPI', 'Pydantic', 'SQLAlchemy', 'REST APIs'],
  },
  {
    id: 'frontend',
    layer: '03 // INTERACTIVE STUDIO FRONTEND',
    focus: 'Responsive React interface with motion choreography and market charts',
    items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Motion', 'Recharts'],
  },
  {
    id: 'infra',
    layer: '04 // DATABASE & INFRASTRUCTURE',
    focus: 'Versioned schema migrations, container orchestration & isolated testing storage',
    items: ['PostgreSQL', 'SQLite (local/testing)', 'Alembic', 'Docker', 'Docker Compose'],
  },
];
