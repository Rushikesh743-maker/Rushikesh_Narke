import type { MouseEvent } from 'react';
import { type ResolvedRoute } from '../../config/routes';
import { PROFILE } from '../../data/portfolio';

interface FooterProps {
  route: ResolvedRoute;
  onNavigate: (targetPath: string) => void;
}

/**
 * Contextual editorial footer adapting summary metadata and relevant internal navigation
 * links to the currently viewed route while preserving Graphite + Platinum styling.
 */
export function Footer({ route, onNavigate }: FooterProps) {
  const handleInternalClick = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  const handleBackToTop = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    if (route.kind === 'not-found') {
      onNavigate('/');
      return;
    }
    if (route.kind === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      onNavigate('/');
    }
  };

  return (
    <footer className="footer" aria-label="Site footer">
      <div className="container footer__inner">
        <div className="footer__identity">
          <div className="footer__brand-line">
            <span className="footer__monogram">{PROFILE.monogram}</span>{' '}
            <span>{route.footerContext}</span>
          </div>

          <nav className="footer__route-links" aria-label="Contextual portfolio links">
            {route.footerLinks.map((link) => (
              <a
                key={link.path}
                href={link.path}
                className="footer__route-link"
                onClick={(event) => handleInternalClick(event, link.path)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer__links">
          <a href="/" onClick={handleBackToTop}>
            Back to top ↑
          </a>
          <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${PROFILE.email}`}>Email</a>
        </div>
      </div>
    </footer>
  );
}
