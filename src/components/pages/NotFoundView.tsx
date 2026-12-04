import type { MouseEvent } from 'react';
import type { ResolvedRoute } from '../../config/routes';
import { Breadcrumbs } from '../ui/Breadcrumbs';

interface NotFoundViewProps {
  route: ResolvedRoute;
  onNavigate: (targetPath: string) => void;
}

const SUGGESTED_ROUTES = [
  { label: 'Portfolio Home', path: '/', desc: '3D living-room studio & engineering overview' },
  { label: 'Project Library', path: '/projects', desc: '10 interactive software project volumes' },
  { label: 'Skills Blueprint', path: '/skills', desc: 'Six engineering systems capability modules' },
  { label: 'Contact Desk', path: '/contact', desc: 'Interactive 3D laptop contact interface' },
] as const;

/**
 * Clean Graphite + Platinum 404 page rendered for unrecognized paths and unknown project slugs.
 */
export function NotFoundView({ route, onNavigate }: NotFoundViewProps) {
  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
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

  return (
    <section className="section not-found-section" aria-labelledby="not-found-title">
      <div className="container not-found__container">
        <Breadcrumbs
          items={route.breadcrumbs}
          onNavigate={onNavigate}
          variant="page"
        />

        <span className="section-index">STATUS / 404</span>
        <h1 id="not-found-title" className="not-found__title">
          Page Not Found
        </h1>
        <p className="not-found__lead">
          No portfolio route matches <code>{route.path}</code>. Explore the verified sections
          below or return to the main studio overview.
        </p>

        <div className="not-found__actions">
          <a
            href="/"
            className="btn btn--primary"
            onClick={(event) => handleLinkClick(event, '/')}
          >
            <span>Return to Portfolio Home</span>
            <span aria-hidden="true">→</span>
          </a>
          <a
            href="/projects"
            className="btn btn--ghost"
            onClick={(event) => handleLinkClick(event, '/projects')}
          >
            <span>Open Project Library</span>
          </a>
        </div>

        <nav className="not-found__grid" aria-label="Available portfolio sections">
          {SUGGESTED_ROUTES.map((item) => (
            <a
              key={item.path}
              href={item.path}
              className="not-found__card"
              onClick={(event) => handleLinkClick(event, item.path)}
            >
              <span className="not-found__card-title">{item.label}</span>
              <span className="not-found__card-desc">{item.desc}</span>
              <span className="not-found__card-path">{item.path} ↗</span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
