import { PROFILE } from './portfolio';

export type ExhibitTheme = 'amber' | 'blue' | 'violet' | 'sage';

export interface VaultExhibit {
  id: string;
  exhibitCode: string;
  year: string;
  title: string;
  shortTitle: string;
  category: string;
  status: 'FINALIST';
  description: string;
  theme: ExhibitTheme;
  evidenceNote: string;
  spanCols: 5 | 7;
}

export const VAULT_INTRO = {
  indexLabel: '05 / THE ACHIEVEMENT VAULT',
  galleryTag: 'THE HALL OF MILESTONES',
  headline: 'Built under pressure. Recognized through execution.',
  supporting:
    '15+ hackathon participations resulting in four finalist finishes across engineering, accessibility, and software innovation challenges.',
} as const;

export const VAULT_MONOLITH = {
  count: '15+',
  label: 'HACKATHON PARTICIPATIONS',
  period: '2024 – 2026',
  supporting:
    'Consistent hands-on iteration across security, AI, health-tech, and civic tools.',
  note: 'Four competitions below reached verified finalist stages out of 15+ total participations.',
} as const;

export const VAULT_EXHIBITS: readonly VaultExhibit[] = [
  {
    id: 'kpit-sparkle',
    exhibitCode: 'EXH — 01',
    year: '2026',
    title: 'KPIT Sparkle 2026 Finalist',
    shortTitle: 'KPIT Sparkle 2026',
    category: 'National Engineering & Mobility Innovation Challenge',
    status: 'FINALIST',
    description:
      'Selected as a finalist among participating student engineering teams.',
    theme: 'amber',
    evidenceNote:
      'Verified finalist standing from KPIT Sparkle 2026; external certificate scans and direct competition links are omitted until verified assets are supplied.',
    spanCols: 7,
  },
  {
    id: 'hack4access',
    exhibitCode: 'EXH — 02',
    year: '2025',
    title: 'Hack4Access 2025 Finalist',
    shortTitle: 'Hack4Access 2025',
    category: 'Accessibility-Focused Software Hackathon',
    status: 'FINALIST',
    description:
      'Built and presented accessible software workflows advancing to the finalist stage.',
    theme: 'blue',
    evidenceNote:
      'Verified finalist finish in the 2025 accessibility-focused software hackathon; related software work is cataloged in the Project Library.',
    spanCols: 5,
  },
  {
    id: 'laserhacks',
    exhibitCode: 'EXH — 03',
    year: '2025',
    title: 'LaserHacks 2025 Finalist',
    shortTitle: 'LaserHacks 2025',
    category: 'Competitive Builder Hackathon',
    status: 'FINALIST',
    description:
      'Delivered a working technical prototype selected into the final showcase round.',
    theme: 'violet',
    evidenceNote:
      'Verified finalist selection for delivering a functional builder prototype into the final showcase round.',
    spanCols: 5,
  },
  {
    id: 'etech-hacks',
    exhibitCode: 'EXH — 04',
    year: '2025',
    title: 'E-Tech Hacks 2025 Finalist',
    shortTitle: 'E-Tech Hacks 2025',
    category: 'Emerging Technology Hackathon',
    status: 'FINALIST',
    description:
      'Engineered an applied solution earning a finalist spot in the 2025 competition.',
    theme: 'sage',
    evidenceNote:
      'Verified finalist placement in the 2025 emerging technology competition.',
    spanCols: 7,
  },
] as const;

export const VAULT_RECOGNITION = {
  id: 'ms-ambassador',
  label: 'COMMUNITY RECOGNITION',
  title: 'Microsoft Ambassador',
  category: 'Technical Leadership & Peer Advocacy',
  description:
    'Recognized student ambassador supporting developer learning communities.',
  scopeNote:
    'Focused on encouraging peer software building, sharing technical learning resources, and representing student developer initiatives without overstating managerial scope.',
  githubUrl: PROFILE.githubUrl,
} as const;
