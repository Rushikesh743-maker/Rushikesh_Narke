export type StadiumZoneKind = 'gate' | 'corridor' | 'section' | 'food' | 'washroom';

export type CrowdStatus = 'low' | 'medium' | 'high' | 'critical';

export interface StadiumZone {
  id: string;
  name: string;
  kind: StadiumZoneKind;
  x: number;
  y: number;
  w: number;
  h: number;
  baselinePct: number;
  recentHistory: readonly [number, number, number, number];
  note: string;
}

export interface StadiumGraphEdge {
  from: string;
  to: string;
  baseWeight: number;
}

export interface StadiumFoodStall {
  id: string;
  name: string;
  zoneId: string;
  zoneLabel: string;
  waitMinutes: number;
  crowdStatus: CrowdStatus;
  items: readonly string[];
}

export interface StadiumAlertItem {
  id: string;
  severity: 'INFO' | 'WARNING' | 'DANGER';
  source: 'Simulated Engine' | 'Cloud Firestore Stream';
  timestamp: string;
  zone: string;
  message: string;
}

export const SMARTSTADIUM_REPO_URL = 'https://github.com/Rushikesh743-maker/SmartStadium-AI';
export const SMARTSTADIUM_LIVE_URL = 'https://smart-stadium-ai-psi.vercel.app/';

export function getCrowdStatus(pct: number): CrowdStatus {
  if (pct >= 85) return 'critical';
  if (pct >= 70) return 'high';
  if (pct >= 45) return 'medium';
  return 'low';
}

export function getCrowdColor(status: CrowdStatus): string {
  switch (status) {
    case 'critical':
      return '#DF6969';
    case 'high':
      return '#E58B4F';
    case 'medium':
      return '#E5B467';
    case 'low':
    default:
      return '#78B88A';
  }
}

/**
 * Simple linear trend over recent simulated history points (non-ML).
 */
export function predictLinearZonePct(history: readonly [number, number, number, number]): number {
  const slope = (history[3] - history[0]) / 3;
  const projected = Math.round(history[3] + slope * 1.4);
  return Math.max(12, Math.min(96, projected));
}

export const STADIUM_ZONES: readonly StadiumZone[] = [
  // 4 Gates
  {
    id: 'gate-1',
    name: 'Gate 1 (North)',
    kind: 'gate',
    x: 345,
    y: 26,
    w: 110,
    h: 44,
    baselinePct: 30,
    recentHistory: [24, 26, 28, 30],
    note: 'Smooth north plaza entry throughput.',
  },
  {
    id: 'gate-2',
    name: 'Gate 2 (East)',
    kind: 'gate',
    x: 696,
    y: 194,
    w: 88,
    h: 92,
    baselinePct: 55,
    recentHistory: [44, 48, 52, 55],
    note: 'Moderate pre-match build-up near east transit.',
  },
  {
    id: 'gate-3',
    name: 'Gate 3 (South)',
    kind: 'gate',
    x: 345,
    y: 410,
    w: 110,
    h: 44,
    baselinePct: 86,
    recentHistory: [68, 74, 80, 86],
    note: 'Critical inbound surge; least-crowded routes detour via Gate 4 or Gate 1.',
  },
  {
    id: 'gate-4',
    name: 'Gate 4 (West)',
    kind: 'gate',
    x: 16,
    y: 194,
    w: 88,
    h: 92,
    baselinePct: 25,
    recentHistory: [28, 27, 26, 25],
    note: 'Least congested entry/egress gate in current snapshot.',
  },
  // 4 Corridors
  {
    id: 'corridor-north',
    name: 'North Corridor',
    kind: 'corridor',
    x: 230,
    y: 84,
    w: 340,
    h: 42,
    baselinePct: 35,
    recentHistory: [29, 31, 33, 35],
    note: 'Clear main concourse linking North Gate with Sections A & B.',
  },
  {
    id: 'corridor-east',
    name: 'East Corridor',
    kind: 'corridor',
    x: 610,
    y: 138,
    w: 76,
    h: 204,
    baselinePct: 48,
    recentHistory: [38, 41, 45, 48],
    note: 'Moderate bidirectional concourse feeding Food Court East.',
  },
  {
    id: 'corridor-south',
    name: 'South Corridor',
    kind: 'corridor',
    x: 230,
    y: 354,
    w: 340,
    h: 42,
    baselinePct: 68,
    recentHistory: [54, 58, 63, 68],
    note: 'Elevated visitor density heading toward South Gate.',
  },
  {
    id: 'corridor-west',
    name: 'West Corridor',
    kind: 'corridor',
    x: 114,
    y: 138,
    w: 76,
    h: 204,
    baselinePct: 30,
    recentHistory: [32, 31, 30, 30],
    note: 'Open concourse channel serving Washrooms West & Sections A/C.',
  },
  // 4 Seating Sections
  {
    id: 'section-a',
    name: 'Section A (NW)',
    kind: 'section',
    x: 200,
    y: 138,
    w: 142,
    h: 78,
    baselinePct: 50,
    recentHistory: [40, 44, 47, 50],
    note: 'Northwest bowl tiers running balanced simulated capacity.',
  },
  {
    id: 'section-b',
    name: 'Section B (NE)',
    kind: 'section',
    x: 458,
    y: 138,
    w: 142,
    h: 78,
    baselinePct: 65,
    recentHistory: [52, 57, 61, 65],
    note: 'Steady filling approaching upper-medium threshold.',
  },
  {
    id: 'section-c',
    name: 'Section C (SW)',
    kind: 'section',
    x: 200,
    y: 264,
    w: 142,
    h: 78,
    baselinePct: 40,
    recentHistory: [36, 37, 39, 40],
    note: 'Comfortable seating density with fast West Corridor access.',
  },
  {
    id: 'section-d',
    name: 'Section D (SE)',
    kind: 'section',
    x: 458,
    y: 264,
    w: 142,
    h: 78,
    baselinePct: 76,
    recentHistory: [60, 66, 71, 76],
    note: 'High warning zone near crowded South-East gate flow.',
  },
  // 3 Food Courts + 1 Washroom
  {
    id: 'food-north',
    name: 'Food Court North',
    kind: 'food',
    x: 348,
    y: 136,
    w: 104,
    h: 36,
    baselinePct: 46,
    recentHistory: [38, 40, 43, 46],
    note: 'Houses Burger Barn (~8 min simulated queue).',
  },
  {
    id: 'food-east',
    name: 'Food Court East',
    kind: 'food',
    x: 464,
    y: 222,
    w: 130,
    h: 36,
    baselinePct: 74,
    recentHistory: [62, 66, 70, 74],
    note: 'Houses Pizza Palace (~15 min simulated queue · high congestion).',
  },
  {
    id: 'food-south',
    name: 'Food Court South',
    kind: 'food',
    x: 348,
    y: 308,
    w: 104,
    h: 36,
    baselinePct: 38,
    recentHistory: [41, 40, 39, 38],
    note: 'Houses Taco Stand (~5 min wait · lowest food queue).',
  },
  {
    id: 'washrooms-west',
    name: 'Washrooms West',
    kind: 'washroom',
    x: 206,
    y: 222,
    w: 130,
    h: 36,
    baselinePct: 34,
    recentHistory: [30, 32, 33, 34],
    note: 'Low-density west concourse amenity block.',
  },
];

export const STADIUM_EDGES: readonly StadiumGraphEdge[] = [
  { from: 'gate-1', to: 'corridor-north', baseWeight: 10 },
  { from: 'gate-2', to: 'corridor-east', baseWeight: 10 },
  { from: 'gate-3', to: 'corridor-south', baseWeight: 10 },
  { from: 'gate-4', to: 'corridor-west', baseWeight: 10 },

  { from: 'corridor-north', to: 'section-a', baseWeight: 12 },
  { from: 'corridor-north', to: 'section-b', baseWeight: 12 },
  { from: 'corridor-north', to: 'food-north', baseWeight: 9 },
  { from: 'corridor-north', to: 'corridor-west', baseWeight: 18 },
  { from: 'corridor-north', to: 'corridor-east', baseWeight: 18 },

  { from: 'corridor-east', to: 'section-b', baseWeight: 12 },
  { from: 'corridor-east', to: 'section-d', baseWeight: 12 },
  { from: 'corridor-east', to: 'food-east', baseWeight: 8 },
  { from: 'corridor-east', to: 'corridor-south', baseWeight: 18 },

  { from: 'corridor-south', to: 'section-c', baseWeight: 12 },
  { from: 'corridor-south', to: 'section-d', baseWeight: 12 },
  { from: 'corridor-south', to: 'food-south', baseWeight: 9 },
  { from: 'corridor-south', to: 'corridor-west', baseWeight: 18 },

  { from: 'corridor-west', to: 'section-a', baseWeight: 12 },
  { from: 'corridor-west', to: 'section-c', baseWeight: 12 },
  { from: 'corridor-west', to: 'washrooms-west', baseWeight: 8 },

  { from: 'section-a', to: 'food-north', baseWeight: 10 },
  { from: 'section-b', to: 'food-north', baseWeight: 10 },
  { from: 'section-b', to: 'food-east', baseWeight: 11 },
  { from: 'section-d', to: 'food-east', baseWeight: 11 },
  { from: 'section-c', to: 'food-south', baseWeight: 10 },
  { from: 'section-d', to: 'food-south', baseWeight: 10 },
  { from: 'section-a', to: 'washrooms-west', baseWeight: 11 },
  { from: 'section-c', to: 'washrooms-west', baseWeight: 11 },
];

export interface StadiumRouteResult {
  pathIds: string[];
  totalCost: number;
  avgCrowdPct: number;
}

/**
 * Weighted Dijkstra pathfinding matching SmartStadium AI:
 * - shortest: edge baseWeight only
 * - least-crowded / emergency: applies nonlinear crowd congestion penalties
 */
export function computeStadiumRoute(
  startId: string,
  endId: string,
  mode: 'shortest' | 'least-crowded' | 'emergency',
  densityOverrides?: Record<string, number>,
): StadiumRouteResult {
  const zoneMap = new Map(STADIUM_ZONES.map((z) => [z.id, z]));
  const adj = new Map<string, Array<{ to: string; baseWeight: number }>>();
  for (const edge of STADIUM_EDGES) {
    if (!adj.has(edge.from)) adj.set(edge.from, []);
    if (!adj.has(edge.to)) adj.set(edge.to, []);
    adj.get(edge.from)!.push({ to: edge.to, baseWeight: edge.baseWeight });
    adj.get(edge.to)!.push({ to: edge.from, baseWeight: edge.baseWeight });
  }

  const dist = new Map<string, number>();
  const prev = new Map<string, string | null>();
  const unvisited = new Set<string>(STADIUM_ZONES.map((z) => z.id));

  for (const id of unvisited) {
    dist.set(id, id === startId ? 0 : Number.POSITIVE_INFINITY);
    prev.set(id, null);
  }

  while (unvisited.size > 0) {
    let curr: string | null = null;
    let bestDist = Number.POSITIVE_INFINITY;
    for (const id of unvisited) {
      const d = dist.get(id)!;
      if (d < bestDist) {
        bestDist = d;
        curr = id;
      }
    }
    if (!curr || curr === endId || !Number.isFinite(bestDist)) break;
    unvisited.delete(curr);

    for (const edge of adj.get(curr) ?? []) {
      if (!unvisited.has(edge.to)) continue;
      const targetZone = zoneMap.get(edge.to)!;
      const pct = densityOverrides?.[edge.to] ?? targetZone.baselinePct;
      const penalty =
        mode === 'shortest'
          ? 0
          : pct >= 85
          ? 140
          : pct >= 70
          ? 52
          : pct >= 45
          ? 16
          : 0;
      const alt = bestDist + edge.baseWeight + penalty;
      if (alt < dist.get(edge.to)!) {
        dist.set(edge.to, alt);
        prev.set(edge.to, curr);
      }
    }
  }

  const pathIds: string[] = [];
  let step: string | null = endId;
  while (step) {
    pathIds.unshift(step);
    step = prev.get(step) ?? null;
  }

  if (pathIds[0] !== startId) {
    return { pathIds: [], totalCost: 0, avgCrowdPct: 0 };
  }

  const avgCrowdPct = Math.round(
    pathIds.reduce((sum, id) => {
      const z = zoneMap.get(id);
      return sum + (densityOverrides?.[id] ?? z?.baselinePct ?? 0);
    }, 0) / pathIds.length,
  );

  return {
    pathIds,
    totalCost: Math.round(dist.get(endId) ?? 0),
    avgCrowdPct,
  };
}

export const STADIUM_FOOD_STALLS: readonly StadiumFoodStall[] = [
  {
    id: 'burger-barn',
    name: 'Burger Barn',
    zoneId: 'food-north',
    zoneLabel: 'Food Court North',
    waitMinutes: 8,
    crowdStatus: 'medium',
    items: ['Arena Classic Burger', 'Crispy Fries', 'Chilled Cola'],
  },
  {
    id: 'pizza-palace',
    name: 'Pizza Palace',
    zoneId: 'food-east',
    zoneLabel: 'Food Court East',
    waitMinutes: 15,
    crowdStatus: 'high',
    items: ['Margherita Slice Box', 'Garlic Knots', 'Sparkling Lemonade'],
  },
  {
    id: 'taco-stand',
    name: 'Taco Stand',
    zoneId: 'food-south',
    zoneLabel: 'Food Court South',
    waitMinutes: 5,
    crowdStatus: 'low',
    items: ['Spiced Bean Tacos', 'Nacho Cup', 'Fresh Lime Cooler'],
  },
];

export const STADIUM_ALERTS: readonly StadiumAlertItem[] = [
  {
    id: 'al-danger',
    severity: 'DANGER',
    source: 'Cloud Firestore Stream',
    timestamp: 'T-02m · Simulated Feed',
    zone: 'Gate 3 (South)',
    message: 'Simulated gate density reached 86% (Critical). Dispatch Least-Crowded Gate 4 guidance.',
  },
  {
    id: 'al-warn-se',
    severity: 'WARNING',
    source: 'Simulated Engine',
    timestamp: 'T-05m · Threshold Rule',
    zone: 'Section D (SE)',
    message: 'High density warning (76%) along Southeast bowl and Food Court East approaches.',
  },
  {
    id: 'al-warn-food',
    severity: 'WARNING',
    source: 'Cloud Firestore Stream',
    timestamp: 'T-07m · Queue Rule',
    zone: 'Food Court East',
    message: 'Pizza Palace simulated queue delay increased to ~15 min. Suggest Taco Stand (~5 min).',
  },
  {
    id: 'al-info',
    severity: 'INFO',
    source: 'Cloud Firestore Stream',
    timestamp: 'T-11m · Optimal Advisory',
    zone: 'Gate 4 (West)',
    message: 'West entry & West Corridor operating smoothly at 25–30% simulated load.',
  },
];

export const STADIUM_ARCH_FLOW = [
  'Visitor Interface',
  'Simulation Engine',
  'Crowd Intelligence',
  'Navigation Engine',
  'Alert System',
  'Stadium Experience',
] as const;

export const STADIUM_TECH_STACK = [
  {
    id: 'frontend',
    layer: '01 // FRONTEND INTERFACE',
    items: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Lucide React'],
  },
  {
    id: 'engine',
    layer: '02 // STATE, SIMULATION & ROUTING',
    items: ['React Query', 'Custom Crowd Simulation Engine', 'SVG Stadium Map', 'Dijkstra-Based Pathfinding'],
  },
  {
    id: 'realtime',
    layer: '03 // REALTIME STREAMING',
    items: ['Firebase SDK', 'Cloud Firestore Alerts'],
  },
] as const;
