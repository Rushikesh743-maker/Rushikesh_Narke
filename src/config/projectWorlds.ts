export type ProjectWorldThemeId =
  | 'cyber-intelligence'
  | 'automotive-studio'
  | 'voice-accessibility'
  | 'network-systems'
  | 'sports-intelligence'
  | 'humanitarian-ops'
  | 'healthcare-tech'
  | 'career-ecosystem'
  | 'medical-ai'
  | 'space-exploration';

export interface ProjectWorldSectionNavItem {
  id: string;
  label: string;
}

export interface ProjectWorldSpec {
  slug: string;
  themeId: ProjectWorldThemeId;
  hasDedicatedExperience: boolean;
  eyebrow: string;
  accentHex: string;
  secondaryHex: string;
  openingStyle:
    | 'security-init'
    | 'automotive-studio'
    | 'conversation-archive'
    | 'command-grid'
    | 'stadium-floodlight'
    | 'humanitarian-beacon'
    | 'clinical-flow'
    | 'career-launch'
    | 'vitality-pulse'
    | 'orbital-observatory'
    | 'editorial-folio';
  sections: readonly ProjectWorldSectionNavItem[];
}

export const PHANTOM_X_NAV_SECTIONS: readonly ProjectWorldSectionNavItem[] = [
  { id: 'px-overview', label: 'OVERVIEW' },
  { id: 'px-problem', label: 'PROBLEM' },
  { id: 'px-architecture', label: 'ARCHITECTURE' },
  { id: 'px-features', label: 'FEATURES' },
  { id: 'px-tech-stack', label: 'TECH STACK' },
  { id: 'px-screenshots', label: 'SCREENSHOTS' },
  { id: 'px-engineering', label: 'ENGINEERING' },
] as const;

export const AUTOVALUE_NAV_SECTIONS: readonly ProjectWorldSectionNavItem[] = [
  { id: 'av-studio', label: 'STUDIO' },
  { id: 'av-problem', label: 'PROBLEM' },
  { id: 'av-engine', label: 'ENGINE' },
  { id: 'av-valuation', label: 'VALUATION' },
  { id: 'av-comparables', label: 'MARKET' },
  { id: 'av-explainability', label: 'EXPLAINABLE AI' },
  { id: 'av-forecast', label: 'FORECAST' },
  { id: 'av-lifecycle', label: 'GARAGE' },
  { id: 'av-stack', label: 'STACK' },
  { id: 'av-screenshots', label: 'INSIDE' },
] as const;

export const SUNOSAHI_NAV_SECTIONS: readonly ProjectWorldSectionNavItem[] = [
  { id: 'ss-opening', label: 'ARCHIVE' },
  { id: 'ss-problem', label: 'DRIFT' },
  { id: 'ss-inbox', label: 'INBOX' },
  { id: 'ss-checksum', label: 'CHECKSUM' },
  { id: 'ss-chain', label: 'CHAIN' },
  { id: 'ss-memory', label: 'MEMORY' },
  { id: 'ss-family', label: 'SHARING' },
  { id: 'ss-accessibility', label: 'ACCESSIBLE' },
  { id: 'ss-graph', label: 'GRAPH' },
  { id: 'ss-stack', label: 'STACK' },
] as const;

export const NEXUS_NAV_SECTIONS: readonly ProjectWorldSectionNavItem[] = [
  { id: 'nx-wall', label: 'CASE WALL' },
  { id: 'nx-problem', label: 'FRAGMENTS' },
  { id: 'nx-pipeline', label: 'PIPELINE' },
  { id: 'nx-network', label: 'NETWORK' },
  { id: 'nx-intel', label: 'ANALYSIS' },
  { id: 'nx-timeline', label: 'TIMELINE' },
  { id: 'nx-provenance', label: 'PROVENANCE' },
  { id: 'nx-copilot', label: 'COPILOT' },
  { id: 'nx-stack', label: 'STACK' },
] as const;

export const SMARTSTADIUM_NAV_SECTIONS: readonly ProjectWorldSectionNavItem[] = [
  { id: 'st-arena', label: 'ARENA' },
  { id: 'st-problem', label: 'CONGESTION' },
  { id: 'st-crowd', label: 'LIVE ZONES' },
  { id: 'st-predict', label: 'PREDICT' },
  { id: 'st-navigation', label: 'ROUTING' },
  { id: 'st-emergency', label: 'EMERGENCY' },
  { id: 'st-alerts', label: 'ALERTS' },
  { id: 'st-food', label: 'FOOD' },
  { id: 'st-voice', label: 'VOICE' },
  { id: 'st-stack', label: 'STACK' },
] as const;

export const RELIEFLINK_NAV_SECTIONS: readonly ProjectWorldSectionNavItem[] = [
  { id: 'rl-network', label: 'NETWORK' },
  { id: 'rl-problem', label: 'THE GAP' },
  { id: 'rl-sos', label: 'SOS DEMO' },
  { id: 'rl-ngo', label: 'NGO MAP' },
  { id: 'rl-sim', label: 'SIMULATION' },
  { id: 'rl-intel', label: 'MATCHING' },
  { id: 'rl-offline', label: 'OFFLINE' },
  { id: 'rl-arch', label: 'SYSTEM' },
  { id: 'rl-screenshots', label: 'EVIDENCE' },
] as const;

export const MEDISPHERE_NAV_SECTIONS: readonly ProjectWorldSectionNavItem[] = [
  { id: 'ms-opening', label: 'CARE FLOW' },
  { id: 'ms-problem', label: 'THE GAP' },
  { id: 'ms-roles', label: 'FOUR ROLES' },
  { id: 'ms-journey', label: 'JOURNEY' },
  { id: 'ms-assistant', label: 'ASSISTANT' },
  { id: 'ms-arch', label: 'STACK' },
  { id: 'ms-screenshots', label: 'EVIDENCE' },
] as const;

export const SKILLCONNECT_NAV_SECTIONS: readonly ProjectWorldSectionNavItem[] = [
  { id: 'sc-opening', label: 'DIRECTION' },
  { id: 'sc-explorer', label: 'CAREER MAP' },
  { id: 'sc-skills', label: 'SKILL HUB' },
  { id: 'sc-ai-hub', label: 'AI HUB' },
  { id: 'sc-resume', label: 'RESUME' },
  { id: 'sc-roadmap', label: 'ROADMAP' },
  { id: 'sc-dashboard', label: 'DASHBOARD' },
  { id: 'sc-screenshots', label: 'EVIDENCE' },
] as const;

export const HEARTSIGHT_NAV_SECTIONS: readonly ProjectWorldSectionNavItem[] = [
  { id: 'hs-opening', label: 'VITALITY' },
  { id: 'hs-pipeline', label: 'rPPG SIGNAL' },
  { id: 'hs-metrics', label: 'METRICS' },
  { id: 'hs-bodymap', label: 'BODY MAP' },
  { id: 'hs-toolkit', label: 'TOOLKIT' },
  { id: 'hs-history', label: 'HISTORY' },
  { id: 'hs-arch', label: 'ARCHITECTURE' },
  { id: 'hs-screenshots', label: 'EVIDENCE' },
] as const;

export const COSMIC_EXPLORER_NAV_SECTIONS: readonly ProjectWorldSectionNavItem[] = [
  { id: 'ce-opening', label: 'SOLAR SYSTEM' },
  { id: 'ce-facts', label: 'COSMIC FACTS' },
  { id: 'ce-events', label: 'SPACE EVENTS' },
  { id: 'ce-arch', label: 'ARCHITECTURE' },
  { id: 'ce-screenshots', label: 'EVIDENCE' },
] as const;

/**
 * Reusable project-world configuration registry for all 10 volumes.
 * Currently PHANTOM-X ships its full bespoke cybersecurity command world;
 * volumes 02–10 declare their visual directions for subsequent world upgrades
 * while continuing to render cleanly via the shared ProjectOverlay fallback.
 */
export const PROJECT_WORLD_REGISTRY: Record<string, ProjectWorldSpec> = {
  'phantom-x': {
    slug: 'phantom-x',
    themeId: 'cyber-intelligence',
    hasDedicatedExperience: true,
    eyebrow: 'PROJECT 01 / APPLICATION SECURITY INTELLIGENCE',
    accentHex: '#E05252',
    secondaryHex: '#55C6D9',
    openingStyle: 'security-init',
    sections: PHANTOM_X_NAV_SECTIONS,
  },
  autovalue: {
    slug: 'autovalue',
    themeId: 'automotive-studio',
    hasDedicatedExperience: true,
    eyebrow: 'PROJECT 02 / AUTOMOTIVE MARKET INTELLIGENCE',
    accentHex: '#E5AD61',
    secondaryHex: '#54C8E8',
    openingStyle: 'automotive-studio',
    sections: AUTOVALUE_NAV_SECTIONS,
  },
  sunosahi: {
    slug: 'sunosahi',
    themeId: 'voice-accessibility',
    hasDedicatedExperience: true,
    eyebrow: 'PROJECT 03 / COMMUNICATION INTELLIGENCE',
    accentHex: '#67C5B7',
    secondaryHex: '#D9A96C',
    openingStyle: 'conversation-archive',
    sections: SUNOSAHI_NAV_SECTIONS,
  },
  nexus: {
    slug: 'nexus',
    themeId: 'network-systems',
    hasDedicatedExperience: true,
    eyebrow: 'PROJECT 04 / INVESTIGATIVE INTELLIGENCE',
    accentHex: '#65BDD0',
    secondaryHex: '#D9A85F',
    openingStyle: 'command-grid',
    sections: NEXUS_NAV_SECTIONS,
  },
  'smartstadium-ai': {
    slug: 'smartstadium-ai',
    themeId: 'sports-intelligence',
    hasDedicatedExperience: true,
    eyebrow: 'PROJECT 05 / VENUE INTELLIGENCE',
    accentHex: '#78B88A',
    secondaryHex: '#68C5D2',
    openingStyle: 'stadium-floodlight',
    sections: SMARTSTADIUM_NAV_SECTIONS,
  },
  relieflink: {
    slug: 'relieflink',
    themeId: 'humanitarian-ops',
    hasDedicatedExperience: true,
    eyebrow: 'PROJECT 06 / HUMANITARIAN RESPONSE TECHNOLOGY',
    accentHex: '#65B8AD',
    secondaryHex: '#E5B467',
    openingStyle: 'humanitarian-beacon',
    sections: RELIEFLINK_NAV_SECTIONS,
  },
  medisphere: {
    slug: 'medisphere',
    themeId: 'healthcare-tech',
    hasDedicatedExperience: true,
    eyebrow: 'PROJECT 07 / CLINICAL CARE COORDINATION',
    accentHex: '#55B7A6',
    secondaryHex: '#6A9ED8',
    openingStyle: 'clinical-flow',
    sections: MEDISPHERE_NAV_SECTIONS,
  },
  skillconnect: {
    slug: 'skillconnect',
    themeId: 'career-ecosystem',
    hasDedicatedExperience: true,
    eyebrow: 'PROJECT 08 / CAREER LAUNCH STUDIO',
    accentHex: '#70A7F7',
    secondaryHex: '#65C8D0',
    openingStyle: 'career-launch',
    sections: SKILLCONNECT_NAV_SECTIONS,
  },
  heartsight: {
    slug: 'heartsight',
    themeId: 'medical-ai',
    hasDedicatedExperience: true,
    eyebrow: 'PROJECT 09 / THE HUMAN VITALITY STUDIO',
    accentHex: '#E98279',
    secondaryHex: '#91BBA7',
    openingStyle: 'vitality-pulse',
    sections: HEARTSIGHT_NAV_SECTIONS,
  },
  'cosmic-explorer': {
    slug: 'cosmic-explorer',
    themeId: 'space-exploration',
    hasDedicatedExperience: true,
    eyebrow: 'PROJECT 10 / THE ORBITAL OBSERVATORY',
    accentHex: '#66C9E8',
    secondaryHex: '#E8B967',
    openingStyle: 'orbital-observatory',
    sections: COSMIC_EXPLORER_NAV_SECTIONS,
  },
};

export function getProjectWorldSpec(slug: string): ProjectWorldSpec | undefined {
  return PROJECT_WORLD_REGISTRY[slug];
}
