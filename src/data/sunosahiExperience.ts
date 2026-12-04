export interface SunoSahiWaveStage {
  id: 'waveform' | 'transcript' | 'highlights' | 'verification' | 'memory';
  step: string;
  label: string;
  caption: string;
  detail: string;
}

export interface SunoSahiDriftStage {
  id: string;
  step: string;
  role: string;
  channel: string;
  utterance: string;
  stateLabel: string;
  tone: 'preserved' | 'shifted' | 'omitted' | 'ambiguous';
  attributeStates: readonly {
    attribute: string;
    value: string;
    status: 'PRESERVED' | 'MISMATCH' | 'MISSING' | 'AMBIGUOUS';
  }[];
}

export interface SunoSahiChecksumFact {
  id: string;
  entityType:
    | 'Medication Name'
    | 'Dosage'
    | 'Frequency'
    | 'Timing'
    | 'Duration'
    | 'Precautions'
    | 'Follow-up Details'
    | 'Vitals';
  status: 'PRESERVED' | 'MISMATCH' | 'MISSING' | 'AMBIGUOUS';
  originalPhrase: string;
  extractedValue: string;
  receiverPhrase: string;
  comparisonResult: string;
  supportingEvidence: string;
  multilingualPatterns: {
    en: string;
    hi: string;
    mr: string;
  };
}

export interface SunoSahiChainNode {
  id: string;
  step: string;
  role: string;
  handoffLabel: string;
  instructionReceived: string;
  preservedItems: readonly string[];
  changedOrMissing: readonly string[];
  traceAnchor: string;
  tone: 'preserved' | 'shifted' | 'omitted' | 'ambiguous';
}

export interface SunoSahiMemoryRecord {
  id: string;
  categoryLabel: string;
  sourceConversation: string;
  contextLabel: string;
  consentStatus: 'Consent Obtained';
  extractedFact: string;
  evidenceQuote: string;
  redactionNote: string;
  relatedIds: readonly string[];
}

export interface SunoSahiAskLocaleResponse {
  lang: 'en' | 'hi' | 'mr';
  label: string;
  questionDisplay: string;
  answer: string;
  sourceRef: string;
  evidenceExcerpt: string;
  uncertaintyNote: string;
}

export interface SunoSahiGraphNode {
  id: string;
  kind: 'person' | 'organization' | 'conversation' | 'instruction' | 'action' | 'outcome';
  label: string;
  sublabel: string;
  x: number;
  y: number;
  detail: string;
  sourceRef: string;
}

export interface SunoSahiGraphEdge {
  from: string;
  to: string;
  relation: string;
}

export const SUNOSAHI_REPO_URL = 'https://github.com/Rushikesh743-maker/SunoSahi';

export const SUNOSAHI_HERO_SEQUENCE: readonly SunoSahiWaveStage[] = [
  {
    id: 'waveform',
    step: '01',
    label: 'VOICE',
    caption: 'Organic spoken utterance captured (22s illustrative clip)',
    detail: 'Audio enters cleanly without altering acoustic evidence or fabricating speaker identity.',
  },
  {
    id: 'transcript',
    step: '02',
    label: 'TRANSCRIPTION',
    caption: 'Raw ASR transcript + timestamped segments separated from summaries',
    detail: 'Gnani Prisma performs acoustic speech-to-text while original transcripts stay preserved verbatim.',
  },
  {
    id: 'highlights',
    step: '03',
    label: 'UNDERSTANDING',
    caption: 'Deterministic extraction tags medication, dosage, timing & follow-up',
    detail: 'Rule-based patterns across English, Hindi, and Marathi isolate critical spans with character offsets.',
  },
  {
    id: 'verification',
    step: '04',
    label: 'MEANING VERIFICATION',
    caption: 'Checksum confirms PRESERVED vs MISMATCH / MISSING / AMBIGUOUS',
    detail: 'Original instruction compared against receiver recall so silent omissions become visible.',
  },
  {
    id: 'memory',
    step: '05',
    label: 'MEMORY & SHARING',
    caption: 'Consent-gated searchable memory & selective Family Connect',
    detail: 'De-duplicated, secret-filtered facts remain queryable with quotes and user-chosen recipients.',
  },
];

export const SUNOSAHI_DRIFT_STAGES: readonly SunoSahiDriftStage[] = [
  {
    id: 'doctor',
    step: '01',
    role: 'Doctor (Original Instruction)',
    channel: 'Spoken Consultation Note',
    utterance:
      'Start Amoxicillin 500mg twice daily strictly after meals for 5 days. Do not skip doses early even if fever drops, and return for review if temp rises above 101°F.',
    stateLabel: 'Complete Source Meaning',
    tone: 'preserved',
    attributeStates: [
      { attribute: 'Medication', value: 'Amoxicillin', status: 'PRESERVED' },
      { attribute: 'Dosage', value: '500mg', status: 'PRESERVED' },
      { attribute: 'Frequency', value: 'Twice daily', status: 'PRESERVED' },
      { attribute: 'Timing', value: 'After meals', status: 'PRESERVED' },
      { attribute: 'Precautions', value: 'Do not stop early', status: 'PRESERVED' },
      { attribute: 'Follow-up', value: 'Return if temp > 101°F', status: 'PRESERVED' },
    ],
  },
  {
    id: 'nurse',
    step: '02',
    role: 'Charge Nurse Summary',
    channel: 'Shift Handoff Verbal Relay',
    utterance:
      'Patient needs Amoxicillin twice a day for 5 days after food. Keep monitoring temperature in case we need a follow-up.',
    stateLabel: 'Dosage Value & Precaution Dropped',
    tone: 'omitted',
    attributeStates: [
      { attribute: 'Medication', value: 'Amoxicillin', status: 'PRESERVED' },
      { attribute: 'Dosage', value: 'Not repeated', status: 'MISSING' },
      { attribute: 'Frequency', value: 'Twice a day', status: 'PRESERVED' },
      { attribute: 'Timing', value: 'After food', status: 'PRESERVED' },
      { attribute: 'Precautions', value: 'Omitted early-stop warning', status: 'MISSING' },
      { attribute: 'Follow-up', value: 'Vague temperature threshold', status: 'AMBIGUOUS' },
    ],
  },
  {
    id: 'attendant',
    step: '03',
    role: 'Informal Recall / Helper Note',
    channel: 'Spoken Telephone Reminder',
    utterance:
      'Give Amoxicillin 250mg morning and night for 5 days. Stop once the fever settles down.',
    stateLabel: 'Dose Shifted + Precaution Reversed',
    tone: 'shifted',
    attributeStates: [
      { attribute: 'Medication', value: 'Amoxicillin', status: 'PRESERVED' },
      { attribute: 'Dosage', value: '250mg recalled (vs 500mg)', status: 'MISMATCH' },
      { attribute: 'Frequency', value: 'Morning & night (~2x)', status: 'PRESERVED' },
      { attribute: 'Timing', value: 'Meal requirement lost', status: 'MISSING' },
      { attribute: 'Precautions', value: 'Inverse instruction ("stop early")', status: 'MISMATCH' },
      { attribute: 'Follow-up', value: 'Omitted', status: 'MISSING' },
    ],
  },
  {
    id: 'patient',
    step: '04',
    role: 'Final Understanding Received',
    channel: 'Without Meaning Verification',
    utterance:
      '“Take one small tablet in the morning and evening for a few days until I feel better.”',
    stateLabel: 'Critical Meaning Distorted',
    tone: 'ambiguous',
    attributeStates: [
      { attribute: 'Medication', value: 'Unclear name (“small tablet”)', status: 'AMBIGUOUS' },
      { attribute: 'Dosage', value: 'Unknown strength', status: 'MISSING' },
      { attribute: 'Frequency', value: 'Morning & evening', status: 'PRESERVED' },
      { attribute: 'Timing', value: 'No meal timing anchor', status: 'MISSING' },
      { attribute: 'Precautions', value: 'Misunderstood stop rule', status: 'MISMATCH' },
      { attribute: 'Follow-up', value: 'Missing escalation trigger', status: 'MISSING' },
    ],
  },
];

export const SUNOSAHI_INBOX_FORMATS = [
  'WAV',
  'MP3',
  'M4A',
  'OGG',
  'WEBM',
  'FLAC',
  'AAC',
] as const;

export const SUNOSAHI_CHECKSUM_FACTS: readonly SunoSahiChecksumFact[] = [
  {
    id: 'med-name',
    entityType: 'Medication Name',
    status: 'PRESERVED',
    originalPhrase: 'Start Tab Amoxicillin 500mg...',
    extractedValue: 'Amoxicillin',
    receiverPhrase: '...take Amoxicillin capsules after meals...',
    comparisonResult: 'Entity matches normalized drug token across source and receiver.',
    supportingEvidence: 'Lexical match on medication entity inside both transcript spans.',
    multilingualPatterns: {
      en: 'Amoxicillin / prescribed tablet',
      hi: 'एमोक्सिसिलिन गोली / दवा',
      mr: 'अॅमोक्सिसिलिन गोळी / औषध',
    },
  },
  {
    id: 'dosage',
    entityType: 'Dosage',
    status: 'MISMATCH',
    originalPhrase: '...Amoxicillin 500mg twice daily...',
    extractedValue: '500mg -> 250mg recalled',
    receiverPhrase: '...take 250mg morning and night...',
    comparisonResult: 'Numeric strength diverges (500mg specified vs 250mg understood).',
    supportingEvidence: 'Rule-based unit extractor detected conflicting mg values.',
    multilingualPatterns: {
      en: '500mg / two tablets vs 250mg',
      hi: '500 मिलीग्राम बनाम 250 मिलीग्राम',
      mr: '500 मिग्रॅ विरुद्ध 250 मिग्रॅ',
    },
  },
  {
    id: 'frequency',
    entityType: 'Frequency',
    status: 'PRESERVED',
    originalPhrase: '...twice daily for five days...',
    extractedValue: '2x / day',
    receiverPhrase: '...morning and evening twice a day...',
    comparisonResult: 'Interval frequency aligns semantically across expressions.',
    supportingEvidence: 'Mapped "twice daily" and "morning and evening" to twice-daily schedule.',
    multilingualPatterns: {
      en: 'twice daily / BD',
      hi: 'दिन में दो बार (सुबह-शाम)',
      mr: 'दिवसातून दोनदा (सकाळ-संध्याकाळ)',
    },
  },
  {
    id: 'timing',
    entityType: 'Timing',
    status: 'AMBIGUOUS',
    originalPhrase: '...strictly after meals...',
    extractedValue: 'Post-meal vs "in the morning"',
    receiverPhrase: '...usually early morning before heading out...',
    comparisonResult: 'Meal-relative timing constraint is underspecified in receiver note.',
    supportingEvidence: 'Receiver specifies clock window without confirming food intake relation.',
    multilingualPatterns: {
      en: 'after meals / empty stomach',
      hi: 'खाने के बाद / खाली पेट',
      mr: 'जेवणानंतर / रिकाम्या पोटी',
    },
  },
  {
    id: 'duration',
    entityType: 'Duration',
    status: 'PRESERVED',
    originalPhrase: '...continue full course for 5 days...',
    extractedValue: '5 days',
    receiverPhrase: '...continue taking it for five days...',
    comparisonResult: 'Treatment duration count (5 days) preserved accurately.',
    supportingEvidence: 'Matched normalized integer duration across numeric and word forms.',
    multilingualPatterns: {
      en: 'for 5 days',
      hi: '5 दिनों तक लगातार',
      mr: 'सलग ५ दिवस',
    },
  },
  {
    id: 'precautions',
    entityType: 'Precautions',
    status: 'MISSING',
    originalPhrase: '...do not discontinue course early if fever settles...',
    extractedValue: 'Omitted caution',
    receiverPhrase: '[Not mentioned in receiver explanation]',
    comparisonResult: 'Critical course-completion precaution was omitted by receiver.',
    supportingEvidence: 'Zero precaution clauses detected in receiver transcript span.',
    multilingualPatterns: {
      en: 'do not skip / avoid driving',
      hi: 'कोर्स अधूरा न छोड़ें / सावधानी',
      mr: 'औषध मधूनच बंद करू नका',
    },
  },
  {
    id: 'followup',
    entityType: 'Follow-up Details',
    status: 'MISSING',
    originalPhrase: '...revisit OPD after 5 days with temperature chart...',
    extractedValue: 'Unrecalled revisit',
    receiverPhrase: '[Follow-up trigger not stated]',
    comparisonResult: 'Planned review window and escalation trigger missing from recall.',
    supportingEvidence: 'No follow-up window or review condition identified in receiver text.',
    multilingualPatterns: {
      en: 'review after 5 days',
      hi: '5 दिन बाद दोबारा दिखाएं',
      mr: '५ दिवसांनंतर पुन्हा तपासणी',
    },
  },
  {
    id: 'vitals',
    entityType: 'Vitals',
    status: 'PRESERVED',
    originalPhrase: '...report if temp rises above 101°F...',
    extractedValue: 'Temp > 101°F threshold',
    receiverPhrase: '...watch thermometer if temperature crosses 101°F...',
    comparisonResult: 'Numeric vitals threshold preserved cleanly.',
    supportingEvidence: 'Extracted temperature threshold value 101°F in both transcripts.',
    multilingualPatterns: {
      en: 'BP 130/85 / Temp 101°F',
      hi: 'तापमान 101°F से ऊपर / बीपी जाँच',
      mr: 'ताप १०१°F पेक्षा जास्त / रक्तदाब',
    },
  },
];

export const SUNOSAHI_MEANING_CHAIN_NODES: readonly SunoSahiChainNode[] = [
  {
    id: 'chain-doctor',
    step: 'HOP 01',
    role: 'Doctor',
    handoffLabel: 'Source Consultation Note (Illustrative)',
    instructionReceived:
      'Prescribe Amoxicillin 500mg BD after meals for 5 days; finish course even if fever settles; review at 101°F+.',
    preservedItems: ['Amoxicillin 500mg', 'Twice daily after meals', '5-day duration', 'Escalation at 101°F'],
    changedOrMissing: ['None — origin baseline'],
    traceAnchor: 'Source audio span 00:08–00:34 (Unverified acoustic speaker label until confirmed)',
    tone: 'preserved',
  },
  {
    id: 'chain-nurse',
    step: 'HOP 02',
    role: 'Charge Nurse',
    handoffLabel: 'Ward Shift Handoff',
    instructionReceived:
      'Continue Amoxicillin twice daily after meals for 5 days and keep tracking temperature.',
    preservedItems: ['Amoxicillin', 'Twice daily', 'After meals', '5-day duration'],
    changedOrMissing: ['MISSING: Explicit 500mg strength', 'AMBIGUOUS: 101°F escalation trigger'],
    traceAnchor: 'Linked back to Hop 01 segment; omits numeric dosage strength',
    tone: 'omitted',
  },
  {
    id: 'chain-attendant',
    step: 'HOP 03',
    role: 'Duty Attendant',
    handoffLabel: 'Bedside Verbal Relay',
    instructionReceived:
      'Give Amoxicillin morning and night for 5 days; check temperature in the evening.',
    preservedItems: ['Amoxicillin', 'Twice daily', '5-day duration'],
    changedOrMissing: ['MISSING: After-meals timing', 'MISSING: Course-completion precaution'],
    traceAnchor: 'Detected missing meal-timing rule before reaching family/patient',
    tone: 'shifted',
  },
  {
    id: 'chain-patient',
    step: 'HOP 04',
    role: 'Patient / Caregiver',
    handoffLabel: 'Final Understood Takeaway',
    instructionReceived:
      'Take morning and evening tablets until temperature feels normal.',
    preservedItems: ['Twice daily rhythm'],
    changedOrMissing: [
      'AMBIGUOUS: Specific drug & dosage unclear',
      'MISMATCH: "until feels normal" vs complete 5-day course',
    ],
    traceAnchor: 'Flagged by Meaning Checksum for human verification against Hop 01 audio',
    tone: 'ambiguous',
  },
];

export const SUNOSAHI_MEMORY_RECORDS: readonly SunoSahiMemoryRecord[] = [
  {
    id: 'mem-med',
    categoryLabel: 'HEALTHCARE // MEDICATION',
    sourceConversation: 'Consultation Note (Illustrative Audio #01)',
    contextLabel: 'OPD Follow-Up · Consent Obtained',
    consentStatus: 'Consent Obtained',
    extractedFact: 'Amoxicillin · 500mg · Twice daily after meals (5 days)',
    evidenceQuote: '"...start Amoxicillin 500mg twice daily strictly after meals for five days..."',
    redactionNote: 'De-duplicated across 2 follow-up mentions',
    relatedIds: ['mem-precaution', 'mem-followup'],
  },
  {
    id: 'mem-precaution',
    categoryLabel: 'HEALTHCARE // PRECAUTION',
    sourceConversation: 'Consultation Note (Illustrative Audio #01)',
    contextLabel: 'Safety Guidance · Secret-Filtered',
    consentStatus: 'Consent Obtained',
    extractedFact: 'Do not stop antibiotics early even if fever decreases',
    evidenceQuote: '"...complete the full five-day schedule even if temperature drops..."',
    redactionNote: 'OTP / PIN / password patterns filtered prior to indexing',
    relatedIds: ['mem-med'],
  },
  {
    id: 'mem-followup',
    categoryLabel: 'SCHEDULE // APPOINTMENT',
    sourceConversation: 'Clinic Reception Call (Illustrative Audio #02)',
    contextLabel: 'Cross-Conversation Link · Consent Obtained',
    consentStatus: 'Consent Obtained',
    extractedFact: 'Review scheduled after 5 days or if temperature exceeds 101°F',
    evidenceQuote: '"...bring the temperature chart after five days at 10:30 AM..."',
    redactionNote: 'Linked with Audio #01 medication timeline',
    relatedIds: ['mem-med', 'mem-precaution'],
  },
];

export const SUNOSAHI_ASK_RESPONSES: readonly SunoSahiAskLocaleResponse[] = [
  {
    lang: 'en',
    label: 'English',
    questionDisplay: 'What medicine did my doctor mention?',
    answer:
      'Your illustrative consultation recording mentions Amoxicillin (500mg, twice daily after meals for 5 days). A caution was also noted not to discontinue early if fever drops.',
    sourceRef: 'Illustrative Audio #01 · Segment 00:12–00:26 · Consent: Obtained',
    evidenceExcerpt: '"Start Amoxicillin 500mg twice daily strictly after meals for five days..."',
    uncertaintyNote:
      'Retrieved directly from indexed conversation memory; verify any discrepancy with the original recording or your clinician.',
  },
  {
    lang: 'hi',
    label: 'हिन्दी (Hindi)',
    questionDisplay: 'डॉक्टर ने कौन सी दवा बताई थी?',
    answer:
      'आपकी रिकॉर्डिंग के अनुसार डॉक्टर ने 5 दिनों तक भोजन के बाद दिन में दो बार Amoxicillin (500mg) लेने का निर्देश दिया और बुखार कम होने पर कोर्स बीच में न रोकने की सलाह दी।',
    sourceRef: 'उदाहरण ऑडियो #01 · अंश 00:12–00:26 · सहमति प्राप्त',
    evidenceExcerpt: '"Start Amoxicillin 500mg twice daily strictly after meals for five days..."',
    uncertaintyNote:
      'यह उत्तर सहेजे गए मेमोरी तथ्य पर आधारित है; सटीक पुष्टि के लिए मूल ऑडियो या चिकित्सक से जांच करें।',
  },
  {
    lang: 'mr',
    label: 'मराठी (Marathi)',
    questionDisplay: 'डॉक्टरांनी कोणते औषध सांगितले होते?',
    answer:
      'नोंदवलेल्या संभाषणानुसार डॉक्टरांनी ५ दिवस जेवणानंतर दिवसातून दोनदा Amoxicillin (500mg) घेण्यास सांगितले आणि ताप कमी झाल्यास औषध मधूनच बंद न करण्याची सूचना दिली.',
    sourceRef: 'उदाहरण ऑडिओ #01 · भाग 00:12–00:26 · संमती नोंदवली',
    evidenceExcerpt: '"Start Amoxicillin 500mg twice daily strictly after meals for five days..."',
    uncertaintyNote:
      'हे उत्तर संकलित स्मृती नोंदीवर आधारित आहे; खात्रीसाठी मूळ ध्वनीमुद्रण किंवा डॉक्टरांचा सल्ला तपासा.',
  },
];

export const SUNOSAHI_GRAPH_NODES: readonly SunoSahiGraphNode[] = [
  {
    id: 'n-person',
    kind: 'person',
    label: 'Speaker A (Clinician Role)',
    sublabel: 'People · Unverified Speaker Label',
    x: 110,
    y: 96,
    detail: 'Attested only when metadata or user confirmation assigns identity; never guessed acoustically.',
    sourceRef: 'Acoustic Speaker Diarization Notice',
  },
  {
    id: 'n-org',
    kind: 'organization',
    label: 'City Care OPD',
    sublabel: 'Organization · Context Entity',
    x: 110,
    y: 236,
    detail: 'Organization entity extracted from clinic call context and appointment instructions.',
    sourceRef: 'Illustrative Audio #02',
  },
  {
    id: 'n-conv',
    kind: 'conversation',
    label: 'OPD Audio Note #01',
    sublabel: 'Conversation · Consent Obtained',
    x: 335,
    y: 162,
    detail: 'Consented source conversation storing verbatim transcript, timestamps & redaction log.',
    sourceRef: 'File-backed JSON Recording Entry',
  },
  {
    id: 'n-inst',
    kind: 'instruction',
    label: 'Amoxicillin 500mg BD',
    sublabel: 'Instruction · Post-Meal 5 Days',
    x: 565,
    y: 88,
    detail: 'Structured clinical fact linked back to character offsets inside OPD Audio Note #01.',
    sourceRef: 'Deterministic Meaning Extractor',
  },
  {
    id: 'n-action',
    kind: 'action',
    label: 'Clarify Dose Discrepancy',
    sublabel: 'Action · Human Review Queue',
    x: 565,
    y: 236,
    detail: 'Created when Meaning Checksum flags 500mg vs 250mg mismatch across handover notes.',
    sourceRef: 'Meaning Checksum & Action Center',
  },
  {
    id: 'n-outcome',
    kind: 'outcome',
    label: 'Aligned Shared Note',
    sublabel: 'Outcome · Family Connect Ready',
    x: 775,
    y: 162,
    detail: 'User-confirmed summary ready for selective, expiring Family Connect sharing.',
    sourceRef: 'Consent-Gated Family Connect',
  },
];

export const SUNOSAHI_GRAPH_EDGES: readonly SunoSahiGraphEdge[] = [
  { from: 'n-person', to: 'n-conv', relation: 'SPOKE_IN' },
  { from: 'n-org', to: 'n-conv', relation: 'CONTEXT_OF' },
  { from: 'n-conv', to: 'n-inst', relation: 'EXTRACTED_FACT' },
  { from: 'n-conv', to: 'n-action', relation: 'FLAGGED_MISMATCH' },
  { from: 'n-inst', to: 'n-outcome', relation: 'INCLUDED_IN_SHARE' },
  { from: 'n-action', to: 'n-outcome', relation: 'REVIEWED_BEFORE' },
];

export const SUNOSAHI_PIPELINE_FLOW = [
  {
    step: '01',
    title: 'AUDIO INPUT',
    detail: 'Browser upload or speakerphone intake up to 25MB across 7 supported audio formats.',
  },
  {
    step: '02',
    title: 'VALIDATION & STORAGE',
    detail: 'Multer + music-metadata header validation, duration extraction & local file-backed JSON storage.',
  },
  {
    step: '03',
    title: 'GNANI PRISMA TRANSCRIPTION',
    detail: 'Server-side ASR call with backend-only API keys & honest failure surfacing when unconfigured.',
  },
  {
    step: '04',
    title: 'INFORMATION EXTRACTION',
    detail: 'Deterministic rule-based span extractor isolating clinical entities, dates, actions & secrets.',
  },
  {
    step: '05',
    title: 'MEANING VERIFICATION',
    detail: 'Meaning Checksum & Chain inspect PRESERVED, MISMATCH, MISSING & AMBIGUOUS across EN/HI/MR.',
  },
  {
    step: '06',
    title: 'CONVERSATION MEMORY',
    detail: 'Consent-aware, de-duplicated, secret-redacted fact memory retaining source evidence offsets.',
  },
  {
    step: '07',
    title: 'RETRIEVAL & CONTROLLED SHARING',
    detail: 'Ask SunoSahi evidence lookup, accessible Devanagari viewer & expiring Family Connect links.',
  },
] as const;

export const SUNOSAHI_TECH_STACK = [
  {
    id: 'frontend',
    layer: 'FRONTEND STUDIO',
    items: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Lucide React'],
  },
  {
    id: 'backend',
    layer: 'BACKEND API',
    items: ['Node.js', 'Express', 'TypeScript', 'Multer', 'music-metadata'],
  },
  {
    id: 'speech',
    layer: 'SPEECH & SEMANTICS',
    items: [
      'Gnani Prisma Speech-to-Text API',
      'Deterministic Rule-Based Meaning Engine',
      'EN / HI / MR Pattern Extraction',
    ],
  },
  {
    id: 'persistence',
    layer: 'PERSISTENCE & GUARDRAILS',
    items: [
      'File-backed JSON Storage (current implementation)',
      'Consent-Aware Memory Index',
      'Secret Redaction (OTP / PIN / CVV)',
    ],
  },
] as const;
