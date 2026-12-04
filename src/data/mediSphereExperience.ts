export interface MediSphereHeroFlowStep {
  id: 'request' | 'reception' | 'doctor' | 'lab' | 'report';
  step: string;
  label: string;
  fromNode: string;
  toNode: string;
  packetText: string;
  detail: string;
}

export interface MediSphereJourneyStep {
  step: string;
  role: 'Patient' | 'Reception' | 'Doctor' | 'Laboratory';
  title: string;
  statusTag: string;
  explanation: string;
  interfaceFragment: {
    label: string;
    primary: string;
    meta: string;
  };
}

export interface MediSphereAssistantAction {
  id: string;
  label: string;
  demoOutputTitle: string;
  demoOutputBody: string;
}

export const MEDISPHERE_REPO_URL =
  'https://github.com/Rushikesh743-maker/MediSphere-Healthcare-Management-System';
export const MEDISPHERE_LIVE_URL =
  'https://medi-sphere-healthcare-management-s.vercel.app';

export const MEDISPHERE_HERO_FLOWS: readonly MediSphereHeroFlowStep[] = [
  {
    id: 'request',
    step: '01',
    label: 'PATIENT REQUEST',
    fromNode: 'Patient',
    toNode: 'Reception',
    packetText: 'Appointment Request · Demo Visit',
    detail: 'Patient submits a requested consultation slot from the Patient dashboard.',
  },
  {
    id: 'reception',
    step: '02',
    label: 'RECEPTION SCHEDULE',
    fromNode: 'Reception',
    toNode: 'Doctor',
    packetText: 'Status: CONFIRMED → QUEUE #04',
    detail: 'Reception confirms availability, places patient in queue, and links record to Doctor.',
  },
  {
    id: 'doctor',
    step: '03',
    label: 'LAB ORDER ISSUED',
    fromNode: 'Doctor',
    toNode: 'Laboratory',
    packetText: 'Lab Request: Complete Blood Count (CBC)',
    detail: 'Doctor records consultation notes & submits an in-app laboratory test order.',
  },
  {
    id: 'lab',
    step: '04',
    label: 'LAB PROCESSING',
    fromNode: 'Laboratory',
    toNode: 'Patient',
    packetText: 'Status: PENDING → IN PROGRESS → COMPLETED',
    detail: 'Laboratory enters sample report values and marks the request COMPLETED.',
  },
  {
    id: 'report',
    step: '05',
    label: 'CARE JOURNEY SYNCED',
    fromNode: 'Patient',
    toNode: 'Doctor',
    packetText: 'Report & Follow-Up Visible Across Care Team',
    detail: 'Patient profile and consultation summary remain aligned in shared demo state.',
  },
];

export const MEDISPHERE_RECEPTION_QUEUE = [
  {
    id: 'APT-201',
    patient: 'Aarav Kulkarni (Demo)',
    requestedSlot: '10:30 AM · General Medicine',
    doctor: 'Dr. Meera Deshpande (Demo)',
    status: 'CONFIRMED' as const,
    queueTag: 'QUEUE #04',
    billingNote: 'Consultation Fee Receipt #INV-04 (Demo)',
  },
  {
    id: 'APT-202',
    patient: 'Neha Joshi (Demo)',
    requestedSlot: '11:00 AM · Follow-Up Review',
    doctor: 'Dr. Meera Deshpande (Demo)',
    status: 'REQUESTED' as const,
    queueTag: 'Awaiting Confirmation',
    billingNote: 'Pending Desk Confirmation',
  },
  {
    id: 'APT-203',
    patient: 'Rohan Patil (Demo)',
    requestedSlot: '11:45 AM · Unassigned Slot',
    doctor: 'Clinician Slot Unavailable',
    status: 'REJECTED' as const,
    queueTag: 'Reschedule Suggested',
    billingNote: 'No Charge Logged',
  },
] as const;

export const MEDISPHERE_LAB_QUEUE = [
  {
    id: 'LAB-81',
    patient: 'Aarav Kulkarni (Demo)',
    orderedBy: 'Dr. Meera Deshpande (Demo)',
    testName: 'Complete Blood Count (CBC)',
    status: 'COMPLETED' as const,
    resultSummary: 'Demo Entry: Hemoglobin 13.8 g/dL · WBC within reference sample interval.',
  },
  {
    id: 'LAB-82',
    patient: 'Aarav Kulkarni (Demo)',
    orderedBy: 'Dr. Meera Deshpande (Demo)',
    testName: 'Fasting Blood Glucose',
    status: 'IN PROGRESS' as const,
    resultSummary: 'Technician preparing sample report entry inside demo lab form.',
  },
  {
    id: 'LAB-83',
    patient: 'Neha Joshi (Demo)',
    orderedBy: 'Dr. Meera Deshpande (Demo)',
    testName: 'Lipid Profile Panel',
    status: 'PENDING' as const,
    resultSummary: 'Incoming request awaiting initial laboratory intake.',
  },
] as const;

export const MEDISPHERE_JOURNEY_STEPS: readonly MediSphereJourneyStep[] = [
  {
    step: '01',
    role: 'Patient',
    title: 'Patient submits an appointment request',
    statusTag: 'REQUESTED',
    explanation:
      'From the Patient Portal, a user requests an upcoming slot with reason notes and profile context.',
    interfaceFragment: {
      label: 'PATIENT PORTAL // DEMO SUBMISSION',
      primary: 'Request: General Medicine Consultation (10:30 AM)',
      meta: 'Demo Patient: Aarav Kulkarni · State: REQUESTED',
    },
  },
  {
    step: '02',
    role: 'Reception',
    title: 'Reception reviews availability and queues visit',
    statusTag: 'CONFIRMED → QUEUE',
    explanation:
      'Reception verifies clinician slot availability, confirms the appointment (or rejects conflicts), updates queue order, and logs desk billing.',
    interfaceFragment: {
      label: 'RECEPTION DESK // SCHEDULING QUEUE',
      primary: 'APT-201 Confirmed -> Assigned Queue Position #04',
      meta: 'Doctor Availability Checked · Billing Receipt #INV-04 (Demo)',
    },
  },
  {
    step: '03',
    role: 'Doctor',
    title: 'Appointment surfaces inside Doctor Workspace',
    statusTag: 'IN QUEUE FOR REVIEW',
    explanation:
      'Confirmed appointments populate the Doctor daily overview alongside relevant patient demographics and prior visit records.',
    interfaceFragment: {
      label: 'DOCTOR WORKSPACE // DAILY SCHEDULE',
      primary: 'Active Queue Patient: Aarav Kulkarni (Demo Profile)',
      meta: 'Past Record Snippet & Request Context Loaded from Shared Store',
    },
  },
  {
    step: '04',
    role: 'Doctor',
    title: 'Doctor records consultation notes & treatment plan',
    statusTag: 'CONSULTATION SAVED',
    explanation:
      'Clinician enters symptoms, preliminary assessment notes, treatment steps, medication dosage fields, and next follow-up date.',
    interfaceFragment: {
      label: 'CLINICAL CONSULTATION DOCUMENT (DEMO)',
      primary: 'Notes Recorded · Medication Fields + Follow-up (7 Days) Saved',
      meta: 'Stored in In-Memory Clinical Store for Downstream Care Continuity',
    },
  },
  {
    step: '05',
    role: 'Doctor',
    title: 'Doctor initiates laboratory test request',
    statusTag: 'LAB: PENDING',
    explanation:
      'Linked diagnostic test orders dispatch directly into the Laboratory queue tagged with patient ID and ordering clinician.',
    interfaceFragment: {
      label: 'DOCTOR -> LAB ORDER DISPATCH',
      primary: 'Ordered: Complete Blood Count (CBC) + Fasting Glucose',
      meta: 'Order Reference: LAB-81 / LAB-82 · Status: PENDING',
    },
  },
  {
    step: '06',
    role: 'Laboratory',
    title: 'Laboratory processes tests and records results',
    statusTag: 'IN PROGRESS → COMPLETED',
    explanation:
      'Lab staff transition incoming orders from PENDING to IN PROGRESS, enter observed report values manually, and finalize COMPLETED status.',
    interfaceFragment: {
      label: 'LABORATORY WORKBENCH (DEMO ENTRY)',
      primary: 'Report LAB-81 Marked COMPLETED · Printable Preview Ready',
      meta: 'Manual Demo Result Entry (No Hardware Analyzer Integration Claimed)',
    },
  },
  {
    step: '07',
    role: 'Patient',
    title: 'Completed report & notes return to Patient Journey',
    statusTag: 'CARE LOOP CLOSED',
    explanation:
      'Completed reports and saved follow-up schedule appear transparently for both Patient review and clinician follow-up.',
    interfaceFragment: {
      label: 'SHARED PATIENT RECORD // COMPLETE CYCLE',
      primary: 'Consultation Summary + LAB-81 PDF Preview Available',
      meta: 'One Patient · Four Roles · Shared In-Memory Coordination',
    },
  },
];

export const MEDISPHERE_ASSISTANT_ACTIONS: readonly MediSphereAssistantAction[] = [
  {
    id: 'summarize',
    label: 'Summarize Patient History',
    demoOutputTitle: 'Predefined Mock Summary (Demo Data)',
    demoOutputBody:
      'Illustrative template output: Recaps prior demo appointments, listed allergies, and latest completed CBC entry for rapid clinician scan prior to consultation.',
  },
  {
    id: 'conditions',
    label: 'Suggest Conditions',
    demoOutputTitle: 'Illustrative Keyword Mapping (Predefined Prototype)',
    demoOutputBody:
      'Sample static suggestion list displayed solely to demonstrate UI layout—not derived from live LLM inference or clinically validated diagnostic logic.',
  },
  {
    id: 'lab-tests',
    label: 'Recommend Lab Tests',
    demoOutputTitle: 'Mock Lab Order Template (Demo Prototype)',
    demoOutputBody:
      'Predefined panel suggestion (e.g., CBC / Fasting Glucose checkboxes) ready for manual clinician review before ordering.',
  },
  {
    id: 'drug-check',
    label: 'Drug Interaction Check',
    demoOutputTitle: 'Simulated Interaction UI Notice (Unverified Mock)',
    demoOutputBody:
      'Predefined static UI placeholder demonstrating alert card styling; does NOT connect to a pharmacological database or verified interaction engine.',
  },
  {
    id: 'notes',
    label: 'Generate Consultation Notes',
    demoOutputTitle: 'Draft SOAP Note Template (Predefined Demo)',
    demoOutputBody:
      'Populates editable subjective/objective/assessment/plan text blocks in the consultation form using canned template copy.',
  },
  {
    id: 'prescription',
    label: 'Draft Prescription',
    demoOutputTitle: 'Structured Medication Row Template (Demo UI)',
    demoOutputBody:
      'Pre-fills sample medicine, dosage, and frequency fields inside the editor for human entry; never autonomously authorizes prescriptions.',
  },
];

export const MEDISPHERE_STACK_TIERS = [
  {
    id: 'frontend',
    layer: '01 // VERIFIED FRONTEND STACK',
    note: 'Modern typed client UI architecture built around role-specific workspaces.',
    items: [
      'React 19',
      'TypeScript',
      'TanStack Router',
      'TanStack Start',
      'Tailwind CSS',
      'Radix UI',
      'Recharts',
      'Lucide React',
    ],
  },
  {
    id: 'utilities',
    layer: '02 // APPLICATION STATE & DEMO AUTH',
    note: 'Client state coordination using seeded mock data, local storage role login & placeholder API hooks.',
    items: [
      'Axios API Client (Placeholder Spring Boot Hooks)',
      'Role-Based Demo Navigation',
      'In-Memory Stores & Seeded Records',
      'Local Storage Hardcoded Demo Credentials',
    ],
  },
] as const;
