export interface ProjectScreenshot {
  /** Public path under /projects/<slug>/ (e.g. '/projects/phantom-x/phantom-x-home-dashboard.jpg'). */
  src: string;
  /** Optional caption shown under the gallery thumbnail and inside the lightbox. */
  caption?: string;
  /** Accessible alt description describing what is visible in the real product capture. */
  alt?: string;
  /** Optional layout weight hint for editorial screenshot galleries. */
  span?: 'wide' | 'standard';
}

/**
 * Maintainable per-project screenshot registry.
 * To add more screenshots for any volume:
 * 1. Place original image files inside `public/projects/<slug>/`
 * 2. Append `{ src: '/projects/<slug>/<file>', caption: '...', alt: '...' }` to that slug's array.
 */
export const PROJECT_SCREENSHOTS: Record<string, readonly ProjectScreenshot[]> = {
  'phantom-x': [
    {
      src: '/projects/phantom-x/phantom-x-home-dashboard.jpg',
      caption: 'PHANTOM-X Security Dashboard — Home & Topology Interface',
      alt: 'PHANTOM-X cybersecurity interface showing CORE_v2.6 header navigation (Home, Investigations, Assets, Findings, Reports), scope enforcement indicator, headline, and concentric application topology diagram',
      span: 'wide',
    },
  ],
  autovalue: [],
  sunosahi: [
    {
      src: '/projects/sunosahi/sunosahi-voice-inbox.jpg',
      caption: 'SunoSahi Voice Memory Companion — Bilingual My Conversations & Voice Inbox Interface',
      alt: 'SunoSahi React interface showing sidebar navigation (Home, My Conversations, Easy Reading View, Important To-Dos, Ask SunoSahi, My Family), bilingual Hindi/English headings, Live Phone Call Recording banner using Gnani Prisma, and Upload Audio File intake controls',
      span: 'wide',
    },
  ],
  nexus: [
    {
      src: '/projects/nexus/nexus-case-overview.jpg',
      caption: 'NEXUS Investigation Workspace — Case File Overview (NEX-2026-009 // Phantom SIM Fraud Cluster)',
      alt: 'NEXUS web interface displaying the synthetic demonstration banner, sidebar navigation (Dashboard, Investigations, New investigation), Case File header for NEX-2026-009 Phantom SIM Fraud Cluster, workspace tabs (Overview, Workspace, Evidence, Network, Map, Timeline, Intelligence, Reports), entity/relationship/evidence/event/location counts, Case Summary, and At a Glance details',
      span: 'wide',
    },
  ],
  'smartstadium-ai': [
    {
      src: '/projects/smartstadium-ai/smartstadium-live-map.png',
      caption: 'SmartStadium AI Operations Console — Live Oval Venue Map, Smart Navigation & Food Queues',
      alt: 'SmartStadium AI dark operations UI displaying Current View (150 Users ON) with oval stadium zone map (Gates 1-4, North/East/South/West Corridors, Sections A-D, Food Courts North/East/South, Washrooms West), My Preferences toggles, Voice Assistant Speak control, Smart Navigation Shortest/Least Crowded finder, Food & Queues panel (Burger Barn, Pizza Palace, Taco Stand), and bottom Recommendations strip',
      span: 'wide',
    },
  ],
  relieflink: [
    {
      src: '/projects/relieflink/relieflink-landing.jpg',
      caption: 'ReliefLink Entry Screen — Dual Workflow Gateway (SOS Assistance & NGO Dashboard)',
      alt: 'ReliefLink dark humanitarian response landing screen with Real-time coordination · Offline-resilient pill, headline "When seconds matter, we close the gap.", and two primary cards: Request Emergency Assistance ("I need help / Open SOS") and Coordinate Field Response ("NGO Dashboard / Open Dashboard")',
      span: 'wide',
    },
  ],
  medisphere: [
    {
      src: '/projects/medisphere/medisphere-landing.png',
      caption: 'MediSphere — Clinical Care Coordination Entry & Overview Interface',
      alt: 'MediSphere light-mode entry interface with top navigation (Home, About, Login, Register), primary login and registration actions, medical illustration ("Healthcare, organized."), and What MediSphere Offers feature cards',
      span: 'wide',
    },
  ],
  skillconnect: [
    {
      src: '/projects/skillconnect/skillconnect-landing.jpg',
      caption: 'SkillConnect — Career Guidance Hero & Navigation Hub (Explore Careers, Skill Test & Resume Builder)',
      alt: 'SkillConnect dark navy landing screen featuring top navigation links (Home, Career Paths, Skills, Roadmap, Videos, AI Hub, Resume), headline "SkillConnect — Your AI Mentor for Careers, Skills & Growth", category icons for Tech, Business, Design, and Marketing, and primary action buttons for Explore Careers, Start Skill Test, and Build Resume',
      span: 'wide',
    },
  ],
  heartsight: [
    {
      src: '/projects/heartsight/heartsight-landing.jpg',
      caption: 'HeartSight — Personal Health & Wellness Studio Entry Interface',
      alt: 'HeartSight dark interface featuring top navigation (Heart Monitor, HeartSight Fit, Articles, Calculators, Symptom Checker, Body Map, First Aid), headline "Your Personal Health Companion", Start Monitoring Now action button, and privacy callout pills',
      span: 'wide',
    },
  ],
  'cosmic-explorer': [
    {
      src: '/projects/cosmic-explorer/cosmic-explorer-landing.jpg',
      caption: 'Cosmic Explorer (CosmoHub) — Interactive 3D Solar System Canvas & Top Navigation (Explorer, Events, Facts)',
      alt: 'Cosmic Explorer deep-space interface displaying CosmoHub navigation (Explorer, Events, Facts), headline "Explore the Cosmos", Sun orb with layered corona glow, and planets arranged along concentric orbital arcs against a starfield',
      span: 'wide',
    },
  ],
};
