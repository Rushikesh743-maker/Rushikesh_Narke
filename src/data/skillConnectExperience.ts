export const SKILLCONNECT_REPO_URL = 'https://github.com/Rushikesh743-maker/SkillConnect';
export const SKILLCONNECT_LIVE_URL = 'https://skillconnect-gules.vercel.app/';

export interface DirectionPathNode {
  id: 'strengths' | 'careers' | 'skills' | 'resume' | 'opportunities';
  step: string;
  label: string;
  summary: string;
  outcomeTag: string;
}

export interface CareerStreamPath {
  id: 'science' | 'commerce' | 'arts';
  name: string;
  accentHex: string;
  overview: string;
  careers: {
    title: string;
    qualification: string;
    keySkills: string[];
  }[];
  collegesByCity: {
    city: string;
    focus: string;
    sampleInstitutions: string[];
  }[];
}

export interface SkillHubCategory {
  id: 'technical' | 'creative' | 'business' | 'soft-skills' | 'ai-future';
  name: string;
  accentHex: string;
  description: string;
  skills: {
    name: string;
    difficulty: 'Foundation' | 'Intermediate' | 'Applied';
    relevance: string;
    learningPath: string;
    hasSkillTest: boolean;
  }[];
}

export interface AiWorkspaceTool {
  id: 'skillbuddy' | 'explainer' | 'reviewer' | 'planner' | 'comparison';
  name: string;
  role: string;
  availabilityNote: string;
  structuredPreview: {
    promptLabel: string;
    promptExample: string;
    outputTitle: string;
    outputPoints: string[];
  };
}

export interface ResumeSectionSpec {
  id: string;
  label: string;
  weightLabel: string;
  samplePreview: string;
}

export interface RoadmapMilestone {
  id: string;
  step: string;
  phase: 'Foundational' | 'Core Practice' | 'Applied Build' | 'Launch Prep';
  title: string;
  lessonSummary: string;
}

export const SKILLCONNECT_DIRECTION_PATHS: readonly DirectionPathNode[] = [
  {
    id: 'strengths',
    step: '01',
    label: 'Discover strengths',
    summary: 'Assess baseline interests and topic affinity across streams before locking a direction.',
    outcomeTag: 'SELF-CLARITY',
  },
  {
    id: 'careers',
    step: '02',
    label: 'Explore career paths',
    summary: 'Map curated Science, Commerce, and Arts options alongside qualifications and city colleges.',
    outcomeTag: 'PATH MAPPING',
  },
  {
    id: 'skills',
    step: '03',
    label: 'Build skills',
    summary: 'Follow curated skill modules across five disciplines with topic checks and saved video study.',
    outcomeTag: 'CAPABILITY',
  },
  {
    id: 'resume',
    step: '04',
    label: 'Create a resume',
    summary: 'Structure profile data across eight resume sections with deterministic completeness feedback.',
    outcomeTag: 'DOCUMENTATION',
  },
  {
    id: 'opportunities',
    step: '05',
    label: 'Prepare for opportunities',
    summary: 'Unite test checkpoints, roadmap progress, and exportable PDF resumes for application readiness.',
    outcomeTag: 'CAREER-READY PROFILE',
  },
];

export const SKILLCONNECT_CAREER_STREAMS: readonly CareerStreamPath[] = [
  {
    id: 'science',
    name: 'Science',
    accentHex: '#70A7F7',
    overview: 'STEM, software engineering, applied mathematics, healthcare sciences, and research pathways.',
    careers: [
      {
        title: 'Software & Full-Stack Developer',
        qualification: 'B.Tech / B.E. / B.Sc. Computer Science or MCA',
        keySkills: ['Data Structures', 'Web Engineering', 'Databases'],
      },
      {
        title: 'Data & Applied ML Analyst',
        qualification: 'B.Sc. / B.Tech / Quantitative Statistics',
        keySkills: ['Python', 'Probability', 'Data Visualization'],
      },
      {
        title: 'Biotechnology & Lab Informatics Associate',
        qualification: 'B.Sc. / M.Sc. Biotech or Life Sciences',
        keySkills: ['Lab Reporting', 'Biostatistics', 'Technical Writing'],
      },
    ],
    collegesByCity: [
      {
        city: 'Pune',
        focus: 'Engineering & Computer Applications',
        sampleInstitutions: ['COEP Technological University', 'PICT Pune', 'Fergusson College'],
      },
      {
        city: 'Mumbai',
        focus: 'Sciences & Quantitative Programs',
        sampleInstitutions: ['St. Xavier’s College', 'ICT Mumbai', 'VJTI Mumbai'],
      },
      {
        city: 'Bengaluru',
        focus: 'Computing & Interdisciplinary Research',
        sampleInstitutions: ['RV College of Engineering', 'BMSCE', 'Christ University'],
      },
    ],
  },
  {
    id: 'commerce',
    name: 'Commerce',
    accentHex: '#B4D58A',
    overview: 'Finance, accounting, business analytics, digital commerce, and management pathways.',
    careers: [
      {
        title: 'Financial & Business Analyst',
        qualification: 'B.Com / BBA / MBA Finance or CFA Track',
        keySkills: ['Financial Modeling', 'Excel & BI', 'Accounting'],
      },
      {
        title: 'Chartered Accountancy & Audit Track',
        qualification: 'B.Com + ICAI Professional Stages',
        keySkills: ['Taxation', 'Statutory Compliance', 'Spreadsheet Controls'],
      },
      {
        title: 'Product Operations & Growth Analyst',
        qualification: 'BBA / Economics / Business Analytics',
        keySkills: ['Go-to-Market Metrics', 'SQL Basics', 'Stakeholder Writing'],
      },
    ],
    collegesByCity: [
      {
        city: 'Pune',
        focus: 'Commerce & Management Studies',
        sampleInstitutions: ['BMCC Pune', 'Symbiosis College of Arts & Commerce', 'Ness Wadia'],
      },
      {
        city: 'Mumbai',
        focus: 'Finance, Banking & Economics',
        sampleInstitutions: ['NM College', 'HR College', 'Sydenham College'],
      },
      {
        city: 'Bengaluru',
        focus: 'Business Operations & Accounting',
        sampleInstitutions: ['St. Joseph’s College of Commerce', 'Mount Carmel', 'Jain University'],
      },
    ],
  },
  {
    id: 'arts',
    name: 'Arts',
    accentHex: '#E5B56D',
    overview: 'Visual communication, UX design, media strategy, psychology, and policy communication.',
    careers: [
      {
        title: 'UI / Product Design Associate',
        qualification: 'B.Des / BA Visual Design / Portfolio Track',
        keySkills: ['Visual Hierarchy', 'Figma Systems', 'Usability Framing'],
      },
      {
        title: 'Brand Strategy & Content Architect',
        qualification: 'BA Mass Media / English / Journalism',
        keySkills: ['Editorial Copy', 'Campaign Planning', 'Audience Research'],
      },
      {
        title: 'Applied Psychology & People Operations',
        qualification: 'BA / MA Psychology or HR Programs',
        keySkills: ['Behavioral Research', 'Interview Structuring', 'Clear Communication'],
      },
    ],
    collegesByCity: [
      {
        city: 'Pune',
        focus: 'Liberal Arts, Media & Design',
        sampleInstitutions: ['Fergusson College', 'MIT Institute of Design', 'SPPU Humanities'],
      },
      {
        city: 'Mumbai',
        focus: 'Media, Design & Social Sciences',
        sampleInstitutions: ['Sophia College', 'Sir JJ Institute of Applied Art', 'TISS Mumbai'],
      },
      {
        city: 'Bengaluru',
        focus: 'Visual Design & Interdisciplinary Arts',
        sampleInstitutions: ['Srishti Manipal', 'Mount Carmel Humanities', 'St. Joseph’s University'],
      },
    ],
  },
];

export const SKILLCONNECT_SKILL_HUB: readonly SkillHubCategory[] = [
  {
    id: 'technical',
    name: 'Technical',
    accentHex: '#70A7F7',
    description: 'Core software engineering, modern frontend development, databases, and version control.',
    skills: [
      {
        name: 'TypeScript & React Architecture',
        difficulty: 'Intermediate',
        relevance: 'Core frontend web engineering',
        learningPath: 'JS Foundations -> Type Safety -> Component State -> Routing',
        hasSkillTest: true,
      },
      {
        name: 'SQL & Relational Data Modeling',
        difficulty: 'Foundation',
        relevance: 'Backend persistence & analytics',
        learningPath: 'Schema Design -> Joins & Indexing -> Supabase / Postgres',
        hasSkillTest: true,
      },
      {
        name: 'REST API Design & Testing',
        difficulty: 'Intermediate',
        relevance: 'Service integration & client communication',
        learningPath: 'HTTP Semantics -> Auth Headers -> Validation & Error Contracts',
        hasSkillTest: true,
      },
    ],
  },
  {
    id: 'creative',
    name: 'Creative',
    accentHex: '#E5B56D',
    description: 'Interface craft, visual hierarchy, editorial storytelling, and responsive layout design.',
    skills: [
      {
        name: 'UI Systems & Visual Hierarchy',
        difficulty: 'Foundation',
        relevance: 'Digital products & student portfolios',
        learningPath: 'Typography Scale -> Spacing Rhythm -> Component Tokens',
        hasSkillTest: true,
      },
      {
        name: 'Portfolio Case Storytelling',
        difficulty: 'Applied',
        relevance: 'Presenting academic & internship builds',
        learningPath: 'Problem Framing -> Decision Tradeoffs -> Honest Scope Summary',
        hasSkillTest: false,
      },
      {
        name: 'Interactive Prototyping in Figma',
        difficulty: 'Intermediate',
        relevance: 'Rapid design validation before coding',
        learningPath: 'Auto-Layout -> Constraints -> Interactive User Flows',
        hasSkillTest: true,
      },
    ],
  },
  {
    id: 'business',
    name: 'Business',
    accentHex: '#B4D58A',
    description: 'Structured problem solving, market framing, spreadsheets, and product metrics literacy.',
    skills: [
      {
        name: 'Spreadsheets & Financial Modeling',
        difficulty: 'Foundation',
        relevance: 'Commerce, finance & operations roles',
        learningPath: 'Clean Formulas -> Pivot Analysis -> Scenario Tables',
        hasSkillTest: true,
      },
      {
        name: 'Product Requirement Breakdown',
        difficulty: 'Intermediate',
        relevance: 'Cross-functional PM & analyst teams',
        learningPath: 'User Needs -> Scope Definition -> Milestone Prioritization',
        hasSkillTest: true,
      },
      {
        name: 'Market & Competitive Structuring',
        difficulty: 'Applied',
        relevance: 'Strategy internships & venture projects',
        learningPath: 'Segment Research -> Value Proposition -> Tradeoff Matrix',
        hasSkillTest: false,
      },
    ],
  },
  {
    id: 'soft-skills',
    name: 'Soft Skills',
    accentHex: '#65C8D0',
    description: 'Interview articulation, team collaboration, active listening, and crisp writing.',
    skills: [
      {
        name: 'Structured Technical Storytelling',
        difficulty: 'Foundation',
        relevance: 'Campus interviews & project walkthroughs',
        learningPath: 'Context -> Action -> Engineering Reasoning -> Outcome Scope',
        hasSkillTest: true,
      },
      {
        name: 'Asynchronous Team Documentation',
        difficulty: 'Foundation',
        relevance: 'Hackathons & distributed engineering teams',
        learningPath: 'Clear READMEs -> Task Handoffs -> Issue Summaries',
        hasSkillTest: false,
      },
      {
        name: 'Presentation & Question Handling',
        difficulty: 'Applied',
        relevance: 'Project demos & panel evaluations',
        learningPath: 'Pacing -> Visual Anchor -> Concise Answer Framing',
        hasSkillTest: true,
      },
    ],
  },
  {
    id: 'ai-future',
    name: 'AI & Future',
    accentHex: '#70A7F7',
    description: 'Prompt evaluation, structured AI workflows, verification habits, and automation literacy.',
    skills: [
      {
        name: 'Prompt Engineering & Verification',
        difficulty: 'Foundation',
        relevance: 'Everyday developer & analyst workflows',
        learningPath: 'Role Constraints -> Structured Output -> Output Fact-Checking',
        hasSkillTest: true,
      },
      {
        name: 'API Integration with AI Services',
        difficulty: 'Applied',
        relevance: 'Building assistant & classification features',
        learningPath: 'Key Safety -> Fallback States -> Response Schema Parsing',
        hasSkillTest: true,
      },
      {
        name: 'Retrieval & Context Grounding Basics',
        difficulty: 'Intermediate',
        relevance: 'Reducing hallucinations in study & docs assistants',
        learningPath: 'Chunking -> Context Windows -> Explicit Source Attribution',
        hasSkillTest: false,
      },
    ],
  },
];

export const SKILLCONNECT_AI_TOOLS: readonly AiWorkspaceTool[] = [
  {
    id: 'skillbuddy',
    name: 'SkillBuddy AI Assistant',
    role: 'Interactive study & career Q&A',
    availabilityNote: 'Requires configured AI API key in deployment environment.',
    structuredPreview: {
      promptLabel: 'ILLUSTRATIVE STUDENT PROMPT',
      promptExample: 'I am in B.Sc. CS Year 2—how should I sequence frontend skills before internships?',
      outputTitle: 'Structured Study Suggestion (Service-Dependent Preview)',
      outputPoints: [
        'Anchor JavaScript fundamentals & DOM clarity before moving into typed React components.',
        'Pair one relational database project with clean Git commit history and a scoped README.',
        'Note: Live assistant responses rely on configured external AI API connectivity.',
      ],
    },
  },
  {
    id: 'explainer',
    name: 'Concept Explainer',
    role: 'Break down dense technical & academic concepts',
    availabilityNote: 'Uses configured AI completion service with structured formatting.',
    structuredPreview: {
      promptLabel: 'TOPIC BREAKDOWN QUERY',
      promptExample: 'Explain REST statelessness vs. Supabase session persistence clearly.',
      outputTitle: 'Concept Breakdown Preview',
      outputPoints: [
        'Core Idea: Every HTTP request carries its own authorization token instead of server-memory sessions.',
        'Applied Contrast: Supabase Auth stores JWT tokens client-side so dashboard routes stay authenticated.',
      ],
    },
  },
  {
    id: 'reviewer',
    name: 'Resume Reviewer',
    role: 'Optional AI critique alongside rule-based scoring',
    availabilityNote: 'Separate optional AI service—distinct from deterministic section completeness.',
    structuredPreview: {
      promptLabel: 'RESUME REVIEW INPUT',
      promptExample: 'Review project bullet clarity for an entry-level frontend portfolio resume.',
      outputTitle: 'AI Clarity Critique Preview (Optional Service)',
      outputPoints: [
        'Action Verb Check: Replace vague phrases like "worked on UI" with concrete component ownership.',
        'Scope Accuracy: Clearly separate prototype features from production backend guarantees.',
      ],
    },
  },
  {
    id: 'planner',
    name: 'Learning Planner',
    role: 'Generate structured weekly study sequences',
    availabilityNote: 'Depends on configured AI service; curated roadmaps remain available offline.',
    structuredPreview: {
      promptLabel: 'PLANNING REQUEST',
      promptExample: 'Draft a 4-week evening plan to bridge SQL basics and TypeScript API calls.',
      outputTitle: 'Weekly Cadence Outline (Sample Format)',
      outputPoints: [
        'Week 1–2: Schema design, SELECT joins, and typed TypeScript response interfaces.',
        'Week 3–4: Connect frontend views to query states with clear loading/error handling.',
      ],
    },
  },
  {
    id: 'comparison',
    name: 'Skill Comparison',
    role: 'Side-by-side skill trade-offs for career tracks',
    availabilityNote: 'AI comparison mode requires active API config; core tracks remain curated.',
    structuredPreview: {
      promptLabel: 'COMPARISON PAIR',
      promptExample: 'Compare UI Design vs. Frontend Engineering preparation paths for Year 2 students.',
      outputTitle: 'Structured Track Trade-Offs (Preview)',
      outputPoints: [
        'UI Design Focus: Information hierarchy, Figma systems, accessibility contrast, case critiques.',
        'Frontend Engineering Focus: State architecture, TypeScript safety, API integration, performance.',
      ],
    },
  },
];

export const SKILLCONNECT_RESUME_SECTIONS: readonly ResumeSectionSpec[] = [
  {
    id: 'personal',
    label: 'Personal Information',
    weightLabel: '+12.5% completeness',
    samplePreview: 'Full Name · City/Region · Contact Email · GitHub / Portfolio URL',
  },
  {
    id: 'summary',
    label: 'Professional Summary',
    weightLabel: '+12.5% completeness',
    samplePreview: '2–3 focused lines linking academic stream, core skills, and target role direction.',
  },
  {
    id: 'education',
    label: 'Education',
    weightLabel: '+12.5% completeness',
    samplePreview: 'Degree Program · Institution · Study Window · Relevant Coursework',
  },
  {
    id: 'skills',
    label: 'Skills',
    weightLabel: '+12.5% completeness',
    samplePreview: 'Categorized Technical, Tools, and Soft Skills verified through Skill Hub study.',
  },
  {
    id: 'experience',
    label: 'Experience',
    weightLabel: '+12.5% completeness',
    samplePreview: 'Internships, campus leadership, or contributor responsibilities (optional for early years).',
  },
  {
    id: 'projects',
    label: 'Projects',
    weightLabel: '+12.5% completeness',
    samplePreview: 'Built systems with exact tech stack, architecture notes, and verifiable repository links.',
  },
  {
    id: 'certifications',
    label: 'Certifications',
    weightLabel: '+12.5% completeness',
    samplePreview: 'Completed coursework credentials with issuing body and completion year.',
  },
  {
    id: 'achievements',
    label: 'Achievements',
    weightLabel: '+12.5% completeness',
    samplePreview: 'Hackathon participation, academic distinctions, or documented technical milestones.',
  },
];

export const SKILLCONNECT_ROADMAP_MILESTONES: readonly RoadmapMilestone[] = [
  {
    id: 'm1',
    step: '01',
    phase: 'Foundational',
    title: 'Stream Orientation & Strength Mapping',
    lessonSummary: 'Identify primary stream alignment and baseline topic confidence before deep study.',
  },
  {
    id: 'm2',
    step: '02',
    phase: 'Core Practice',
    title: 'Core Skill Acquisition & Video Notes',
    lessonSummary: 'Work through curated concept modules, structured notes, and bookmarked study videos.',
  },
  {
    id: 'm3',
    step: '03',
    phase: 'Applied Build',
    title: 'Skill Test Checkpoints & Applied Project',
    lessonSummary: 'Complete topic-level skill assessments and assemble verifiable portfolio project artifacts.',
  },
  {
    id: 'm4',
    step: '04',
    phase: 'Launch Prep',
    title: '8-Section Resume Assembly & PDF Export',
    lessonSummary: 'Complete deterministic resume sections, run optional AI clarity review, and export PDF.',
  },
];

export const SKILLCONNECT_DASHBOARD_CATEGORIES = [
  {
    id: 'profile',
    label: 'Profile',
    backend: 'Supabase Student Record',
    summary: 'Stores student stream choice, academic focus, location filter preference, and contact links.',
  },
  {
    id: 'resumes',
    label: 'Resumes',
    backend: 'Supabase + PDF Export',
    summary: 'Saved multi-section resume drafts paired with rule-based completeness checks and print/PDF export.',
  },
  {
    id: 'tests',
    label: 'Skill Tests',
    backend: 'Supabase Attempt History',
    summary: 'Records category quiz completions and topic readiness checkpoints across Skill Hub modules.',
  },
  {
    id: 'progress',
    label: 'Learning Progress',
    backend: 'Browser localStorage Sync',
    summary: 'Tracks curated roadmap milestone completion locally in browser storage without fabricating external analytics.',
  },
  {
    id: 'videos',
    label: 'Saved Videos',
    backend: 'Supabase Study Bookmarks',
    summary: 'Curated study video bookmarks linked directly to relevant skills and roadmap phases.',
  },
] as const;
