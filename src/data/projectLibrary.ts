import { PROFILE } from './portfolio';

export type ProjectEmblem =
  | 'shield'
  | 'gauge'
  | 'wave'
  | 'network'
  | 'stadium'
  | 'beacon'
  | 'medical'
  | 'link'
  | 'pulse'
  | 'orbit';

export interface BookDesignSpec {
  volume: string;
  shelfRow: 'upper' | 'lower';
  spineColor: string;
  boardColor: string;
  accentColor: string;
  textColor: string;
  height: number;
  thickness: number;
  depth: number;
  tiltZ?: number;
  emblem: ProjectEmblem;
}

export interface ArchitectureStage {
  step: string;
  title: string;
  detail: string;
}

export interface LibraryProject {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  verifiedLevel: 'verified' | 'partial' | 'pending-source';
  overview: string;
  problemStatement?: string;
  solution?: string;
  keyFeatures: readonly string[];
  technologies: readonly string[];
  architecture?: readonly ArchitectureStage[];
  contribution?: string;
  challengesAndLearning?: string;
  scopeNote?: string;
  verificationNotice?: string;
  githubProfileUrl: string;
  repoUrl?: string;
  liveDemoUrl?: string;
  book: BookDesignSpec;
}

export const PROJECT_LIBRARY: readonly LibraryProject[] = [
  {
    slug: 'phantom-x',
    title: 'PHANTOM-X',
    tagline: 'Agentic Application Security Platform',
    category: 'Application Security Intelligence',
    verifiedLevel: 'verified',
    overview:
      'An application security platform designed to understand application behavior, reconstruct user workflows, map access relationships, and support controlled, evidence-driven security testing.',
    problemStatement:
      'Traditional vulnerability scanners can identify suspicious endpoints, but often lack sufficient application context to understand how users navigate applications, how roles relate to resources, and whether observed behavior represents a genuine vulnerability.',
    solution:
      'PHANTOM-X combines behavioral digital twins, workflow discovery, role-resource relationship mapping, controlled security testing, and evidence verification to provide a richer understanding of application security.',
    keyFeatures: [
      'Feature 04 — Behavioral Digital Twin: observation ingestion & sanitization, schema inference, Markov endpoint transitions, versioned baselines, and drift evaluation',
      'Feature 05 — Application Workflow Discovery: hashed session grouping, chronological journey reconstruction, branching/cyclic/abandoned detection, and directed workflow graphs',
      'Feature 06 — Role & Resource Relationship Mapping: declared vs. observed traffic analysis, structural containment & access-overlap inference, discrepancy classification, and sanitized evidence',
    ],
    technologies: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'TanStack Query',
      'React Flow (@xyflow/react)',
      'Lucide React',
      'Python',
      'FastAPI',
      'Pydantic',
      'SQLAlchemy',
      'PostgreSQL',
      'SQLite',
      'Alembic',
      'Redis',
      'Celery',
      'Docker Compose',
      'JWT',
      'RBAC',
      'WebSockets',
      'Controlled HTTPX',
    ],
    architecture: [
      {
        step: 'STAGE 01',
        title: 'Behavioral Digital Twin (Feature 04)',
        detail:
          'Ingests and sanitizes API observations, normalizes paths, infers schemas and Markov endpoint transitions, manages versioned baselines, and evaluates statistical drift.',
      },
      {
        step: 'STAGE 02',
        title: 'Application Workflow Discovery (Feature 05)',
        detail:
          'Groups sanitized traffic by hashed session identifiers to reconstruct standard, branched, cyclic, and incomplete user journeys into directed @xyflow/react graphs.',
      },
      {
        step: 'STAGE 03',
        title: 'Role & Resource Mapping (Feature 06)',
        detail:
          'Aligns declared roles/resources with observed traffic and bounded structural/overlap inferences while preserving explicit analytical boundaries.',
      },
    ],
    contribution:
      'Member 1 — Application Intelligence (Features 04, 05, and 06): designed and implemented backend services, database models, REST APIs, frontend integrations, interactive graph visualizations, and sanitized evidence handling.',
    scopeNote:
      'Implemented as part of a collaborative engineering build; empirical baselines, workflows, and declared-vs-observed discrepancies are presented as evidence-backed intelligence rather than confirmed vulnerabilities.',
    githubProfileUrl: PROFILE.githubUrl,
    repoUrl: 'https://github.com/Rushikesh743-maker/PHANTOM_X',
    book: {
      volume: '01',
      shelfRow: 'upper',
      spineColor: '#25313d',
      boardColor: '#1d2731',
      accentColor: '#d4a36a',
      textColor: '#f3ece0',
      height: 0.37,
      thickness: 0.088,
      depth: 0.235,
      emblem: 'shield',
    },
  },
  {
    slug: 'autovalue',
    title: 'AutoValue',
    tagline: 'AI-Powered Used-Car Valuation & Market Intelligence',
    category: 'Automotive Market Intelligence & Explainable ML',
    verifiedLevel: 'verified',
    overview:
      'An ML-powered pre-owned automotive valuation and market intelligence platform built to estimate market value from observed listing asking prices, quantify conformal prediction intervals, surface comparable market evidence, explain pricing drivers with SHAP, forecast multi-horizon trends, and model vehicle lifecycle & garage economics.',
    solution:
      'Unifies listing ingestion, attribute standardization, deduplication, XGBoost valuation, 80% conformal uncertainty bounds, SHAP attribution, temporal market forecasting, and 6-pillar lifecycle intelligence.',
    keyFeatures: [
      'XGBoost used-car valuation with 80% conformal prediction uncertainty intervals',
      'Comparable vehicle similarity matching with market percentile statistics',
      'SHAP-based feature attribution explaining positive and negative drivers',
      'Multi-horizon market forecasting (30/90/180/365D) and 6-pillar lifecycle & garage intelligence',
    ],
    technologies: [
      'Python',
      'XGBoost',
      'scikit-learn',
      'SHAP',
      'Pandas',
      'NumPy',
      'FastAPI',
      'Pydantic',
      'SQLAlchemy',
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Motion',
      'Recharts',
      'PostgreSQL',
      'SQLite',
      'Alembic',
      'Docker',
    ],
    scopeNote:
      'AutoValue estimates market value from observed listing asking prices. Actual negotiated transaction prices may differ.',
    githubProfileUrl: PROFILE.githubUrl,
    repoUrl: 'https://github.com/Rushikesh743-maker/AutoValue',
    liveDemoUrl: 'https://autovalue.antideploy.app/',
    book: {
      volume: '02',
      shelfRow: 'upper',
      spineColor: '#9e563f',
      boardColor: '#874833',
      accentColor: '#f0dec4',
      textColor: '#faf3e8',
      height: 0.355,
      thickness: 0.082,
      depth: 0.23,
      emblem: 'gauge',
    },
  },
  {
    slug: 'sunosahi',
    title: 'SunoSahi',
    tagline: 'Multilingual Communication Intelligence Platform',
    category: 'Voice Intelligence & Meaning Preservation',
    verifiedLevel: 'verified',
    overview:
      'A multilingual communication intelligence platform engineered to ingest, validate, transcribe via Gnani Prisma ASR, and analyze spoken conversations — preserving traceable clinical and high-stakes instructions through Meaning Checksum verification, multi-hop Meaning Chains, consent-aware Conversation Memory, Ask SunoSahi retrieval, Family Connect sharing, Accessible Viewer workflows, and an Intelligence Graph.',
    solution:
      'Pairs acoustic transcription through Gnani Prisma with a deterministic rule-based Meaning Intelligence engine supporting English, Hindi, and Marathi patterns, sensitive secret redaction, human-gated transcript review, and file-backed JSON storage.',
    keyFeatures: [
      'Voice Inbox with audio validation (music-metadata), waveform seeking, and Gnani Prisma ASR integration',
      'Meaning Checksum semantic comparison tracking PRESERVED, MISMATCH, MISSING, and AMBIGUOUS clinical details',
      'Multi-hop Meaning Chain handover traceability across communication stages',
      'Consent-aware Conversation Memory indexing, Ask SunoSahi evidence retrieval, Family Connect, Accessible Viewer, and Intelligence Graph',
    ],
    technologies: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'Multer',
      'music-metadata',
      'Gnani Prisma ASR',
      'File-backed JSON Storage',
    ],
    scopeNote:
      'Gnani Prisma provides acoustic speech-to-text only; semantic extraction and verification are performed deterministically by SunoSahi Meaning Intelligence without independent diagnostic claims.',
    githubProfileUrl: PROFILE.githubUrl,
    repoUrl: 'https://github.com/Rushikesh743-maker/SunoSahi',
    book: {
      volume: '03',
      shelfRow: 'upper',
      spineColor: '#4c6d5c',
      boardColor: '#3f5c4d',
      accentColor: '#e7d5b5',
      textColor: '#f4efe6',
      height: 0.365,
      thickness: 0.084,
      depth: 0.232,
      emblem: 'wave',
    },
  },
  {
    slug: 'nexus',
    title: 'NEXUS',
    tagline: 'Investigation & Network Intelligence Platform',
    category: 'Investigative Intelligence & Confirmed Graph Analysis',
    verifiedLevel: 'verified',
    overview:
      'An investigation intelligence platform uniting case management, PDF/TXT/CSV document ingestion, human-reviewed entity extraction, and in-process NetworkX graph analysis — strictly separating extracted candidates from confirmed case facts with full source provenance.',
    solution:
      'Combines a 17-tab React Flow / D3 / Leaflet / Recharts case workspace with FastAPI, SQLAlchemy, PostgreSQL/Supabase, NetworkX path/bridge/cluster engines, contradiction & hypothesis analysis, removal impact simulation, multilingual deterministic copilot (EN/HI/MR/UR), and audit/freshness tracking.',
    keyFeatures: [
      'Explicit human review gate keeping unconfirmed extracted candidates outside the confirmed NetworkX graph',
      'Bounded BFS shortest paths, bridge centrality, cross-case links, contradictions, competing hypotheses & non-destructive removal simulation',
      'Linked horizontal timeline + geographic intelligence leaving missing source coordinates explicitly unavailable',
      'Multilingual deterministic copilot (English, Hindi, Marathi, Urdu) with verified evidence citations',
    ],
    technologies: [
      'React 18',
      'JavaScript',
      'Vite',
      'Tailwind CSS',
      'React Flow',
      'D3',
      'Leaflet',
      'Recharts',
      'Python',
      'FastAPI',
      'Pydantic',
      'SQLAlchemy',
      'PostgreSQL / Supabase',
      'NetworkX',
      'JWT',
    ],
    scopeNote:
      'All demonstration cases and records are synthetic; in-process NetworkX runs without requiring a separate graph database, and hypothesis scores represent analytical support rather than guilt.',
    githubProfileUrl: PROFILE.githubUrl,
    repoUrl: 'https://github.com/Rushikesh743-maker/Nexus_2.0',
    book: {
      volume: '04',
      shelfRow: 'upper',
      spineColor: '#42464f',
      boardColor: '#353941',
      accentColor: '#c9d2dc',
      textColor: '#f1f3f5',
      height: 0.34,
      thickness: 0.076,
      depth: 0.225,
      emblem: 'network',
    },
  },
  {
    slug: 'smartstadium-ai',
    title: 'SmartStadium AI',
    tagline: 'Stadium Crowd Intelligence, Dijkstra Routing & Matchday Operations',
    category: 'Venue Operations & Crowd Simulation',
    verifiedLevel: 'verified',
    overview:
      'An interactive stadium operations intelligence interface built around a 16-zone oval venue map—combining simulated visitor density, short-horizon linear trend prediction, Dijkstra-based crowd-aware pathfinding, simulated emergency routing, Firestore alert streaming, local food stall queue simulation, browser voice commands, and personalization.',
    solution:
      'Pairs an interactive SVG stadium topology (4 gates, 4 corridors, 4 seating bowls, 3 food courts, washrooms) with weighted Dijkstra pathfinding across React Query state and Firebase Cloud Firestore alerts.',
    keyFeatures: [
      '16-zone interactive stadium map with simulated visitor motion & Low/Medium/High/Critical status classification',
      'Predictive View (+15m) built from recent zone history and a simple linear trend',
      'Weighted Dijkstra pathfinding comparing Shortest vs Least-Crowded routes plus simulated Emergency Evacuation Routing',
      'INFO / WARNING / DANGER Firestore alert stream, local food queue orders (Burger Barn, Pizza Palace, Taco Stand), Web Speech controls & preferences',
    ],
    technologies: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'shadcn/ui',
      'Lucide React',
      'React Query',
      'Custom Crowd Simulation',
      'SVG Stadium Map',
      'Dijkstra Pathfinding',
      'Firebase SDK',
      'Cloud Firestore',
    ],
    scopeNote:
      'Crowd counts, prediction trends, emergency route demos, and food orders are simulated models rather than live physical stadium sensors, CCTV feeds, or certified life-safety systems.',
    githubProfileUrl: PROFILE.githubUrl,
    repoUrl: 'https://github.com/Rushikesh743-maker/SmartStadium-AI',
    liveDemoUrl: 'https://smart-stadium-ai-psi.vercel.app/',
    book: {
      volume: '05',
      shelfRow: 'upper',
      spineColor: '#b38547',
      boardColor: '#9b7139',
      accentColor: '#fff0d8',
      textColor: '#23190f',
      height: 0.35,
      thickness: 0.08,
      depth: 0.228,
      tiltZ: -0.055,
      emblem: 'stadium',
    },
  },
  {
    slug: 'relieflink',
    title: 'ReliefLink',
    tagline: 'Humanitarian Response Coordination & Disaster Simulation Platform',
    category: 'Emergency Coordination & Spatial Mapping',
    verifiedLevel: 'verified',
    overview:
      'ReliefLink explores how citizen SOS requests, geographic context, offline-resilient browser storage, interactive disaster simulations, and NGO coordination workflows come together in one humanitarian response network.',
    solution:
      'Combines a React 18 / TypeScript interface with Leaflet mapping, browser localStorage offline queueing, an interactive 5-scenario disaster simulation engine (with heatmap & expanding fire zones), Cloud Firestore / Gemini client integrations, and standalone deterministic priority scoring and Haversine NGO matching.',
    keyFeatures: [
      'SOS assistance workflow supporting Medical, Rescue, Food/Water & Other categories with browser localStorage offline queue',
      'Seeded NGO Operations Response Map tracking PENDING -> ASSIGNED -> IN PROGRESS -> COMPLETED stages',
      'Interactive disaster simulation covering Medical, Fire, Flood, Food Shortage & Earthquake scenarios with heatmap overlay',
      'Standalone deterministic crisis priority scoring (calculatePriority) and Haversine NGO matching logic (matchNGO / haversineKm)',
    ],
    technologies: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'shadcn/ui',
      'Framer Motion',
      'React Router',
      'React Query',
      'Leaflet',
      'React Leaflet',
      'Leaflet Heat',
      'Firebase SDK',
      'Cloud Firestore',
      'Google Gemini API',
      'Browser localStorage',
    ],
    scopeNote:
      'NGO units are seeded demonstration data and the current app persists requests via browser memory, localStorage, and optional Firestore writes without a full production dispatch server. Standalone matching algorithms are implemented architectural utilities.',
    githubProfileUrl: PROFILE.githubUrl,
    repoUrl: 'https://github.com/Rushikesh743-maker/relieflink',
    liveDemoUrl: 'https://relieflink-sigma.vercel.app/',
    book: {
      volume: '06',
      shelfRow: 'lower',
      spineColor: '#7c4438',
      boardColor: '#67362c',
      accentColor: '#e9cbb7',
      textColor: '#f7efe9',
      height: 0.345,
      thickness: 0.075,
      depth: 0.226,
      emblem: 'beacon',
    },
  },
  {
    slug: 'medisphere',
    title: 'MediSphere',
    tagline: 'Clinical Care Coordination Platform',
    category: 'Healthcare Workflow & Role Coordination',
    verifiedLevel: 'verified',
    overview:
      'MediSphere connects four clinical care roles—Patient, Reception, Doctor, and Laboratory—inside one structured coordination workspace covering appointment intake, queue scheduling, consultation documentation, laboratory tracking, and report visibility.',
    solution:
      'Implemented with React 19, TypeScript, TanStack Router/Start, Tailwind CSS, Radix UI, Recharts, an Axios placeholder client prepared for future Spring Boot endpoints, and shared in-memory demo stores.',
    keyFeatures: [
      'Connected 4-role clinical workflow spanning Patient, Reception, Doctor, and Laboratory',
      'Reception scheduling & queue progression across REQUESTED -> CONFIRMED / REJECTED -> QUEUE',
      'Structured Doctor consultation workspace paired with Laboratory workflow (PENDING -> IN PROGRESS -> COMPLETED)',
      'Consultation assistant interface prototype demonstrating predefined mock workflow actions',
    ],
    technologies: [
      'React 19',
      'TypeScript',
      'TanStack Router',
      'TanStack Start',
      'Tailwind CSS',
      'Radix UI',
      'Recharts',
      'Lucide React',
      'Axios API Client',
      'In-Memory Demo Stores',
    ],
    scopeNote:
      'Prototype frontend application using in-memory stores, seeded demo records, hardcoded role credentials, local storage, and predefined mock assistant responses; Axios functions target a planned future API rather than a live database backend.',
    githubProfileUrl: PROFILE.githubUrl,
    repoUrl: 'https://github.com/Rushikesh743-maker/MediSphere-Healthcare-Management-System',
    liveDemoUrl: 'https://medi-sphere-healthcare-management-s.vercel.app',
    book: {
      volume: '07',
      shelfRow: 'lower',
      spineColor: '#3a686e',
      boardColor: '#2e555a',
      accentColor: '#d9ecee',
      textColor: '#f1f7f7',
      height: 0.36,
      thickness: 0.078,
      depth: 0.23,
      emblem: 'medical',
    },
  },
  {
    slug: 'skillconnect',
    title: 'SkillConnect',
    tagline: 'Student Career-Guidance, Skill Hub & Resume Studio Platform',
    category: 'Student Career Guidance & Learning Studio',
    verifiedLevel: 'verified',
    overview:
      'SkillConnect is a student career-guidance and skill-development platform combining a curated Career Path Explorer (Science, Commerce, and Arts streams with location-based college filtering), a categorized Skill Hub with assessments, AI learning tools (SkillBuddy AI, concept explanations, resume review, learning planning, and skill comparison when AI services are configured), a structured Resume Studio with rule-based completeness scoring and PDF export, locally tracked learning roadmaps, and a Supabase-backed student dashboard.',
    keyFeatures: [
      'Curated Career Path Explorer covering Science, Commerce, and Arts pathways plus location-based college filtering',
      'Skill Hub across Technical, Creative, Business, Soft Skills, and AI & Future categories with learning paths and skill tests',
      'AI Learning Hub (SkillBuddy AI Assistant, Concept Explainer, Resume Reviewer, Learning Planner, Skill Comparison) gated on configured AI services',
      'Resume Studio supporting 8 structured profile sections, rule-based completeness scoring, and PDF export alongside curated local-storage roadmaps and Supabase dashboard views',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'Browser localStorage',
      'Rule-Based Scoring & PDF Export',
      'Configurable AI Service Integration',
    ],
    contribution:
      'Co-developed with Madhura Gawade, Utkarsha Belure, and Pranav Salunke.',
    scopeNote:
      'Career guides, skills catalog, and learning roadmaps use curated static datasets with local-storage progress tracking; AI companions depend on configured AI API services; resume strength is a deterministic rule-based completeness check, and landing counters represent static demo figures.',
    githubProfileUrl: PROFILE.githubUrl,
    repoUrl: 'https://github.com/Rushikesh743-maker/SkillConnect',
    liveDemoUrl: 'https://skillconnect-gules.vercel.app/',
    book: {
      volume: '08',
      shelfRow: 'lower',
      spineColor: '#5d6b52',
      boardColor: '#4c5842',
      accentColor: '#e4e8d5',
      textColor: '#f5f6ef',
      height: 0.35,
      thickness: 0.08,
      depth: 0.228,
      emblem: 'link',
    },
  },
  {
    slug: 'heartsight',
    title: 'HeartSight',
    tagline: 'Webcam Heart-Rate Estimation, Body Map & Personal Wellness Studio',
    category: 'Personal Health & Wellness Research Technology',
    verifiedLevel: 'verified',
    overview:
      'HeartSight is a browser-based personal health and wellness studio combining experimental webcam rPPG heart-rate & respiration estimation (using MediaDevices, @vladmandic/face-api landmarks, forehead ROI RGB extraction, and frequency filtering), local session history with CSV export, an interactive front/back Body Map with rule-based symptom guidance, health calculators, First Aid & educational articles, HeartSight Fit, and configurable OpenAI/Gemini wellness integrations.',
    keyFeatures: [
      'Experimental webcam monitoring pipeline: Camera -> Face Detection (@vladmandic/face-api) -> Forehead RGB Signal Extraction -> Frequency Filtering -> BPM & Respiration estimates with confidence scoring',
      'Local session lifecycle & Recharts-inspired visualizations with average calculation and CSV export stored in browser localStorage',
      'Interactive front/back Body Map progressing from region -> symptom -> severity into rule-based informational causes, warnings, and care guidance',
      'Connected wellness toolkit spanning MindMate (OpenAI), Wellness Plans (Gemini), Symptom Checker, BMI/Calorie/HR-zone Calculators, HeartSight Fit, First Aid Assistant, and Articles',
    ],
    technologies: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'shadcn/ui',
      'Recharts',
      '@vladmandic/face-api',
      'Browser MediaDevices & Canvas API',
      'Browser localStorage',
      'Supabase',
      'OpenAI & Gemini API Integrations',
    ],
    scopeNote:
      'Webcam heart-rate and respiration readings are experimental non-clinical estimations; Body Map and Symptom Checker output rule-based informational guidance rather than medical diagnosis; session history is persisted locally in browser localStorage.',
    githubProfileUrl: PROFILE.githubUrl,
    repoUrl: 'https://github.com/Rushikesh743-maker/Heart-sight',
    liveDemoUrl: 'https://heart-sight.vercel.app/',
    book: {
      volume: '09',
      shelfRow: 'lower',
      spineColor: '#6f3b4a',
      boardColor: '#5c2f3c',
      accentColor: '#efd6dc',
      textColor: '#f8f0f2',
      height: 0.335,
      thickness: 0.074,
      depth: 0.224,
      emblem: 'pulse',
    },
  },
  {
    slug: 'cosmic-explorer',
    title: 'Cosmic Explorer',
    tagline: 'Interactive 3D Solar System, Space Events & Cosmic Facts Observatory',
    category: 'Interactive 3D Web Astronomy & Space Discovery',
    verifiedLevel: 'verified',
    overview:
      'Cosmic Explorer (also branded CosmoHub in the interface header) is an interactive 3D solar system exploration app built with React 18, TypeScript, Three.js, React Three Fiber, and Drei—paired with a local space-events calendar (src/data/spaceEvents.ts) and a Supabase-connected cosmic facts feed supporting random discovery and user-submitted facts.',
    keyFeatures: [
      'Interactive 3D Solar System (Three.js + React Three Fiber + Drei) featuring the Sun, all eight planets, Saturn’s ring system, orbital motion, rotation, and clickable planet inspection panels',
      'Detailed planetary inspector showing distance from the Sun, diameter, moons, orbital period, day length, atmosphere composition, and notable facts',
      'Random Cosmic Facts feed with user-submitted astronomy facts persisted via Supabase',
      'Static local Space Events calendar (src/data/spaceEvents.ts) organizing meteor showers, eclipses, conjunctions, and launch windows by date and visibility',
    ],
    technologies: [
      'React 18',
      'TypeScript',
      'Vite',
      'Three.js',
      'React Three Fiber',
      '@react-three/drei',
      'Tailwind CSS',
      'Framer Motion',
      'Supabase',
      'React Router',
    ],
    scopeNote:
      'Planetary scenes render stylized 3D geometry rather than photorealistic planetary textures; space event dates reside locally in src/data/spaceEvents.ts rather than polling a live NASA API feed.',
    githubProfileUrl: PROFILE.githubUrl,
    repoUrl: 'https://github.com/Rushikesh743-maker/Cosmic-Explorer',
    liveDemoUrl: 'https://cosmic-explorer-flax.vercel.app/',
    book: {
      volume: '10',
      shelfRow: 'lower',
      spineColor: '#2d3448',
      boardColor: '#222839',
      accentColor: '#d2dcf0',
      textColor: '#eef2fa',
      height: 0.365,
      thickness: 0.084,
      depth: 0.232,
      tiltZ: -0.05,
      emblem: 'orbit',
    },
  },
] as const;

export function getProjectBySlug(slug: string): LibraryProject | undefined {
  return PROJECT_LIBRARY.find((p) => p.slug === slug);
}
