export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: string;
  tier: 'flagship' | 'featured' | 'archive';
  description: string;
  capabilities: readonly string[];
  stack: readonly string[];
  note?: string;
  githubUrl: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  index: string;
  items: readonly string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  kind: 'Community Leadership' | 'Hackathon Engineering' | 'Academic';
  summary: string;
  highlights: readonly string[];
}

export interface AchievementItem {
  id: string;
  year: string;
  title: string;
  context: string;
  detail: string;
  emphasis?: boolean;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  category: string;
  credentialType?: string;
  description?: string;
  skills?: string[];
  image: string;
  issueDate?: string;
  credentialId?: string;
  verificationUrl?: string;
}

export type CertificationItem = Certificate;

export const PROFILE = {
  name: 'Rushikesh Ashruba Narke',
  shortName: 'Rushikesh Narke',
  monogram: 'RN.',
  degree: 'B.E. Computer Engineering',
  institution: 'NMIET',
  graduationSpan: '2024–2028',
  headline: 'Full-stack systems, applied AI, and interactive tools built for practical impact.',
  bioLead:
    'Computer Engineering undergraduate focused on bridging clean backend architecture, applied machine learning, and thoughtful interfaces.',
  bioBody:
    'Studying Computer Engineering at Nutan Maharashtra Institute of Engineering and Technology (NMIET, 2024–2028), I enjoy turning complex problem statements into working software across security testing, healthcare communication, market analytics, and civic tools. Across 15+ hackathons—including multiple finalist finishes—and serving as a Microsoft Ambassador, I focus on practical, verifiable engineering.',
  email: 'rushikesh.narke@nmiet.edu.in',
  githubUrl: 'https://github.com/Rushikesh743-maker',
  linkedinUrl: 'https://linkedin.com/in/rushikesh-narke-2404bb32a/',
} as const;

export const NAV_SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
] as const;

/**
 * Verified project entries. Projects without verified local README/source details
 * (SkillConnect, HeartSight, Cosmic Explorer) are intentionally
 * omitted from public rendering until their repository details are added here.
 */
export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'phantom-x',
    title: 'PHANTOM-X',
    tagline: 'Agentic Application Security Platform',
    category: 'Security Testing & Application Intelligence',
    tier: 'flagship',
    description:
      'An application security platform built to understand live application behavior, reconstruct user workflows, map role-resource relationships, and support controlled, evidence-driven security assessment.',
    capabilities: [
      'Behavioral digital twin modeling with empirical baseline versioning and drift evaluation',
      'Session-ordered application workflow discovery with branching, cycle, and dropout detection',
      'Declared-vs-observed role and resource relationship mapping with sanitized evidence tracking',
      'Controlled security assessment orchestration backed by Celery, Redis, and HTTPX',
    ],
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'TanStack Query',
      'React Flow',
      'Python',
      'FastAPI',
      'Pydantic',
      'SQLAlchemy',
      'PostgreSQL',
      'Alembic',
      'Redis',
      'Celery',
      'Docker',
    ],
    githubUrl: 'https://github.com/Rushikesh743-maker/PHANTOM_X',
  },
  {
    id: 'autovalue',
    title: 'AutoValue',
    tagline: 'AI-Powered Used-Car Valuation & Market Intelligence',
    category: 'Applied Machine Learning & Explainability',
    tier: 'featured',
    description:
      'An automotive valuation and market intelligence platform built to estimate used-car market value from observed listing asking prices alongside 80% conformal uncertainty intervals, comparable evidence, SHAP attributions, forecasting, and garage lifecycle intelligence.',
    capabilities: [
      'Used-car price estimation using XGBoost regression and 80% conformal prediction bounds',
      'Comparable vehicle similarity matching with aggregated market percentiles',
      'SHAP-based feature attribution explaining positive and negative pricing factors',
      'Multi-horizon forecasting, lifecycle decisions, and 5-year garage ownership intelligence',
    ],
    stack: ['Python', 'XGBoost', 'scikit-learn', 'SHAP', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL'],
    note: 'AutoValue estimates market value from observed listing asking prices. Actual negotiated transaction prices may differ.',
    githubUrl: 'https://github.com/Rushikesh743-maker/AutoValue',
  },
  {
    id: 'sunosahi',
    title: 'SunoSahi',
    tagline: 'Multilingual Communication Intelligence Platform',
    category: 'Voice Intelligence & Meaning Preservation',
    tier: 'featured',
    description:
      'A multilingual conversation intelligence platform engineered to ingest spoken instructions via Gnani Prisma ASR and verify whether critical meaning survived through Meaning Checksum comparison, Meaning Chains, consent-aware memory indexing, Ask SunoSahi, Family Connect, and Accessible Reading workflows.',
    capabilities: [
      'Voice Inbox with audio validation, seeking, and Gnani Prisma ASR integration',
      'Deterministic Meaning Checksum comparing English, Hindi, and Marathi clinical patterns',
      'Multi-hop Meaning Chain traceability, consent-aware memory, and Ask SunoSahi evidence retrieval',
      'User-controlled Family Connect sharing, Devanagari-ready Accessible Viewer, and Intelligence Graph',
    ],
    stack: ['React 18', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'Gnani Prisma ASR'],
    note: 'Backed by file-based JSON persistence in the current implementation; semantic extraction and verification are deterministic rather than autonomous clinical diagnosis.',
    githubUrl: 'https://github.com/Rushikesh743-maker/SunoSahi',
  },
  {
    id: 'smartstadium-ai',
    title: 'SmartStadium AI',
    tagline: 'Stadium Crowd Intelligence, Dijkstra Routing & Matchday Operations',
    category: 'Venue Intelligence & Spatial Routing',
    tier: 'archive',
    description:
      'An interactive stadium operations simulation modeling crowd movement across 16 venue zones, simple linear trend predictions, Dijkstra shortest vs least-crowded routing, simulated emergency egress, Firestore alert streaming, and local food stall queues.',
    capabilities: [
      'Interactive SVG arena with 4 gates, 4 corridors, 4 seating sections & 4 amenities',
      'Weighted Dijkstra pathfinding supporting Shortest, Least-Crowded & simulated Emergency routes',
      'Recent-history linear crowd trend view, INFO/WARNING/DANGER Firestore alerts & voice commands',
      'Local food stall queue & order simulation (Burger Barn, Pizza Palace, Taco Stand) with preferences',
    ],
    stack: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Query', 'Dijkstra', 'Firebase / Firestore'],
    note: 'Models simulated crowd flows, routing, and queues rather than live physical sensors, CCTV, or certified evacuation hardware.',
    githubUrl: 'https://github.com/Rushikesh743-maker/SmartStadium-AI',
  },
  {
    id: 'nexus',
    title: 'NEXUS',
    tagline: 'Investigation & Network Intelligence Platform',
    category: 'Investigative Intelligence & Graph Systems',
    tier: 'archive',
    description:
      'An investigation intelligence platform pairing document provenance and explicit human-review confirmation with in-process NetworkX graph analysis, contradiction & hypothesis intelligence, timeline/map exploration, and a deterministic multilingual copilot.',
    capabilities: [
      'PDF/TXT/CSV document ingestion with page/line/row snippet provenance and human accept/reject review',
      'NetworkX shortest-path BFS, bridge centrality, clustering, cross-case links & evidence removal simulation',
      'Contradiction detection, competing rule-based hypotheses, investigation gaps & timeline/geospatial views',
      'Deterministic multilingual investigation copilot (English, Hindi, Marathi, Urdu) with verified citations',
    ],
    stack: ['React 18', 'React Flow', 'D3', 'Leaflet', 'Python', 'FastAPI', 'PostgreSQL', 'NetworkX'],
    note: 'Operates over synthetic demonstration data; confirmed-data-only analysis supports investigators without claiming autonomous crime-solving or live police database feeds.',
    githubUrl: 'https://github.com/Rushikesh743-maker/Nexus_2.0',
  },
  {
    id: 'relieflink',
    title: 'ReliefLink',
    tagline: 'Humanitarian Response Coordination & Disaster Simulation Platform',
    category: 'Emergency Coordination & Spatial Mapping',
    tier: 'archive',
    description:
      'A humanitarian coordination application exploring SOS request intake, offline localStorage queueing, seeded NGO map workflows, interactive multi-hazard simulations with heatmaps, and standalone deterministic priority & Haversine NGO matching.',
    capabilities: [
      'One-tap SOS and categorized emergency request workflow with localStorage offline queue',
      'Seeded NGO response map tracking request progression across PENDING to COMPLETED',
      'Multi-hazard disaster simulation engine with heatmap toggle, expanding zones & speed controls',
      'Standalone deterministic priority scoring (calculatePriority) and Haversine matching (matchNGO)',
    ],
    stack: ['React 18', 'TypeScript', 'Tailwind CSS', 'Leaflet', 'Framer Motion', 'Firebase / Firestore'],
    note: 'Uses seeded NGO data, localStorage request persistence, and portfolio simulation models rather than live government dispatch infrastructure.',
    githubUrl: 'https://github.com/Rushikesh743-maker/relieflink',
  },
  {
    id: 'medisphere',
    title: 'MediSphere',
    tagline: 'Clinical Care Coordination Platform',
    category: 'Healthcare Workflow & Role Coordination',
    tier: 'archive',
    description:
      'A clinical care coordination frontend connecting Patient, Reception, Doctor, and Laboratory workflows—spanning appointment scheduling, structured consultations, lab report status tracking, and a mock consultation assistant prototype.',
    capabilities: [
      'Patient dashboard, appointment request intake, profile & records visibility',
      'Reception scheduling & queue progression (REQUESTED -> CONFIRMED / REJECTED -> QUEUE)',
      'Doctor consultation document & Laboratory report workflow (PENDING -> IN PROGRESS -> COMPLETED)',
      'Consultation assistant UI prototype with predefined mock responses over seeded in-memory stores',
    ],
    stack: ['React 19', 'TypeScript', 'TanStack Router', 'TanStack Start', 'Tailwind CSS', 'Radix UI', 'Recharts'],
    note: 'Frontend prototype backed by in-memory stores, hardcoded demo credentials, local storage, and an Axios client prepared for future Spring Boot integration.',
    githubUrl: 'https://github.com/Rushikesh743-maker/MediSphere-Healthcare-Management-System',
  },
  {
    id: 'skillconnect',
    title: 'SkillConnect',
    tagline: 'Student Career-Guidance, Skill Development & Resume Studio',
    category: 'Career Launch & Learning Architecture',
    tier: 'archive',
    description:
      'A student career-guidance and skill-development studio uniting a curated Science/Commerce/Arts Career Path Explorer with location-based college filtering, a five-category Skill Hub with assessments, optional AI learning companions, a rule-based Resume Builder with PDF export, locally persisted roadmaps, and a Supabase-backed student dashboard.',
    capabilities: [
      'Curated Career Path Explorer for Science, Commerce & Arts with location-based college discovery',
      'Interactive Skill Hub spanning Technical, Creative, Business, Soft Skills & AI & Future tracks',
      'Service-dependent AI Learning Hub (SkillBuddy AI, Concept Explainer, Resume Reviewer, Planner, Comparison)',
      'Structured 8-section Resume Studio with rule-based completeness indicator, PDF export & Supabase dashboard',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Browser localStorage', 'PDF Export'],
    note: 'Curated career/skill datasets and roadmaps track progress in localStorage; AI tools require configured external services; homepage counters are demo placeholders.',
    githubUrl: 'https://github.com/Rushikesh743-maker/SkillConnect',
  },
  {
    id: 'heartsight',
    title: 'HeartSight',
    tagline: 'Browser Heart-Rate Estimation, Interactive Body Map & Wellness Suite',
    category: 'Personal Vitality & Browser Signal Processing',
    tier: 'archive',
    description:
      'A personal health and wellness web studio featuring experimental webcam heart-rate and respiration estimation via @vladmandic/face-api forehead ROI tracking and RGB frequency analysis, localStorage session history with CSV export, an interactive front/back Body Map with rule-based symptom guidance, calculators, First Aid resources, HeartSight Fit, and configured OpenAI MindMate / Gemini Wellness Plans.',
    capabilities: [
      'Webcam rPPG exploration pipeline (MediaDevices -> @vladmandic/face-api landmarks -> Canvas forehead RGB -> filtering & confidence)',
      'Vital metric visualizations (BPM, respiration estimate, confidence indicator) with local session averages & CSV export',
      'Interactive front/back Body Map routing region, symptom & severity to rule-based informational guidance',
      'Connected toolkit: MindMate (OpenAI), Wellness Plans (Gemini), Health Calculators, First Aid Assistant, HeartSight Fit & Articles',
    ],
    stack: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Recharts', '@vladmandic/face-api', 'Supabase', 'OpenAI API', 'Gemini API'],
    note: 'Experimental browser estimation and rule-based informational wellness toolkit—not a clinically validated medical device or diagnostic tool; session history relies on browser localStorage.',
    githubUrl: 'https://github.com/Rushikesh743-maker/Heart-sight',
  },
  {
    id: 'cosmic-explorer',
    title: 'Cosmic Explorer',
    tagline: 'Interactive 3D Solar System, Space Events & Cosmic Facts Observatory',
    category: 'Interactive 3D Astronomy & Observatory UI',
    tier: 'archive',
    description:
      'An interactive orbital exploration web application built with React Three Fiber and Three.js around a central Sun and all eight orbiting planets (including ringed Saturn), pairing rich planetary detail panels with a local space-events calendar and a Supabase-powered random & user-submitted cosmic facts feed.',
    capabilities: [
      'Interactive Three.js / React Three Fiber / Drei Solar System with rotating planets, Saturn’s rings & planet detail drawer',
      'Planetary inspector displaying distance from Sun, diameter, moons, orbital period, day length, atmosphere & facts',
      'Supabase-backed Cosmic Facts explorer supporting random discovery & community-submitted facts',
      'Local Space Events Observatory calendar (src/data/spaceEvents.ts) tracking eclipses, meteor showers, conjunctions & launches',
    ],
    stack: ['React 18', 'TypeScript', 'Three.js', 'React Three Fiber', 'Drei', 'Tailwind CSS', 'Framer Motion', 'Supabase', 'React Router'],
    note: 'Uses stylized planetary geometry rather than high-resolution surface texture packs; space events load locally from src/data/spaceEvents.ts rather than a live external astronomy API.',
    githubUrl: 'https://github.com/Rushikesh743-maker/Cosmic-Explorer',
  },
] as const;

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: 'languages',
    index: '01',
    label: 'Programming Languages',
    items: ['Java', 'JavaScript', 'TypeScript', 'Python'],
  },
  {
    id: 'frontend',
    index: '02',
    label: 'Frontend',
    items: ['React.js', 'HTML', 'CSS'],
  },
  {
    id: 'backend',
    index: '03',
    label: 'Backend',
    items: ['Spring Boot', 'Node.js', 'REST APIs', 'FastAPI', 'Express'],
  },
  {
    id: 'database',
    index: '04',
    label: 'Database',
    items: ['MySQL', 'Supabase', 'PostgreSQL', 'SQLite'],
  },
  {
    id: 'core-cs',
    index: '05',
    label: 'Core Computer Science',
    items: ['Data Structures & Algorithms (DSA)', 'Object-Oriented Programming (OOP)'],
  },
] as const;

export const EXPERIENCES: readonly ExperienceItem[] = [
  {
    id: 'microsoft-ambassador',
    role: 'Microsoft Ambassador',
    organization: 'Student Developer Community',
    period: 'Active Role',
    kind: 'Community Leadership',
    summary:
      'Representing student developer initiatives, sharing technical learning resources, and encouraging collaborative project building on campus.',
    highlights: [
      'Advocate for modern cloud, AI, and developer tooling workflows among peers',
      'Support peer builders preparing ideas for technical showcases and hackathons',
    ],
  },
  {
    id: 'hackathon-builder',
    role: 'Software Developer & Team Finalist',
    organization: '15+ Hackathons & Innovation Challenges',
    period: '2025 – 2026',
    kind: 'Hackathon Engineering',
    summary:
      'Architected, implemented, and pitched full-stack and AI prototypes under tight hackathon deadlines across security, accessibility, healthcare, and mobility.',
    highlights: [
      'Reached finalist rounds across Hack4Access 2025, LaserHacks 2025, E-Tech Hacks 2025, and KPIT Sparkle 2026',
      'Owned end-to-end delivery from problem framing and APIs to interactive React frontends',
    ],
  },
  {
    id: 'be-computer-engineering',
    role: 'B.E. Computer Engineering Undergraduate',
    organization: 'Nutan Maharashtra Institute of Engineering and Technology (NMIET)',
    period: '2024 – 2028',
    kind: 'Academic',
    summary:
      'Pursuing undergraduate studies in Computer Engineering while strengthening fundamentals in Java, DSA, OOP, databases, and full-stack software engineering.',
    highlights: [
      'Applying classroom CS principles in systems-oriented side projects and team builds',
      'Focused on software engineering craftsmanship and practical AI integration',
    ],
  },
] as const;

export const ACHIEVEMENTS: readonly AchievementItem[] = [
  {
    id: 'kpit-sparkle',
    year: '2026',
    title: 'KPIT Sparkle 2026 Finalist',
    context: 'National Engineering & Mobility Innovation Challenge',
    detail: 'Selected as a finalist among participating student engineering teams.',
    emphasis: true,
  },
  {
    id: 'hack4access',
    year: '2025',
    title: 'Hack4Access 2025 Finalist',
    context: 'Accessibility-Focused Software Hackathon',
    detail: 'Built and presented accessible software workflows advancing to the finalist stage.',
    emphasis: true,
  },
  {
    id: 'laserhacks',
    year: '2025',
    title: 'LaserHacks 2025 Finalist',
    context: 'Competitive Builder Hackathon',
    detail: 'Delivered a working technical prototype selected into the final showcase round.',
    emphasis: true,
  },
  {
    id: 'etech-hacks',
    year: '2025',
    title: 'E-Tech Hacks 2025 Finalist',
    context: 'Emerging Technology Hackathon',
    detail: 'Engineered an applied solution earning a finalist spot in the 2025 competition.',
    emphasis: true,
  },
  {
    id: 'hackathons-15',
    year: '2024 – 2026',
    title: '15+ Hackathon Participations',
    context: 'Rapid Prototyping & Cross-Functional Sprints',
    detail: 'Consistent hands-on iteration across security, AI, health-tech, and civic tools.',
  },
  {
    id: 'ms-ambassador',
    year: 'Community',
    title: 'Microsoft Ambassador',
    context: 'Technical Leadership & Peer Advocacy',
    detail: 'Recognized student ambassador supporting developer learning communities.',
  },
] as const;

export const CERTIFICATIONS: readonly Certificate[] = [
  {
    id: 'ibm-ml-python',
    title: 'Machine Learning with Python',
    issuer: 'IBM',
    category: 'AI & Machine Learning',
    credentialType: 'Course Completion Certificate',
    image: '/certificates/ibm-ml-python.png',
    issueDate: 'February 14, 2026',
    credentialId: '2e445991df27461a8435924c564d0426',
    verificationUrl:
      'https://courses.skillsbuild.skillsnetwork.site/certificates/2e445991df27461a8435924c564d0426',
  },
  {
    id: 'udemy-dbms',
    title: 'Database Management System',
    issuer: 'Udemy',
    category: 'Database Engineering',
    credentialType: 'Course Completion Certificate',
    image: '/certificates/udemy-dbms.png',
    issueDate: 'Feb. 21, 2026',
    credentialId: 'UC-a5f3bef0-809e-406c-b5a9-9066b8fc4e8f',
    verificationUrl: 'https://ude.my/UC-a5f3bef0-809e-406c-b5a9-9066b8fc4e8f',
  },
  {
    id: 'tcs-career-edge',
    title: 'Career Edge – Young Professional',
    issuer: 'TCS iON',
    category: 'Career Development',
    credentialType: 'Course Completion Certificate',
    skills: [
      'Communication Skills',
      'Presentation Skills',
      'Soft Skills',
      'Resume Writing',
      'Interview Skills',
      'Business Etiquette',
    ],
    image: '/certificates/tcs-career-edge.png',
    issueDate: '30 Mar 2026',
    credentialId: '272697-30397985-1016',
  },
  {
    id: 'claude-ai-fluency',
    title: 'AI Fluency: Framework & Foundations',
    issuer: 'Claude Academy',
    category: 'AI & Machine Learning',
    credentialType: 'Course Completion Badge',
    image: '/certificates/claude-ai-fluency.png',
    issueDate: 'December 4, 2026',
  },
  {
    id: 'hp-life-ai',
    title: 'AI for Business Professionals',
    issuer: 'HP LIFE',
    category: 'AI & Machine Learning',
    credentialType: 'Course Completion Certificate',
    image: '/certificates/hp-life-ai.png',
    issueDate: 'December 4, 2026',
    credentialId: 'fe768430-0df8-447a-bf29-244c04b448a8',
  },
  {
    id: 'hiresol-git-github',
    title: 'Git & GitHub for Engineering Teams',
    issuer: 'HireSol',
    category: 'Software Engineering',
    credentialType: 'Course Completion Certificate',
    skills: [
      'Git',
      'GitHub',
      'Pull requests',
      'Code review',
      'Branching strategies',
      'Semantic versioning',
    ],
    image: '/certificates/hiresol-git-github.png',
    issueDate: '4 Dec 2026',
    credentialId: 'HSC-UC34-E7J6',
    verificationUrl: 'https://hiresol.cloud/certificates/HSC-UC34-E7J6',
  },
  {
    id: 'simplilearn-ai-foundations',
    title: 'AI Foundations',
    issuer: 'Simplilearn SkillUp',
    category: 'AI & Machine Learning',
    credentialType: 'Course Completion Certificate',
    image: '/certificates/simplilearn-ai-foundations.png',
    issueDate: '4th December 2026',
    credentialId: '11121235',
  },
  {
    id: 'ibm-cybersecurity',
    title: 'Cyber Security Fundamentals',
    issuer: 'IBM Security Learning Academy',
    category: 'Cybersecurity',
    credentialType: 'Course Completion Certificate',
    image: '/certificates/ibm-cybersecurity.png',
    issueDate: '04 Dec 2026',
    credentialId: 'URL-72EDBD9D1B31',
  },
  {
    id: 'aws-cloud-quest',
    title: 'Cloud Quest: Cloud Practitioner',
    issuer: 'AWS Skill Builder',
    category: 'Cloud Computing',
    credentialType: 'Learning Badge',
    image: '/certificates/aws-cloud-quest.png',
    issueDate: 'December 04, 2026',
  },
  {
    id: 'infosys-dsa-java',
    title: 'Data Structures and Algorithms Using Java',
    issuer: 'Infosys Springboard',
    category: 'Programming & Computer Science',
    credentialType: 'Course Completion Certificate',
    image: '/certificates/infosys-dsa-java.png',
    issueDate: 'April 12, 2026',
    verificationUrl: 'https://verify.onwingspan.com',
  },
  {
    id: 'mongodb-indexing',
    title: 'Indexing Design Fundamentals',
    issuer: 'MongoDB University',
    category: 'Database Engineering',
    credentialType: 'Skill Badge',
    image: '/certificates/mongodb-indexing.png',
    issueDate: 'Dec 04, 2026',
    credentialId: 'b03e7e73-3ab0-487b-968c-be862cfd9a0f',
    verificationUrl:
      'https://www.credly.com/badges/b03e7e73-3ab0-487b-968c-be862cfd9a0f',
  },
  {
    id: 'mongodb-authentication',
    title: 'Secure MongoDB Self-Managed: AuthN and AuthZ',
    issuer: 'MongoDB University',
    category: 'Database Security',
    credentialType: 'Skill Badge',
    image: '/certificates/mongodb-authentication.png',
    issueDate: 'Dec 04, 2026',
    credentialId: '3242c0f8-0540-4dab-83d3-cf512ef70fe7',
    verificationUrl:
      'https://www.credly.com/badges/3242c0f8-0540-4dab-83d3-cf512ef70fe7',
  },
] as const;

export interface EditorialDriver {
  id: string;
  index: string;
  title: string;
  statement: string;
}

export interface EditorialHighlight {
  id: string;
  year: string;
  title: string;
  status: string;
}

export const ABOUT_DRIVERS: readonly EditorialDriver[] = [
  {
    id: 'drive-build',
    index: '01',
    title: 'BUILD',
    statement:
      'I enjoy turning ideas into practical applications and building complete solutions.',
  },
  {
    id: 'drive-explore',
    index: '02',
    title: 'EXPLORE',
    statement:
      "I'm curious about full-stack development, AI and emerging technologies.",
  },
  {
    id: 'drive-compete',
    index: '03',
    title: 'COMPETE',
    statement:
      'Hackathons challenge me to think creatively, collaborate and solve problems under pressure.',
  },
] as const;

export const ABOUT_HIGHLIGHTS: readonly EditorialHighlight[] = [
  {
    id: 'hl-hack4access',
    year: '2025',
    title: 'Finalist at Hack4Access 2025',
    status: 'Finalist',
  },
  {
    id: 'hl-laserhacks',
    year: '2025',
    title: 'Finalist at LaserHacks 2025',
    status: 'Finalist',
  },
  {
    id: 'hl-etech',
    year: '2025',
    title: 'Finalist at E-Tech Hacks 2025',
    status: 'Finalist',
  },
  {
    id: 'hl-kpit',
    year: '2026',
    title: 'Finalist at KPIT Sparkle 2026',
    status: 'Finalist',
  },
] as const;
