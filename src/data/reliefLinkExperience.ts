export type ReliefCategory = 'Medical' | 'Rescue' | 'Food / Water' | 'Other';
export type ReliefPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type ReliefLifecycleStatus = 'PENDING' | 'ASSIGNED' | 'IN PROGRESS' | 'COMPLETED';

export interface ReliefHeroStage {
  id: 'location' | 'sos' | 'category' | 'link' | 'resolved';
  step: string;
  label: string;
  caption: string;
}

export interface SeededNgoUnit {
  id: string;
  name: string;
  specialty: ReliefCategory;
  capabilities: readonly ReliefCategory[];
  capacityOpen: number;
  capacityMax: number;
  active: boolean;
  x: number;
  y: number;
  lat: number;
  lng: number;
  sectorLabel: string;
}

export interface ReliefRequestItem {
  id: string;
  category: ReliefCategory;
  description: string;
  requesterName?: string;
  priority: ReliefPriority;
  status: ReliefLifecycleStatus;
  assignedNgoId: string | null;
  x: number;
  y: number;
  locationLabel: string;
  locationSource: 'Browser Geolocation (Demo)' | 'Fallback Illustrative Point';
  queuedOffline?: boolean;
}

export type SimulationScenarioId = 'medical' | 'fire' | 'flood' | 'food' | 'earthquake';

export interface SimulationScenarioSpec {
  id: SimulationScenarioId;
  label: string;
  subtitle: string;
  severityMix: readonly ReliefPriority[];
  expandingFireZones: boolean;
  hotspots: readonly {
    id: string;
    x: number;
    y: number;
    label: string;
    category: ReliefCategory;
    radiusBase: number;
  }[];
  simulatedAlertText: string;
}

export const RELIEFLINK_REPO_URL = 'https://github.com/Rushikesh743-maker/relieflink';
export const RELIEFLINK_LIVE_URL = 'https://relieflink-sigma.vercel.app/';

export const RELIEFLINK_HERO_STAGES: readonly ReliefHeroStage[] = [
  {
    id: 'location',
    step: '01',
    label: 'LOCATION',
    caption: 'Illustrative coordinate or geolocation context initializes on response map.',
  },
  {
    id: 'sos',
    step: '02',
    label: 'SOS MARKER',
    caption: 'Citizen taps SOS; request marker surfaces with timestamp & description.',
  },
  {
    id: 'category',
    step: '03',
    label: 'CATEGORIZED',
    caption: 'Structured aid category (Medical, Rescue, Food/Water, Other) & urgency attached.',
  },
  {
    id: 'link',
    step: '04',
    label: 'MATCH LINE',
    caption: 'Coordination path links request toward an appropriate nearby NGO unit.',
  },
  {
    id: 'resolved',
    step: '05',
    label: 'RESOLVED',
    caption: 'Request progresses across PENDING → ASSIGNED → IN PROGRESS → COMPLETED.',
  },
];

export const SEEDED_NGO_UNITS: readonly SeededNgoUnit[] = [
  {
    id: 'ngo-med-alpha',
    name: 'Mercy Med Mobile (Seeded Demo)',
    specialty: 'Medical',
    capabilities: ['Medical', 'Rescue'],
    capacityOpen: 4,
    capacityMax: 6,
    active: true,
    x: 205,
    y: 120,
    lat: 19.076,
    lng: 72.8777,
    sectorLabel: 'Central Ward Sector',
  },
  {
    id: 'ngo-rescue-beta',
    name: 'Civic Rescue Crew (Seeded Demo)',
    specialty: 'Rescue',
    capabilities: ['Rescue', 'Other'],
    capacityOpen: 3,
    capacityMax: 5,
    active: true,
    x: 610,
    y: 112,
    lat: 19.1136,
    lng: 72.8697,
    sectorLabel: 'North Bridge Zone',
  },
  {
    id: 'ngo-food-gamma',
    name: 'GrainAid Supply Unit (Seeded Demo)',
    specialty: 'Food / Water',
    capabilities: ['Food / Water', 'Other'],
    capacityOpen: 0,
    capacityMax: 5,
    active: true,
    x: 590,
    y: 280,
    lat: 19.04,
    lng: 72.91,
    sectorLabel: 'East Harbour Block',
  },
  {
    id: 'ngo-dormant-delta',
    name: 'Standby Unit D (Seeded Inactive)',
    specialty: 'Medical',
    capabilities: ['Medical', 'Food / Water'],
    capacityOpen: 5,
    capacityMax: 5,
    active: false,
    x: 190,
    y: 292,
    lat: 19.22,
    lng: 72.85,
    sectorLabel: 'Outer North Depot (Inactive)',
  },
];

export const INITIAL_DEMO_REQUESTS: readonly ReliefRequestItem[] = [
  {
    id: 'REQ-DEMO-101',
    category: 'Medical',
    description: 'Diabetic insulin cold-pack needed near transit shelter (illustrative).',
    requesterName: 'Citizen Demo #1',
    priority: 'CRITICAL',
    status: 'ASSIGNED',
    assignedNgoId: 'ngo-med-alpha',
    x: 342,
    y: 175,
    locationLabel: 'Sector 04 Shelter (Seeded Map Point)',
    locationSource: 'Fallback Illustrative Point',
  },
  {
    id: 'REQ-DEMO-102',
    category: 'Rescue',
    description: 'Four residents stranded by waterlogged lane access (illustrative).',
    requesterName: 'Citizen Demo #2',
    priority: 'HIGH',
    status: 'IN PROGRESS',
    assignedNgoId: 'ngo-rescue-beta',
    x: 492,
    y: 196,
    locationLabel: 'Lowland Lane B (Seeded Map Point)',
    locationSource: 'Fallback Illustrative Point',
  },
  {
    id: 'REQ-DEMO-103',
    category: 'Food / Water',
    description: 'Clean potable drinking water cartons requested for 18 people (illustrative).',
    requesterName: 'Citizen Demo #3',
    priority: 'MEDIUM',
    status: 'PENDING',
    assignedNgoId: null,
    x: 416,
    y: 278,
    locationLabel: 'Community Hall C (Seeded Map Point)',
    locationSource: 'Fallback Illustrative Point',
  },
];

export const SIMULATION_SCENARIOS: readonly SimulationScenarioSpec[] = [
  {
    id: 'fire',
    label: 'Fire (Expanding Hazard)',
    subtitle: 'Simulates expanding thermal perimeter rings & urgent rescue/medical surges.',
    severityMix: ['CRITICAL', 'HIGH', 'HIGH'],
    expandingFireZones: true,
    hotspots: [
      { id: 'f1', x: 350, y: 175, label: 'Industrial Shed Sim', category: 'Rescue', radiusBase: 36 },
      { id: 'f2', x: 488, y: 215, label: 'Smoke Perimeter Sim', category: 'Medical', radiusBase: 28 },
      { id: 'f3', x: 256, y: 252, label: 'Evacuation Assembly', category: 'Food / Water', radiusBase: 22 },
    ],
    simulatedAlertText: 'SIMULATED ALERT: Fire zone radius widening in Industrial Shed Sim; dispatching nearest active rescue demo unit.',
  },
  {
    id: 'flood',
    label: 'Urban Flood',
    subtitle: 'Simulates waterlogged corridors splitting shelter access & rescue boat routing.',
    severityMix: ['CRITICAL', 'CRITICAL', 'MEDIUM'],
    expandingFireZones: false,
    hotspots: [
      { id: 'fl1', x: 465, y: 155, label: 'Lowland Basin Sim', category: 'Rescue', radiusBase: 34 },
      { id: 'fl2', x: 320, y: 255, label: 'Subway Underpass Sim', category: 'Medical', radiusBase: 30 },
      { id: 'fl3', x: 560, y: 245, label: 'Dry Relief Point Sim', category: 'Food / Water', radiusBase: 24 },
    ],
    simulatedAlertText: 'SIMULATED ALERT: High request clustering in Lowland Basin Sim; prioritization bumped due to nearby density.',
  },
  {
    id: 'medical',
    label: 'Medical Spike',
    subtitle: 'Concentrated triage requests stressing mobile trauma unit capacity.',
    severityMix: ['CRITICAL', 'HIGH', 'MEDIUM'],
    expandingFireZones: false,
    hotspots: [
      { id: 'm1', x: 375, y: 195, label: 'Transit Square Sim', category: 'Medical', radiusBase: 32 },
      { id: 'm2', x: 265, y: 165, label: 'Clinic Annex Sim', category: 'Medical', radiusBase: 25 },
      { id: 'm3', x: 515, y: 245, label: 'Staging Tent Sim', category: 'Other', radiusBase: 20 },
    ],
    simulatedAlertText: 'SIMULATED ALERT: Mobile medical load at 78%; queue overflow rerouted across simulated network.',
  },
  {
    id: 'food',
    label: 'Food & Water Shortage',
    subtitle: 'Simulates high-volume ration and hydration demand across eastern wards.',
    severityMix: ['HIGH', 'MEDIUM', 'MEDIUM'],
    expandingFireZones: false,
    hotspots: [
      { id: 'fd1', x: 540, y: 255, label: 'Depot East Sim', category: 'Food / Water', radiusBase: 34 },
      { id: 'fd2', x: 410, y: 270, label: 'School Shelter Sim', category: 'Food / Water', radiusBase: 28 },
      { id: 'fd3', x: 240, y: 215, label: 'Water Tanker Sim', category: 'Food / Water', radiusBase: 24 },
    ],
    simulatedAlertText: 'SIMULATED ALERT: GrainAid capacity saturated; hydration backlog tracked in simulated metrics.',
  },
  {
    id: 'earthquake',
    label: 'Earthquake Response',
    subtitle: 'Multi-zone structural rescue & medical triage across dispersed coordinates.',
    severityMix: ['CRITICAL', 'CRITICAL', 'HIGH'],
    expandingFireZones: false,
    hotspots: [
      { id: 'eq1', x: 300, y: 150, label: 'Old Quarter Sim', category: 'Rescue', radiusBase: 34 },
      { id: 'eq2', x: 515, y: 170, label: 'Bridge Approach Sim', category: 'Medical', radiusBase: 32 },
      { id: 'eq3', x: 410, y: 275, label: 'Open Ground Camp Sim', category: 'Food / Water', radiusBase: 26 },
    ],
    simulatedAlertText: 'SIMULATED ALERT: Concurrent Critical clusters generated in Old Quarter & Bridge Approach.',
  },
];

/**
 * Standalone weighted priority scoring utility matching calculatePriority() concepts.
 */
export function calculatePriorityBreakdown(
  category: ReliefCategory,
  ageMinutes: number,
  nearbyDensityCount: number,
): {
  categoryWeight: number;
  ageScore: number;
  densityScore: number;
  totalScore: number;
  bucket: ReliefPriority;
} {
  const categoryWeight =
    category === 'Medical'
      ? 45
      : category === 'Rescue'
      ? 40
      : category === 'Food / Water'
      ? 26
      : 16;
  const ageScore = Math.min(30, Math.round(ageMinutes * 0.5));
  const densityScore = Math.min(25, nearbyDensityCount * 5);
  const totalScore = Math.min(100, categoryWeight + ageScore + densityScore);
  const bucket: ReliefPriority =
    totalScore >= 80
      ? 'CRITICAL'
      : totalScore >= 60
      ? 'HIGH'
      : totalScore >= 38
      ? 'MEDIUM'
      : 'LOW';

  return { categoryWeight, ageScore, densityScore, totalScore, bucket };
}

export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 10) / 10;
}

export interface NgoMatchCandidateEvaluation {
  unit: SeededNgoUnit;
  distanceKm: number;
  capabilityMatch: boolean;
  eligible: boolean;
  reason: string;
  isPreferred: boolean;
}

/**
 * Standalone capability + capacity + distance matcher mirroring matchNGO() & haversineKm().
 */
export function evaluateNgoMatches(
  reqLat: number,
  reqLng: number,
  neededCategory: ReliefCategory,
  maxDistanceKm = 12,
): NgoMatchCandidateEvaluation[] {
  const raw = SEEDED_NGO_UNITS.map((unit) => {
    const distanceKm = haversineKm(reqLat, reqLng, unit.lat, unit.lng);
    const capabilityMatch = unit.capabilities.includes(neededCategory);

    let reason = `Qualified (${distanceKm} km · ${unit.capacityOpen} open slots)`;
    let eligible = true;

    if (!unit.active) {
      eligible = false;
      reason = 'Rejected: Inactive unit status';
    } else if (!capabilityMatch) {
      eligible = false;
      reason = `Rejected: Lacks ${neededCategory} capability`;
    } else if (unit.capacityOpen <= 0) {
      eligible = false;
      reason = 'Rejected: Zero available capacity';
    } else if (distanceKm > maxDistanceKm) {
      eligible = false;
      reason = `Rejected: ${distanceKm} km exceeds ${maxDistanceKm} km max range`;
    }

    return { unit, distanceKm, capabilityMatch, eligible, reason, isPreferred: false };
  });

  const best = raw
    .filter((r) => r.eligible)
    .sort((a, b) => a.distanceKm - b.distanceKm)[0];

  return raw.map((item) => ({
    ...item,
    isPreferred: Boolean(best && item.unit.id === best.unit.id),
  }));
}

export const RELIEFLINK_ARCHITECTURE_TIERS = [
  {
    id: 'frontend',
    layer: '01 // FRONTEND INTERFACE',
    note: 'Interactive user SOS, NGO operations & simulation UI.',
    items: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'shadcn/ui',
      'Framer Motion',
      'React Router',
      'React Query',
    ],
  },
  {
    id: 'maps',
    layer: '02 // GEOSPATIAL MAPPING & HEATMAPS',
    note: 'Client-side spatial rendering across requests, NGOs & incident overlays.',
    items: ['Leaflet', 'React Leaflet', 'Leaflet Heat'],
  },
  {
    id: 'data',
    layer: '03 // STATE, INTEGRATIONS & MODELS',
    note: 'Browser storage + Firestore writes + separate Gemini calls; Mongoose models are definitions without a running MongoDB server.',
    items: [
      'Firebase SDK',
      'Cloud Firestore',
      'Browser localStorage (Offline Queue)',
      'Google Gemini API (Client)',
      'Models: NGO · Request · Assignment · Coordinates',
    ],
  },
  {
    id: 'logic',
    layer: '04 // STANDALONE COORDINATION LOGIC',
    note: 'Deterministic TypeScript utilities ready in src/server/ (not currently wired into live auto-dispatch).',
    items: [
      'calculatePriority() Weighted Scoring',
      'haversineKm() Geographic Distance',
      'matchNGO() Capacity & Capability Filter',
    ],
  },
] as const;
