/**
 * Centralized custom-domain preparation.
 *
 * Configure `VITE_SITE_URL` in your deployment environment or `.env.production`
 * once a custom domain is purchased (for example: `https://rushikeshnarke.dev`).
 * No placeholder or guessed domain is published when `VITE_SITE_URL` is unset.
 */
const RAW_SITE_URL =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SITE_URL) || '';

function normalizeOrigin(raw: string): string | null {
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.origin;
    }
    return null;
  } catch {
    return null;
  }
}

export const SITE_CONFIG = {
  productionOrigin: normalizeOrigin(RAW_SITE_URL),
  siteName: 'Rushikesh Ashruba Narke — Software Developer Portfolio',
  shortSiteName: 'Rushikesh Narke',
  defaultOgImagePath: '/og-portfolio.png',
  defaultOgImageAlt:
    'Rushikesh Ashruba Narke — B.E. Computer Engineering Portfolio featuring Graphite + Platinum identity and 3D developer character portrait',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  locale: 'en_IN',
} as const;

export function getConfiguredOrigin(): string | null {
  return SITE_CONFIG.productionOrigin;
}

export function buildCanonicalUrl(routePath: string): string | null {
  const origin = getConfiguredOrigin();
  if (!origin) return null;
  const normalizedPath =
    !routePath || routePath === '/' ? '/' : `/${routePath.replace(/^\/+|\/+$/g, '')}`;
  return `${origin}${normalizedPath}`;
}

export function buildAssetUrl(assetPath: string): string {
  const normalizedAsset = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
  const origin = getConfiguredOrigin();
  return origin ? `${origin}${normalizedAsset}` : normalizedAsset;
}
