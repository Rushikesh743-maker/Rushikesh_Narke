import type { MouseEvent } from 'react';
import type { BreadcrumbItem } from '../../config/routes';

interface BreadcrumbsProps {
  items: readonly BreadcrumbItem[];
  onNavigate: (targetPath: string) => void;
  variant?: 'section' | 'overlay' | 'page';
}

/**
 * Accessible breadcrumb navigation matching the active route and JSON-LD BreadcrumbList.
 */
export function Breadcrumbs({
  items,
  onNavigate,
  variant = 'section',
}: BreadcrumbsProps) {
  if (items.length === 0) return null;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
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
    <nav
      className={`breadcrumbs breadcrumbs--${variant}`}
      aria-label="Breadcrumb"
    >
      <ol className="breadcrumbs__list">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1 || Boolean(item.current);
          return (
            <li key={`${item.path}-${idx}`} className="breadcrumbs__item">
              {idx > 0 && (
                <span className="breadcrumbs__sep" aria-hidden="true">
                  /
                </span>
              )}
              {isLast ? (
                <span className="breadcrumbs__current" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <a
                  href={item.path}
                  className="breadcrumbs__link"
                  onClick={(event) => handleClick(event, item.path)}
                >
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
