import { PROJECT_LIBRARY, getProjectBySlug, type LibraryProject } from '../data/projectLibrary';
import { PROFILE } from '../data/portfolio';

export type PortfolioSectionId =
  | 'hero'
  | 'about'
  | 'projects'
  | 'skills'
  | 'experience'
  | 'achievements'
  | 'certifications'
  | 'contact';

export type RouteKind = 'home' | 'section' | 'project' | 'not-found';

export interface BreadcrumbItem {
  label: string;
  path: string;
  current?: boolean;
}

export interface FooterLinkItem {
  label: string;
  path: string;
}

export interface ResolvedRoute {
  kind: RouteKind;
  path: string;
  sectionId: PortfolioSectionId | null;
  project: LibraryProject | null;
  title: string;
  description: string;
  robots: 'index, follow' | 'noindex, nofollow';
  breadcrumbs: readonly BreadcrumbItem[];
  footerContext: string;
  footerLinks: readonly FooterLinkItem[];
}

export const INDEXABLE_STATIC_PATHS = [
  '/',
  '/about',
  '/projects',
  '/skills',
  '/experience',
  '/achievements',
  '/certifications',
  '/contact',
] as const;

export const INDEXABLE_PROJECT_PATHS: readonly string[] = PROJECT_LIBRARY.map(
  (p) => `/projects/${p.slug}`,
);

export const ALL_INDEXABLE_PATHS: readonly string[] = [
  ...INDEXABLE_STATIC_PATHS,
  ...INDEXABLE_PROJECT_PATHS,
];

interface SectionRouteMeta {
  sectionId: PortfolioSectionId;
  breadcrumbLabel: string;
  title: string;
  description: string;
  footerContext: string;
  footerLinks: readonly FooterLinkItem[];
}

const SECTION_ROUTES: Record<string, SectionRouteMeta> = {
  '/about': {
    sectionId: 'about',
    breadcrumbLabel: 'About',
    title: `About ${PROFILE.shortName} — ${PROFILE.degree} at ${PROFILE.institution}`,
    description:
      'Learn about Rushikesh Ashruba Narke, B.E. Computer Engineering undergraduate at NMIET (2024–2028), engineering ethos, and 15+ hackathon highlights.',
    footerContext: `01 / About — Engineering Background & Philosophy (${PROFILE.institution}, ${PROFILE.graduationSpan})`,
    footerLinks: [
      { label: 'Explore Project Library', path: '/projects' },
      { label: 'Technical Blueprint', path: '/skills' },
      { label: 'Achievements Vault', path: '/achievements' },
      { label: 'Connect on Desk', path: '/contact' },
    ],
  },
  '/projects': {
    sectionId: 'projects',
    breadcrumbLabel: 'Project Library',
    title: `Project Library (10 Volumes) — ${PROFILE.shortName}`,
    description:
      'Browse ten interactive 3D project volumes by Rushikesh Narke across security testing (PHANTOM-X), ML valuation (AutoValue), voice AI (SunoSahi), simulation, and civic platforms.',
    footerContext: '02 / Project Library — Ten interactive engineering volumes on the shelf',
    footerLinks: [
      { label: 'PHANTOM-X', path: '/projects/phantom-x' },
      { label: 'AutoValue', path: '/projects/autovalue' },
      { label: 'SunoSahi', path: '/projects/sunosahi' },
      { label: 'Skills Blueprint', path: '/skills' },
    ],
  },
  '/skills': {
    sectionId: 'skills',
    breadcrumbLabel: 'Skills Blueprint',
    title: `Technical Skills & Engineering Systems Blueprint — ${PROFILE.shortName}`,
    description:
      'Interactive Engineering Systems Blueprint detailing Rushikesh Narke’s stack across Python, Java, TypeScript, React, FastAPI, Spring Boot, PyTorch, XGBoost, Computer Vision, and Speech AI.',
    footerContext: '03 / Engineering Systems Blueprint — Six core capability modules',
    footerLinks: [
      { label: 'See Applied Projects', path: '/projects' },
      { label: 'View Experience', path: '/experience' },
      { label: 'Inspect Credentials', path: '/certifications' },
      { label: 'Contact', path: '/contact' },
    ],
  },
  '/experience': {
    sectionId: 'experience',
    breadcrumbLabel: 'Experience',
    title: `Experience & Community Leadership — ${PROFILE.shortName}`,
    description:
      'Experience record of Rushikesh Narke: Microsoft Ambassador student leadership, 15+ hackathon builds with 4 finalist finishes, and B.E. Computer Engineering at NMIET.',
    footerContext: "04 / The Builder's Record — Community Leadership, Hackathons & Education",
    footerLinks: [
      { label: 'Hackathon Finalists', path: '/achievements' },
      { label: 'Project Library', path: '/projects' },
      { label: 'About Rushikesh', path: '/about' },
      { label: 'Get in Touch', path: '/contact' },
    ],
  },
  '/achievements': {
    sectionId: 'achievements',
    breadcrumbLabel: 'Achievements',
    title: `Achievement Vault & Hackathon Finalists — ${PROFILE.shortName}`,
    description:
      'Verified hackathon finalist selections (KPIT Sparkle 2026, Hack4Access 2025, LaserHacks 2025, E-Tech Hacks 2025), 15+ sprints, and Microsoft Ambassador recognition.',
    footerContext: '05 / The Achievement Vault — Four Verified Finalist Exhibits & 15+ Sprints',
    footerLinks: [
      { label: 'Project Library', path: '/projects' },
      { label: 'Builder Experience', path: '/experience' },
      { label: 'Credential Wall', path: '/certifications' },
      { label: 'Contact', path: '/contact' },
    ],
  },
  '/certifications': {
    sectionId: 'certifications',
    breadcrumbLabel: 'Certifications',
    title: `Credential Wall & Technical Certifications — ${PROFILE.shortName}`,
    description:
      'Curated gallery of technical coursework credentials across IBM SkillsBuild, Google Cloud Generative AI, L&T Java, CodeSignal, HackerRank Python/JavaScript, TCS iON, and Udemy DBMS.',
    footerContext: '06 / The Credential Wall — Archival Exhibition of Verified Coursework',
    footerLinks: [
      { label: 'Technical Blueprint', path: '/skills' },
      { label: 'Achievement Vault', path: '/achievements' },
      { label: 'Project Library', path: '/projects' },
      { label: 'Contact', path: '/contact' },
    ],
  },
  '/contact': {
    sectionId: 'contact',
    breadcrumbLabel: 'Contact',
    title: `Contact ${PROFILE.shortName} — The Connection Desk`,
    description:
      'Connect with Rushikesh Ashruba Narke via email, GitHub, or LinkedIn for full-stack software collaborations, applied AI engineering, or hackathon teams.',
    footerContext: '07 / The Connection Desk — Direct Email, GitHub & LinkedIn',
    footerLinks: [
      { label: 'Return to Overview', path: '/' },
      { label: 'Browse Projects', path: '/projects' },
      { label: 'About Rushikesh', path: '/about' },
      { label: 'Certifications', path: '/certifications' },
    ],
  },
};

export function normalizeRoutePath(rawPath: string): string {
  if (!rawPath || rawPath === '/') return '/';
  const cleaned = rawPath.split('#')[0].split('?')[0].replace(/\/+$/, '');
  return cleaned || '/';
}

export function resolvePortfolioRoute(rawPath: string): ResolvedRoute {
  const path = normalizeRoutePath(rawPath);

  if (path === '/') {
    return {
      kind: 'home',
      path: '/',
      sectionId: 'hero',
      project: null,
      title: `${PROFILE.name} — Software Developer Portfolio`,
      description: `${PROFILE.name} (${PROFILE.degree}, ${PROFILE.institution} ${PROFILE.graduationSpan}): full-stack systems, applied AI, 10 interactive project volumes, and verified hackathon builds.`,
      robots: 'index, follow',
      breadcrumbs: [],
      footerContext: `${PROFILE.name} · ${PROFILE.degree}, ${PROFILE.institution} (${PROFILE.graduationSpan})`,
      footerLinks: [
        { label: 'Project Library', path: '/projects' },
        { label: 'Skills Blueprint', path: '/skills' },
        { label: 'Achievements', path: '/achievements' },
        { label: 'Certifications', path: '/certifications' },
      ],
    };
  }

  const sectionMeta = SECTION_ROUTES[path];
  if (sectionMeta) {
    return {
      kind: 'section',
      path,
      sectionId: sectionMeta.sectionId,
      project: null,
      title: sectionMeta.title,
      description: sectionMeta.description,
      robots: 'index, follow',
      breadcrumbs: [
        { label: 'Home', path: '/' },
        { label: sectionMeta.breadcrumbLabel, path, current: true },
      ],
      footerContext: sectionMeta.footerContext,
      footerLinks: sectionMeta.footerLinks,
    };
  }

  if (path.startsWith('/projects/')) {
    const slug = path.slice('/projects/'.length);
    const project = getProjectBySlug(slug);
    if (project) {
      return {
        kind: 'project',
        path,
        sectionId: 'projects',
        project,
        title: `${project.title} — ${project.category} | ${PROFILE.shortName}`,
        description: `${project.tagline}. ${project.overview}`.slice(0, 165),
        robots: 'index, follow',
        breadcrumbs: [
          { label: 'Home', path: '/' },
          { label: 'Projects', path: '/projects' },
          { label: project.title, path, current: true },
        ],
        footerContext: `VOL. ${project.book.volume} / 10 · ${project.title} — ${project.category}`,
        footerLinks: [
          { label: 'All Project Volumes', path: '/projects' },
          { label: 'Skills Blueprint', path: '/skills' },
          { label: 'Achievements', path: '/achievements' },
          { label: 'Discuss on Contact Desk', path: '/contact' },
        ],
      };
    }
  }

  return {
    kind: 'not-found',
    path,
    sectionId: null,
    project: null,
    title: `Page Not Found (404) — ${PROFILE.shortName}`,
    description:
      'The requested portfolio page could not be found. Browse Rushikesh Ashruba Narke’s home portfolio, Project Library, Technical Blueprint, or Contact Desk.',
    robots: 'noindex, nofollow',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Page Not Found', path, current: true },
    ],
    footerContext: '404 / Route Not Found — Verified portfolio routes remain accessible above',
    footerLinks: [
      { label: 'Portfolio Home', path: '/' },
      { label: 'Project Library', path: '/projects' },
      { label: 'Skills Blueprint', path: '/skills' },
      { label: 'Contact Desk', path: '/contact' },
    ],
  };
}
