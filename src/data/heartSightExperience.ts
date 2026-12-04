export const HEARTSIGHT_REPO_URL = 'https://github.com/Rushikesh743-maker/Heart-sight';
export const HEARTSIGHT_LIVE_URL = 'https://heart-sight.vercel.app/';

export interface RppgPipelineStage {
  id: 'camera' | 'face' | 'extract' | 'process' | 'estimate';
  step: string;
  label: string;
  techTag: string;
  summary: string;
  signalNote: string;
}

export interface IllustrativeMetricPoint {
  sample: string;
  bpm: number;
  respiration: number;
  confidence: number;
}

export interface BodyRegionSpec {
  id: 'head' | 'chest' | 'abdomen' | 'upper-back' | 'lower-back' | 'joints';
  view: 'front' | 'back';
  name: string;
  coords: { x: number; y: number };
  symptoms: {
    id: string;
    label: string;
    guidanceBySeverity: Record<
      'Mild' | 'Moderate' | 'High',
      {
        possibleCauses: string[];
        warningSigns: string[];
        homeCare: string;
        seekHelp: string;
      }
    >;
  }[];
}

export interface WellnessToolSpec {
  id: 'mindmate' | 'symptom' | 'calculators' | 'fit' | 'first-aid' | 'articles' | 'plans';
  name: string;
  engineLabel: string;
  summary: string;
  detailPoints: string[];
  disclaimer: string;
}

export const HEARTSIGHT_RPPG_PIPELINE: readonly RppgPipelineStage[] = [
  {
    id: 'camera',
    step: '01',
    label: 'CAMERA',
    techTag: 'Browser MediaDevices API',
    summary: 'Requests user-permitted webcam video frames locally inside the browser—no external video upload required.',
    signalNote: 'Input Frame Stream (Illustrative UI Simulation)',
  },
  {
    id: 'face',
    step: '02',
    label: 'FACE DETECTION',
    techTag: '@vladmandic/face-api',
    summary: 'Runs facial landmark detection to stabilize bounding coordinates and isolate a clean forehead Region of Interest (ROI).',
    signalNote: 'Landmark Anchor: Forehead ROI Box Locked',
  },
  {
    id: 'extract',
    step: '03',
    label: 'SIGNAL EXTRACTION',
    techTag: 'HTMLCanvas RGB Buffer',
    summary: 'Samples average red, green, and blue channel intensities across successive frames from the forehead canvas region.',
    signalNote: 'RGB Channels Collected -> Green Channel Pulsatile Trace',
  },
  {
    id: 'process',
    step: '04',
    label: 'SIGNAL PROCESSING',
    techTag: 'Bandpass Filtering & Frequency Analysis',
    summary: 'Detrends motion noise, filters physiological frequency bands, and extracts dominant periodic peaks over time.',
    signalNote: 'Dominant Frequency Spectrum -> Experimental Estimate',
  },
  {
    id: 'estimate',
    step: '05',
    label: 'ESTIMATED METRICS',
    techTag: 'Experimental Wellness Readout',
    summary: 'Outputs experimental BPM, estimated respiration rate, and a signal confidence score for personal reflection.',
    signalNote: 'Non-Clinical Estimate + Confidence Indicator',
  },
];

export const HEARTSIGHT_SAMPLE_TRACE: readonly IllustrativeMetricPoint[] = [
  { sample: '00s', bpm: 71, respiration: 15, confidence: 76 },
  { sample: '10s', bpm: 73, respiration: 15, confidence: 82 },
  { sample: '20s', bpm: 72, respiration: 16, confidence: 86 },
  { sample: '30s', bpm: 74, respiration: 16, confidence: 88 },
  { sample: '40s', bpm: 73, respiration: 15, confidence: 85 },
  { sample: '50s', bpm: 72, respiration: 15, confidence: 87 },
];

export const HEARTSIGHT_BODY_REGIONS: readonly BodyRegionSpec[] = [
  {
    id: 'head',
    view: 'front',
    name: 'Head & Temples',
    coords: { x: 110, y: 44 },
    symptoms: [
      {
        id: 'headache',
        label: 'Tension Headache / Pressure',
        guidanceBySeverity: {
          Mild: {
            possibleCauses: ['Eye strain from screens', 'Dehydration', 'Muscular scalp tension'],
            warningSigns: ['Sudden thunderclap onset', 'Visual loss or confusion'],
            homeCare: 'Hydrate evenly, rest eyes away from bright displays, and reduce ambient glare.',
            seekHelp: 'Consult a clinician if headache persists beyond 48 hours or intensifies rapidly.',
          },
          Moderate: {
            possibleCauses: ['Sustained posture strain', 'Sleep disruption', 'Sinus congestion'],
            warningSigns: ['Stiff neck or high fever', 'Slurred speech or weakness'],
            homeCare: 'Pause exertion in a quiet room, maintain hydration, and track frequency.',
            seekHelp: 'Seek professional medical advice for recurring moderate headaches.',
          },
          High: {
            possibleCauses: ['Acute migraine episode', 'Urgent neurological or vascular event'],
            warningSigns: ['Severe sudden onset', 'Fainting, numbness, or vision disturbance'],
            homeCare: 'Avoid driving or physical strain while awaiting clinical evaluation.',
            seekHelp: 'Seek urgent medical care immediately for severe or sudden head pain.',
          },
        },
      },
    ],
  },
  {
    id: 'chest',
    view: 'front',
    name: 'Chest & Thorax',
    coords: { x: 110, y: 108 },
    symptoms: [
      {
        id: 'tightness',
        label: 'Chest Tightness / Discomfort',
        guidanceBySeverity: {
          Mild: {
            possibleCauses: ['Upper body muscle soreness', 'Acid reflux / indigestion', 'Stress breathing'],
            warningSigns: ['Spreading pain to jaw or arm', 'Shortness of breath or dizziness'],
            homeCare: 'Rest in an upright posture, slow diaphragmatic breathing, and monitor closely.',
            seekHelp: 'Contact a clinician if chest discomfort repeats or has no clear muscular cause.',
          },
          Moderate: {
            possibleCauses: ['Respiratory irritation', 'Musculoskeletal strain', 'Cardiorespiratory stress'],
            warningSigns: ['Cold sweats', 'Breathlessness at rest or faintness'],
            homeCare: 'Stop physical activity immediately and avoid self-medicating without advice.',
            seekHelp: 'Prompt medical assessment is recommended for any unexplained chest pressure.',
          },
          High: {
            possibleCauses: ['Potential cardiac or pulmonary emergency requiring clinical evaluation'],
            warningSigns: ['Crushing pressure', 'Radiating arm/back pain', 'Severe shortness of breath'],
            homeCare: 'Do not drive yourself—remain still and summon emergency response.',
            seekHelp: 'Call emergency medical services immediately.',
          },
        },
      },
    ],
  },
  {
    id: 'abdomen',
    view: 'front',
    name: 'Abdomen & Core',
    coords: { x: 110, y: 158 },
    symptoms: [
      {
        id: 'cramping',
        label: 'Abdominal Discomfort / Cramping',
        guidanceBySeverity: {
          Mild: {
            possibleCauses: ['Mild dietary indigestion', 'Gas buildup', 'Dehydration'],
            warningSigns: ['Localized sharp pain', 'Persistent vomiting or fever'],
            homeCare: 'Sip clear fluids and avoid heavy or spicy meals while monitoring comfort.',
            seekHelp: 'Speak with a doctor if discomfort continues beyond 2–3 days.',
          },
          Moderate: {
            possibleCauses: ['Gastrointestinal upset', 'Food intolerance', 'Viral stomach irritation'],
            warningSigns: ['Inability to keep fluids down', 'High fever or tenderness'],
            homeCare: 'Focus on oral rehydration and rest until symptoms ease.',
            seekHelp: 'Seek medical evaluation for persistent moderate abdominal pain or fever.',
          },
          High: {
            possibleCauses: ['Acute abdominal condition requiring prompt assessment'],
            warningSigns: ['Rigid abdomen', 'Severe lower-right pain', 'Blood in stool or vomit'],
            homeCare: 'Avoid eating or taking painkillers prior to urgent medical assessment.',
            seekHelp: 'Seek immediate urgent medical evaluation.',
          },
        },
      },
    ],
  },
  {
    id: 'upper-back',
    view: 'back',
    name: 'Upper Back & Shoulders',
    coords: { x: 110, y: 98 },
    symptoms: [
      {
        id: 'stiffness',
        label: 'Postural Stiffness / Knot',
        guidanceBySeverity: {
          Mild: {
            possibleCauses: ['Prolonged desk posture', 'Shoulder tension'],
            warningSigns: ['Numbness tingling down arms', 'Chest tightness alongside back ache'],
            homeCare: 'Adjust monitor height, take gentle shoulder mobility breaks, apply warm compress.',
            seekHelp: 'Consult physiotherapy or medical care if nerve tingling appears.',
          },
          Moderate: {
            possibleCauses: ['Muscle overuse strain', 'Cervical stiffness'],
            warningSigns: ['Loss of grip strength', 'Radiating pain below elbow'],
            homeCare: 'Avoid heavy overhead lifting and alternate gentle rest with light mobility.',
            seekHelp: 'Book a clinical checkup if movement remains restricted after several days.',
          },
          High: {
            possibleCauses: ['Acute muscular tear', 'Nerve root compression or referred pain'],
            warningSigns: ['Severe sudden onset', 'Shortness of breath or weakness'],
            homeCare: 'Immobilize strenuous motion and seek prompt assessment.',
            seekHelp: 'Seek prompt medical attention immediately.',
          },
        },
      },
    ],
  },
  {
    id: 'lower-back',
    view: 'back',
    name: 'Lower Back (Lumbar)',
    coords: { x: 110, y: 156 },
    symptoms: [
      {
        id: 'ache',
        label: 'Lumbar Ache / Strain',
        guidanceBySeverity: {
          Mild: {
            possibleCauses: ['Extended sitting', 'Light lifting fatigue'],
            warningSigns: ['Leg numbness or tingling', 'Weakness in feet'],
            homeCare: 'Gentle walking, lumbar support cushion, avoid prolonged bed rest.',
            seekHelp: 'Consult a clinician if lower back ache lingers beyond a week.',
          },
          Moderate: {
            possibleCauses: ['Lumbar muscle strain', 'Sciatic irritation'],
            warningSigns: ['Shooting pain below knee', 'Progressive numbness'],
            homeCare: 'Apply short intervals of cold/warm compress and limit bending twists.',
            seekHelp: 'Seek medical evaluation for radiating leg pain or persistent limitation.',
          },
          High: {
            possibleCauses: ['Acute disc or nerve compression requiring urgent assessment'],
            warningSigns: ['Loss of bladder/bowel control', 'Sudden leg weakness'],
            homeCare: 'Avoid strenuous movement and arrange urgent evaluation.',
            seekHelp: 'Seek emergency medical evaluation immediately.',
          },
        },
      },
    ],
  },
  {
    id: 'joints',
    view: 'front',
    name: 'Knees & Joints',
    coords: { x: 86, y: 242 },
    symptoms: [
      {
        id: 'joint-sore',
        label: 'Joint Soreness / Swelling',
        guidanceBySeverity: {
          Mild: {
            possibleCauses: ['Activity fatigue', 'Mild joint stiffness after rest'],
            warningSigns: ['Noticeable warmth and swelling', 'Joint locking'],
            homeCare: 'Moderate impact load and use gentle low-resistance range of motion.',
            seekHelp: 'See a doctor if swelling or persistent stiffness develops.',
          },
          Moderate: {
            possibleCauses: ['Repetitive overuse', 'Ligament/tendon strain'],
            warningSigns: ['Joint instability', 'Pain bearing normal body weight'],
            homeCare: 'Rest the joint, elevate when seated, and avoid high-impact activity.',
            seekHelp: 'Arrange an orthopedic or primary care evaluation.',
          },
          High: {
            possibleCauses: ['Acute joint injury, fracture risk, or severe inflammation'],
            warningSigns: ['Unable to bear weight', 'Visible joint deformity or fever'],
            homeCare: 'Support the limb in a neutral resting position without forcing motion.',
            seekHelp: 'Seek urgent medical care right away.',
          },
        },
      },
    ],
  },
];

export const HEARTSIGHT_TOOLKIT: readonly WellnessToolSpec[] = [
  {
    id: 'mindmate',
    name: 'MindMate',
    engineLabel: 'OpenAI API Integration (Configured Service)',
    summary: 'Conversational emotional support companion helping users reflect on stress, mood patterns, and calming habits.',
    detailPoints: [
      'Powered by configured OpenAI completion services when API credentials are supplied.',
      'Designed as an empathetic check-in aid—explicitly non-therapeutic and not a substitute for mental healthcare professionals.',
    ],
    disclaimer: 'AI-assisted conversational support only; never replaces crisis care or licensed counseling.',
  },
  {
    id: 'symptom',
    name: 'Symptom Checker',
    engineLabel: 'Deterministic Rule-Based Guidance',
    summary: 'Structured questionnaire pairing body symptoms and intensity cues with categorized educational guidance.',
    detailPoints: [
      'Uses rule-based decision logic to organize possible considerations and red-flag warnings.',
      'Links seamlessly with the Front/Back Body Map workflow.',
    ],
    disclaimer: 'Rule-based informational reference only—never provides a clinical diagnosis.',
  },
  {
    id: 'calculators',
    name: 'Health Calculators',
    engineLabel: 'Deterministic Formulas (BMI / Calories / HR Zones)',
    summary: 'Computes BMI ranges, daily maintenance calorie estimates, and training heart-rate zone bands directly in browser state.',
    detailPoints: [
      'Try the interactive calculator widget inside this panel using any sample height/weight/age values.',
      'Zero personal inputs leave the browser during calculation.',
    ],
    disclaimer: 'General wellness reference math—individual targets vary by clinical context.',
  },
  {
    id: 'fit',
    name: 'HeartSight Fit',
    engineLabel: 'Dedicated Activity & Fitness Module Route',
    summary: 'Integrated navigation module surfaced alongside Heart Monitor and Calculators for general movement and fitness orientation.',
    detailPoints: [
      'Exposed directly in the primary HeartSight navigation bar (`HeartSight Fit`) alongside health education tools.',
      'Portfolio presentation notes its verified route presence without fabricating unverified step sensors or workout logs.',
    ],
    disclaimer: 'Presented strictly from verified navigation & capability records.',
  },
  {
    id: 'first-aid',
    name: 'First Aid Assistant',
    engineLabel: 'Structured Reference Protocol Library',
    summary: 'Step-by-step quick-reference checklists for common minor injuries, burns, choking basics, and emergency escalation cues.',
    detailPoints: [
      'Presents calm, scannable immediate steps alongside clear cues for calling emergency services.',
    ],
    disclaimer: 'Educational reference aid; dial local emergency responders immediately in life-threatening situations.',
  },
  {
    id: 'articles',
    name: 'Articles & Education',
    engineLabel: 'Curated Wellness Learning Library',
    summary: 'Readable guides covering sleep hygiene, cardiovascular awareness, hydration, and everyday preventive literacy.',
    detailPoints: [
      'Pairs interactive tools with approachable background reading inside the same dark/light theme experience.',
    ],
    disclaimer: 'General educational articles curated for personal wellness awareness.',
  },
  {
    id: 'plans',
    name: 'Wellness Plans',
    engineLabel: 'Gemini API Integration (Where Configured)',
    summary: 'Generates structured daily wellness routine outlines via Gemini API when configured in the environment.',
    detailPoints: [
      'Adapts light hydration, movement, and rest reminders when Gemini API connectivity is active.',
    ],
    disclaimer: 'AI-generated lifestyle outlines depend on configured Gemini keys and are non-medical.',
  },
];

export const HEARTSIGHT_STACK_ARCHITECTURE = [
  {
    id: 'capture',
    layer: '01 // BROWSER CAPTURE & SIGNAL PIPELINE',
    items: [
      'Browser MediaDevices API (Local Webcam Frame Capture)',
      '@vladmandic/face-api (face-api.js Facial Landmarks & ROI)',
      'HTML5 Canvas (Forehead RGB Channel Extraction)',
    ],
  },
  {
    id: 'interface',
    layer: '02 // APPLICATION UI & VISUALIZATION',
    items: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'shadcn/ui',
      'Recharts (BPM, Respiration & History Charts)',
    ],
  },
  {
    id: 'integrations',
    layer: '03 // PERSISTENCE & CONFIGURABLE AI SERVICES',
    items: [
      'Browser localStorage (Measurement Session History + CSV Export)',
      'Supabase (Platform Services)',
      'OpenAI API Integration (MindMate Chat)',
      'Gemini API Integration (Wellness Plans)',
    ],
  },
] as const;
