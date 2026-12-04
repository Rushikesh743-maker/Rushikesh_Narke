import { availableCertificateFiles } from 'virtual:certificate-files';
import { CERTIFICATIONS, type Certificate } from './portfolio';

export type FrameProportions = 'wide' | 'classic' | 'compact';

export interface CredentialEntry extends Certificate {
  frameCode: string;
  fileName: string;
  proportions: FrameProportions;
}

export const CERTIFICATE_ASSET_DIR = 'public/certificates';
export const GALLERY_FRAME_CAPACITY = 12;

export const CERTIFICATE_CATEGORIES = [
  'All',
  'AI & Machine Learning',
  'Software Engineering',
  'Database Engineering',
  'Database Security',
  'Cloud Computing',
  'Cybersecurity',
  'Programming & Computer Science',
  'Career Development',
] as const;

export type CertificateCategoryFilter = (typeof CERTIFICATE_CATEGORIES)[number];

export const CREDENTIAL_WALL_INTRO = {
  index: '06 / THE CREDENTIAL WALL',
  galleryTag: 'VERIFIED CREDENTIALS · 4 × 3 ARCHIVAL GALLERY',
  headline: 'Verified courses & technical credentials.',
  subtitle:
    'Twelve completed credentials spanning AI & machine learning, database engineering & security, cloud computing, cybersecurity, Git workflows, Java data structures, and professional readiness. Click any frame to inspect the original certificate.',
} as const;

const FRAME_PROPORTION_PATTERN: readonly FrameProportions[] = [
  'classic',
  'classic',
  'classic',
  'wide',
  'classic',
  'wide',
  'classic',
  'wide',
  'classic',
  'classic',
  'classic',
  'classic',
];

function extractFileName(imagePath: string): string {
  const parts = imagePath.split('/');
  return parts[parts.length - 1] ?? imagePath;
}

export const CREDENTIAL_ENTRIES: readonly CredentialEntry[] = CERTIFICATIONS.map(
  (cert, idx) => ({
    ...cert,
    frameCode: `CERT — ${String(idx + 1).padStart(2, '0')}`,
    fileName: extractFileName(cert.image),
    proportions: FRAME_PROPORTION_PATTERN[idx % FRAME_PROPORTION_PATTERN.length],
  }),
);

const availableFileSet = new Set(availableCertificateFiles);

export interface ResolvedCertificateMedia {
  fullSrc: string | null;
  previewSrc: string | null;
  expectedPath: string;
}

export function resolveCertificateMedia(
  entry: CredentialEntry,
): ResolvedCertificateMedia {
  const src = availableFileSet.has(entry.fileName)
    ? entry.image
    : `/certificates/${entry.fileName}`;

  return {
    fullSrc: src,
    previewSrc: src,
    expectedPath: `${CERTIFICATE_ASSET_DIR}/${entry.fileName}`,
  };
}
