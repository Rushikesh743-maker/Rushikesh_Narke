export const COSMIC_EXPLORER_REPO_URL =
  'https://github.com/Rushikesh743-maker/Cosmic-Explorer';
export const COSMIC_EXPLORER_LIVE_URL = 'https://cosmic-explorer-flax.vercel.app/';

export interface PlanetTelemetrySpec {
  id:
    | 'mercury'
    | 'venus'
    | 'earth'
    | 'mars'
    | 'jupiter'
    | 'saturn'
    | 'uranus'
    | 'neptune';
  name: string;
  classification: string;
  orbitRadiusPx: number;
  startAngleDeg: number;
  orbitDurationSec: number;
  planetSizePx: number;
  colorHex: string;
  hasRings?: boolean;
  distanceFromSun: string;
  diameter: string;
  moons: string;
  orbitalPeriod: string;
  dayLength: string;
  atmosphere: string;
  interestingFact: string;
}

export interface SpaceEventEntry {
  id: string;
  category: 'Meteor Showers' | 'Eclipses' | 'Conjunctions' | 'Rocket Launches';
  title: string;
  dateLabel: string;
  visibility: string;
  statusTag: 'UPCOMING ASTRONOMICAL WINDOW' | 'CATALOGUED EVENT CATEGORY';
  description: string;
}

export const SOLAR_SYSTEM_PLANETS: readonly PlanetTelemetrySpec[] = [
  {
    id: 'mercury',
    name: 'Mercury',
    classification: 'Terrestrial Inner Planet',
    orbitRadiusPx: 54,
    startAngleDeg: 28,
    orbitDurationSec: 18,
    planetSizePx: 9,
    colorHex: '#A8B5C7',
    distanceFromSun: '~57.9 million km (0.39 AU)',
    diameter: '~4,879 km',
    moons: '0 natural moons',
    orbitalPeriod: '~88 Earth days',
    dayLength: '~58.6 Earth days (sidereal rotation)',
    atmosphere: 'Ultra-thin exosphere (oxygen, sodium, hydrogen trace)',
    interestingFact:
      'Despite being closest to the Sun, Mercury experiences extreme day-to-night temperature swings due to lacking a dense heat-trapping atmosphere.',
  },
  {
    id: 'venus',
    name: 'Venus',
    classification: 'Terrestrial Planet',
    orbitRadiusPx: 76,
    startAngleDeg: 142,
    orbitDurationSec: 25,
    planetSizePx: 13,
    colorHex: '#E8B967',
    distanceFromSun: '~108.2 million km (0.72 AU)',
    diameter: '~12,104 km',
    moons: '0 natural moons',
    orbitalPeriod: '~225 Earth days',
    dayLength: '~243 Earth days (retrograde rotation)',
    atmosphere: 'Dense CO₂ (~96.5%) with sulfuric acid cloud layers',
    interestingFact:
      'Venus rotates backwards relative to most planets, meaning a sidereal day on Venus takes longer than its orbital year around the Sun.',
  },
  {
    id: 'earth',
    name: 'Earth',
    classification: 'Terrestrial Ocean World',
    orbitRadiusPx: 102,
    startAngleDeg: 224,
    orbitDurationSec: 34,
    planetSizePx: 14,
    colorHex: '#66C9E8',
    distanceFromSun: '~149.6 million km (1.00 AU)',
    diameter: '~12,742 km',
    moons: '1 natural moon (Luna)',
    orbitalPeriod: '~365.25 days',
    dayLength: '~23h 56m (sidereal day)',
    atmosphere: 'Nitrogen (~78%), Oxygen (~21%), Argon & trace gases',
    interestingFact:
      'Earth’s liquid water surface, tectonic recycling, and magnetosphere create stable conditions supporting its biosphere.',
  },
  {
    id: 'mars',
    name: 'Mars',
    classification: 'Terrestrial Planet',
    orbitRadiusPx: 128,
    startAngleDeg: 310,
    orbitDurationSec: 44,
    planetSizePx: 11,
    colorHex: '#D9826B',
    distanceFromSun: '~227.9 million km (1.52 AU)',
    diameter: '~6,779 km',
    moons: '2 small moons (Phobos & Deimos)',
    orbitalPeriod: '~687 Earth days',
    dayLength: '~24h 37m',
    atmosphere: 'Thin CO₂ (~95%), Nitrogen & Argon',
    interestingFact:
      'Home to Olympus Mons, the tallest known shield volcano in the solar system, and polar water/dry-ice caps.',
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    classification: 'Gas Giant',
    orbitRadiusPx: 158,
    startAngleDeg: 48,
    orbitDurationSec: 60,
    planetSizePx: 23,
    colorHex: '#D8A878',
    distanceFromSun: '~778.5 million km (5.20 AU)',
    diameter: '~139,820 km',
    moons: '95 IAU-confirmed moons (incl. Galilean moons)',
    orbitalPeriod: '~11.86 Earth years',
    dayLength: '~9h 56m (fastest planetary spin)',
    atmosphere: 'Hydrogen (~90%), Helium (~10%) with ammonia cloud bands',
    interestingFact:
      'Jupiter’s rapid under-10-hour rotation flattens its poles slightly and powers alternating jet streams alongside the Great Red Spot storm.',
  },
  {
    id: 'saturn',
    name: 'Saturn',
    classification: 'Ringed Gas Giant',
    orbitRadiusPx: 192,
    startAngleDeg: 186,
    orbitDurationSec: 76,
    planetSizePx: 20,
    colorHex: '#E8B967',
    hasRings: true,
    distanceFromSun: '~1.43 billion km (9.58 AU)',
    diameter: '~116,460 km (globe excluding rings)',
    moons: '146 IAU-confirmed moons (incl. Titan & Enceladus)',
    orbitalPeriod: '~29.45 Earth years',
    dayLength: '~10h 33m',
    atmosphere: 'Hydrogen & Helium with hydrocarbon haze',
    interestingFact:
      'Saturn’s iconic ring system spans hundreds of thousands of kilometers across mostly water-ice and rocky fragments while averaging remarkably thin vertical depth.',
  },
  {
    id: 'uranus',
    name: 'Uranus',
    classification: 'Ice Giant',
    orbitRadiusPx: 222,
    startAngleDeg: 274,
    orbitDurationSec: 94,
    planetSizePx: 15,
    colorHex: '#7AD4D9',
    distanceFromSun: '~2.87 billion km (19.2 AU)',
    diameter: '~50,724 km',
    moons: '28 known moons (incl. Miranda, Ariel, Titania)',
    orbitalPeriod: '~84 Earth years',
    dayLength: '~17h 14m (extreme ~98° axial tilt)',
    atmosphere: 'Hydrogen, Helium & Methane (~2.3%, giving cyan-blue tint)',
    interestingFact:
      'Tilted ~98 degrees on its side, Uranus effectively rolls along its orbital plane, producing decades-long polar seasons.',
  },
  {
    id: 'neptune',
    name: 'Neptune',
    classification: 'Outer Ice Giant',
    orbitRadiusPx: 248,
    startAngleDeg: 95,
    orbitDurationSec: 112,
    planetSizePx: 15,
    colorHex: '#6A8FE8',
    distanceFromSun: '~4.50 billion km (30.1 AU)',
    diameter: '~49,244 km',
    moons: '16 known moons (incl. retrograde Triton)',
    orbitalPeriod: '~164.8 Earth years',
    dayLength: '~16h 06m',
    atmosphere: 'Hydrogen, Helium & Methane with supersonic winds',
    interestingFact:
      'Neptune was first predicted through mathematical orbital perturbations before optical telescope observation in 1846.',
  },
];

export const INITIAL_COSMIC_FACTS = [
  {
    id: 'cf-1',
    topic: 'SOLAR LIGHT TRAVEL',
    text: 'Sunlight requires roughly 8 minutes and 20 seconds across vacuum to reach Earth, yet nearly 29 minutes to reach Saturn and over 4 hours to reach Neptune.',
    sourceNote: 'Curated Seed Fact · Synchronized via Supabase in Live App',
  },
  {
    id: 'cf-2',
    topic: 'PLANETARY RING DYNAMICS',
    text: 'Although Saturn’s main rings span more than 280,000 kilometers wide, most ring planes measure tens of meters thick—composed predominantly of frozen water particles.',
    sourceNote: 'Curated Seed Fact · Synchronized via Supabase in Live App',
  },
  {
    id: 'cf-3',
    topic: 'RETROGRADE ROTATION',
    text: 'Venus spins clockwise when viewed from above Earth’s north pole, opposite to nearly every other major planet besides sideways-tilted Uranus.',
    sourceNote: 'Curated Seed Fact · Synchronized via Supabase in Live App',
  },
  {
    id: 'cf-4',
    topic: 'SOLAR MASS SCALE',
    text: 'The Sun contains over 99.8% of the entire known mass in the Solar System, anchoring all eight planets along elliptical Keplerian orbits.',
    sourceNote: 'Curated Seed Fact · Synchronized via Supabase in Live App',
  },
] as const;

export const COSMIC_SPACE_EVENTS: readonly SpaceEventEntry[] = [
  {
    id: 'ev-geminids-2026',
    category: 'Meteor Showers',
    title: 'Geminids Meteor Shower Peak',
    dateLabel: 'Dec 13–14, 2026 (Active Dec 7–17)',
    visibility: 'Visible from dark northern and southern skies globally after late evening.',
    statusTag: 'UPCOMING ASTRONOMICAL WINDOW',
    description:
      'Prolific winter shower originating from asteroid 3200 Phaethon debris; catalogued inside the local spaceEvents.ts schedule.',
  },
  {
    id: 'ev-annular-2027',
    category: 'Eclipses',
    title: 'Annular Solar Eclipse',
    dateLabel: 'Feb 6, 2027',
    visibility: 'Annular track crosses southern Chile, Argentina, and coastal West Africa/Atlantic.',
    statusTag: 'UPCOMING ASTRONOMICAL WINDOW',
    description:
      'The Moon near apogee leaves a luminous ring around the solar disk along the central path.',
  },
  {
    id: 'ev-lunar-2027',
    category: 'Eclipses',
    title: 'Penumbral Lunar Eclipse',
    dateLabel: 'Feb 20–21, 2027',
    visibility: 'Observable across the Americas, Europe, Africa, Asia, and Australia.',
    statusTag: 'UPCOMING ASTRONOMICAL WINDOW',
    description:
      'Full Moon passes gently through Earth’s outer penumbral shadow producing subtle surface shading.',
  },
  {
    id: 'ev-total-solar-2027',
    category: 'Eclipses',
    title: 'Total Solar Eclipse (Long Totality)',
    dateLabel: 'Aug 2, 2027',
    visibility: 'Path of totality across southern Spain, North Africa, Egypt, and the Arabian Peninsula.',
    statusTag: 'UPCOMING ASTRONOMICAL WINDOW',
    description:
      'Notable total solar eclipse reaching over six minutes of maximum totality along central Egypt.',
  },
  {
    id: 'ev-conjunction-cat',
    category: 'Conjunctions',
    title: 'Evening & Pre-Dawn Planetary Conjunction Tracking',
    dateLabel: 'Seasonal Alignment Windows (Local Calendar)',
    visibility: 'Low western/eastern horizon windows depending on elongation geometry.',
    statusTag: 'CATALOGUED EVENT CATEGORY',
    description:
      'Tracks close apparent sky pairings (such as Venus–Jupiter or Moon–Saturn) stored statically in src/data/spaceEvents.ts.',
  },
  {
    id: 'ev-launches-cat',
    category: 'Rocket Launches',
    title: 'Curated Launch & Mission Milestones Category',
    dateLabel: 'Maintained Locally in src/data/spaceEvents.ts',
    visibility: 'Mission windows & agency notes edited statically inside repository data.',
    statusTag: 'CATALOGUED EVENT CATEGORY',
    description:
      'Demonstrates structured launch cards inside the Events view without claiming live real-time NASA telemetry API polling.',
  },
];

export const COSMIC_ARCH_TIERS = [
  {
    id: '3d',
    layer: '01 // 3D SOLAR SYSTEM ENGINE',
    items: [
      'Three.js + React Three Fiber scene hierarchy',
      '@react-three/drei OrbitControls, Stars & camera framing',
      'Styled orbital spheres, elliptical paths & Saturn ring geometry',
    ],
  },
  {
    id: 'ui',
    layer: '02 // OBSERVATORY UI & MOTION',
    items: [
      'React 18 + TypeScript + Vite build pipeline',
      'React Router view switching (Explorer / Events / Facts)',
      'Tailwind CSS + Framer Motion animated transitions & planet panels',
    ],
  },
  {
    id: 'data',
    layer: '03 // FACTS FEED & LOCAL EVENTS CALENDAR',
    items: [
      'Supabase database table for random & user-submitted Cosmic Facts',
      'Static local src/data/spaceEvents.ts module (no external live NASA API)',
    ],
  },
] as const;
