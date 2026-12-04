import { useCallback, useEffect, useState } from 'react';
import { normalizeRoutePath, resolvePortfolioRoute, type ResolvedRoute } from '../config/routes';

export interface NavigateOptions {
  scroll?: 'auto' | 'section' | 'preserve';
  hash?: string;
  replace?: boolean;
}

/**
 * Client-side History API router supporting clean section routes (`/about`,
 * `/projects`, `/skills`, `/experience`, `/achievements`, `/certifications`, `/contact`),
 * 10 project volume overlays (`/projects/<slug>`), browser refresh/history, and 404 states.
 */
export function useRouter() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizeRoutePath(window.location.pathname) : '/',
  );

  const route: ResolvedRoute = resolvePortfolioRoute(pathname);

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizeRoutePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback(
    (targetPath: string, options: NavigateOptions = {}) => {
      const clean = normalizeRoutePath(targetPath);
      const { scroll = 'auto', hash, replace = false } = options;
      const cleanHash = hash ? `#${hash.replace(/^#/, '')}` : '';
      const fullUrl = cleanHash ? `${clean}${cleanHash}` : clean;

      const currentFull = `${normalizeRoutePath(window.location.pathname)}${window.location.hash}`;
      if (currentFull !== fullUrl) {
        if (replace) {
          window.history.replaceState({}, '', fullUrl);
        } else {
          window.history.pushState({}, '', fullUrl);
        }
      }

      setPathname(clean);

      if (scroll === 'preserve') {
        return;
      }

      const resolved = resolvePortfolioRoute(clean);
      const targetId = hash?.replace(/^#/, '') ?? (resolved.sectionId && resolved.sectionId !== 'hero' ? resolved.sectionId : null);

      if (resolved.kind === 'not-found' || clean === '/') {
        if (targetId && hash) {
          window.setTimeout(() => {
            document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 50);
        } else {
          window.scrollTo({ top: 0, behavior: scroll === 'section' ? 'smooth' : 'auto' });
        }
        return;
      }

      if (targetId) {
        window.setTimeout(() => {
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({
              behavior: scroll === 'auto' ? 'smooth' : 'smooth',
              block: 'start',
            });
          }
        }, 50);
      }
    },
    [],
  );

  return { pathname, route, navigate };
}
