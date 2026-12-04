import { useEffect } from 'react';
import { type ResolvedRoute } from '../../config/routes';
import { SITE_CONFIG, buildAssetUrl, buildCanonicalUrl } from '../../config/site';
import { PROFILE } from '../../data/portfolio';
import { PROJECT_LIBRARY } from '../../data/projectLibrary';

interface SeoHeadProps {
  route: ResolvedRoute;
}

function upsertMeta(attrName: 'name' | 'property', key: string, content: string | null) {
  const selector = `meta[${attrName}="${key}"]`;
  const existing = document.head.querySelector<HTMLMetaElement>(selector);

  if (!content) {
    existing?.remove();
    return;
  }

  if (existing) {
    existing.setAttribute('content', content);
    return;
  }

  const meta = document.createElement('meta');
  meta.setAttribute(attrName, key);
  meta.setAttribute('content', content);
  meta.setAttribute('data-seo-managed', 'true');
  document.head.appendChild(meta);
}

function upsertCanonical(href: string | null) {
  const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!href) {
    existing?.remove();
    return;
  }
  if (existing) {
    existing.setAttribute('href', href);
    return;
  }
  const link = document.createElement('link');
  link.setAttribute('rel', 'canonical');
  link.setAttribute('href', href);
  link.setAttribute('data-seo-managed', 'true');
  document.head.appendChild(link);
}

function routeUrlValue(path: string): string {
  return buildCanonicalUrl(path) ?? path;
}

function buildStructuredData(route: ResolvedRoute): Record<string, unknown> {
  const origin = SITE_CONFIG.productionOrigin;
  const personId = origin ? `${origin}/#person` : '#person';
  const websiteId = origin ? `${origin}/#website` : '#website';

  const personNode: Record<string, unknown> = {
    '@type': 'Person',
    '@id': personId,
    name: PROFILE.name,
    alternateName: PROFILE.shortName,
    description: PROFILE.bioLead,
    email: `mailto:${PROFILE.email}`,
    image: buildAssetUrl('/images/developer-about-portrait.png'),
    sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl],
    affiliation: {
      '@type': 'EducationalOrganization',
      name: 'Nutan Maharashtra Institute of Engineering and Technology (NMIET)',
    },
    knowsAbout: [
      'Full-Stack Software Engineering',
      'Applied Machine Learning',
      'Dynamic Application Security Testing',
      'Python',
      'Java',
      'TypeScript',
      'React',
      'FastAPI',
      'Spring Boot',
      'Computer Vision',
    ],
  };

  if (origin) {
    personNode.url = `${origin}/`;
  }

  const websiteNode: Record<string, unknown> = {
    '@type': 'WebSite',
    '@id': websiteId,
    name: SITE_CONFIG.siteName,
    description: PROFILE.headline,
    inLanguage: 'en',
    author: { '@id': personId },
  };

  if (origin) {
    websiteNode.url = `${origin}/`;
  }

  const graph: Record<string, unknown>[] = [personNode, websiteNode];

  if (route.breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: route.breadcrumbs.map((crumb, idx) => {
        const entry: Record<string, unknown> = {
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.label,
        };
        const absUrl = buildCanonicalUrl(crumb.path);
        if (absUrl) {
          entry.item = absUrl;
        } else {
          entry.item = crumb.path;
        }
        return entry;
      }),
    });
  }

  if (route.kind === 'home' || route.path === '/about') {
    const profilePage: Record<string, unknown> = {
      '@type': 'ProfilePage',
      name: route.title,
      description: route.description,
      mainEntity: { '@id': personId },
      isPartOf: { '@id': websiteId },
    };
    const canonical = buildCanonicalUrl(route.path);
    if (canonical) profilePage.url = canonical;
    graph.push(profilePage);
  } else if (route.kind === 'section' && route.path === '/projects') {
    const collection: Record<string, unknown> = {
      '@type': 'CollectionPage',
      name: route.title,
      description: route.description,
      isPartOf: { '@id': websiteId },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: PROJECT_LIBRARY.map((proj, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: proj.title,
          url: routeUrlValue(`/projects/${proj.slug}`),
        })),
      },
    };
    const canonical = buildCanonicalUrl(route.path);
    if (canonical) collection.url = canonical;
    graph.push(collection);
  } else if (route.kind === 'section' && route.path === '/contact') {
    const contactPage: Record<string, unknown> = {
      '@type': 'ContactPage',
      name: route.title,
      description: route.description,
      isPartOf: { '@id': websiteId },
      mainEntity: { '@id': personId },
    };
    const canonical = buildCanonicalUrl(route.path);
    if (canonical) contactPage.url = canonical;
    graph.push(contactPage);
  } else if (route.kind === 'project' && route.project) {
    const p = route.project;
    const isSoftwareSupported = p.verifiedLevel === 'verified';
    const workNode: Record<string, unknown> = {
      '@type': isSoftwareSupported ? ['CreativeWork', 'SoftwareApplication'] : 'CreativeWork',
      name: p.title,
      headline: p.tagline,
      description: p.overview,
      genre: p.category,
      author: { '@id': personId },
      isPartOf: { '@id': websiteId },
      url: routeUrlValue(`/projects/${p.slug}`),
    };

    if (p.technologies.length > 0) {
      workNode.keywords = p.technologies.join(', ');
    }
    if (isSoftwareSupported) {
      workNode.applicationCategory = 'DeveloperApplication';
      workNode.operatingSystem = 'Web';
    }

    graph.push(workNode);
  } else if (route.kind === 'section') {
    const pageNode: Record<string, unknown> = {
      '@type': 'WebPage',
      name: route.title,
      description: route.description,
      isPartOf: { '@id': websiteId },
      about: { '@id': personId },
    };
    const canonical = buildCanonicalUrl(route.path);
    if (canonical) pageNode.url = canonical;
    graph.push(pageNode);
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

/**
 * Synchronizes route-specific document title, meta descriptions, canonical link
 * (only when VITE_SITE_URL is configured), Open Graph/Twitter cards, robots
 * directives, and JSON-LD structured data.
 */
export function SeoHead({ route }: SeoHeadProps) {
  useEffect(() => {
    document.title = route.title;

    const canonical = buildCanonicalUrl(route.path);
    const ogImage = buildAssetUrl(SITE_CONFIG.defaultOgImagePath);

    upsertMeta('name', 'description', route.description);
    upsertMeta('name', 'robots', route.robots);
    upsertCanonical(canonical);

    upsertMeta('property', 'og:type', route.kind === 'home' || route.path === '/about' ? 'profile' : 'website');
    upsertMeta('property', 'og:site_name', SITE_CONFIG.shortSiteName);
    upsertMeta('property', 'og:locale', SITE_CONFIG.locale);
    upsertMeta('property', 'og:title', route.title);
    upsertMeta('property', 'og:description', route.description);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('property', 'og:image:width', String(SITE_CONFIG.ogImageWidth));
    upsertMeta('property', 'og:image:height', String(SITE_CONFIG.ogImageHeight));
    upsertMeta('property', 'og:image:alt', SITE_CONFIG.defaultOgImageAlt);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', route.title);
    upsertMeta('name', 'twitter:description', route.description);
    upsertMeta('name', 'twitter:image', ogImage);
    upsertMeta('name', 'twitter:image:alt', SITE_CONFIG.defaultOgImageAlt);

    const existingScript = document.getElementById('portfolio-structured-data');
    if (route.kind === 'not-found') {
      existingScript?.remove();
      return;
    }

    const payload = JSON.stringify(buildStructuredData(route));
    if (existingScript) {
      existingScript.textContent = payload;
    } else {
      const script = document.createElement('script');
      script.id = 'portfolio-structured-data';
      script.type = 'application/ld+json';
      script.textContent = payload;
      document.head.appendChild(script);
    }
  }, [route]);

  return null;
}
