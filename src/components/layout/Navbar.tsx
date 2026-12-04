import { type MouseEvent, useEffect, useState } from 'react';
import type { ResolvedRoute } from '../../config/routes';
import { NAV_SECTIONS, PROFILE } from '../../data/portfolio';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { useTheme } from '../../hooks/useTheme';

const SECTION_IDS = NAV_SECTIONS.map((s) => s.id);

function SunIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

interface NavbarProps {
  route: ResolvedRoute;
  onNavigate: (targetPath: string) => void;
}

/**
 * Sticky editorial top navigation with clean route URLs, scroll-spy highlight on `/`,
 * accessible Dark/Light theme switcher, and mobile menu drawer.
 */
export function Navbar({ route, onNavigate }: NavbarProps) {
  const spyActiveId = useScrollSpy(SECTION_IDS);
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isDetailRoute = route.kind === 'project' || route.kind === 'not-found';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, targetPath: string) => {
    setMenuOpen(false);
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
    onNavigate(targetPath);
  };

  const activeSectionId =
    route.kind === 'section' || route.kind === 'project'
      ? route.sectionId
      : route.kind === 'home'
        ? spyActiveId
        : null;

  const isLight = theme === 'light';

  return (
    <header
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${
        isDetailRoute ? 'navbar--detail-route' : 'navbar--room-route'
      }`}
    >
      <div className="navbar__inner">
        <a
          href="/"
          className="navbar__brand"
          aria-label="Rushikesh Narke — Portfolio home"
          onClick={(event) => handleNavClick(event, '/')}
        >
          <span className="navbar__monogram">{PROFILE.monogram}</span>
          <span className="navbar__name">{PROFILE.shortName}</span>
        </a>

        <div className="navbar__right">
          <nav aria-label="Primary navigation">
            <ul className="navbar__links">
              {NAV_SECTIONS.map((sec) => {
                const targetPath = `/${sec.id}`;
                const isActive = activeSectionId === sec.id;
                return (
                  <li key={sec.id}>
                    <a
                      href={targetPath}
                      className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(event) => handleNavClick(event, targetPath)}
                    >
                      {sec.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            type="button"
            className="theme-toggle"
            data-theme-toggle="true"
            onClick={toggleTheme}
            aria-label={
              isLight
                ? 'Light theme active. Activate to switch to dark theme.'
                : 'Dark theme active. Activate to switch to light theme.'
            }
            aria-pressed={isLight}
            title={
              isLight ? 'Active: Light theme (click for Dark)' : 'Active: Dark theme (click for Light)'
            }
          >
            <span className="theme-toggle__icon">
              {isLight ? <SunIcon /> : <MoonIcon />}
            </span>
            <span className="theme-toggle__label">{isLight ? 'Light' : 'Dark'}</span>
          </button>

          <span className="sr-only" aria-live="polite">
            {isLight ? 'Light theme active' : 'Dark theme active'}
          </span>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-nav-drawer" className="mobile-drawer">
          <ul className="mobile-drawer__list">
            {NAV_SECTIONS.map((sec) => {
              const targetPath = `/${sec.id}`;
              const isActive = activeSectionId === sec.id;
              return (
                <li key={sec.id}>
                  <a
                    href={targetPath}
                    className={`mobile-drawer__link ${
                      isActive ? 'mobile-drawer__link--active' : ''
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(event) => handleNavClick(event, targetPath)}
                  >
                    <span>{sec.label}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
