import { type MouseEvent, useCallback, useEffect, useRef, useState } from 'react';
import type { BreadcrumbItem } from '../../config/routes';
import {
  VAULT_EXHIBITS,
  VAULT_INTRO,
  VAULT_MONOLITH,
  VAULT_RECOGNITION,
} from '../../data/achievementVault';
import { PROFILE } from '../../data/portfolio';
import { useReveal } from '../../hooks/useReveal';
import {
  CommunityLatticeMark,
  ExhibitSpecimenMark,
} from '../achievements/ExhibitSpecimenMark';
import { Breadcrumbs } from '../ui/Breadcrumbs';

const OVERLAY_EXIT_MS = 220;

interface AchievementsSectionProps {
  isPrimaryHeading?: boolean;
  breadcrumbs?: readonly BreadcrumbItem[];
  onNavigate?: (targetPath: string) => void;
}

/**
 * Architectural Milestone Exhibition ("THE ACHIEVEMENT VAULT — THE HALL OF MILESTONES").
 * Combines a 15+ Hackathon Monolith centerpiece, 4 spotlighted finalist exhibits
 * with focused modal plaque inspection, and a physically & visually separated
 * Microsoft Ambassador community recognition display.
 */
export function AchievementsSection({
  isPrimaryHeading = false,
  breadcrumbs,
  onNavigate,
}: AchievementsSectionProps) {
  const monolithReveal = useReveal<HTMLDivElement>();
  const hallReveal = useReveal<HTMLDivElement>();
  const recognitionReveal = useReveal<HTMLDivElement>();

  const [displayedId, setDisplayedId] = useState<string | null>(null);
  const [overlayVisible, setOverlayVisible] = useState(false);
  const [communityExpanded, setCommunityExpanded] = useState(false);

  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) window.clearTimeout(openTimerRef.current);
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const closeOverlay = useCallback(() => {
    if (!displayedId) return;
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    setOverlayVisible(false);

    if (prefersReduced) {
      setDisplayedId(null);
      triggerRef.current?.focus();
      return;
    }

    closeTimerRef.current = window.setTimeout(() => {
      setDisplayedId(null);
      closeTimerRef.current = null;
      triggerRef.current?.focus();
    }, OVERLAY_EXIT_MS);
  }, [displayedId]);

  const openOverlay = (exhibitId: string, btn: HTMLButtonElement) => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    triggerRef.current = btn;
    setDisplayedId(exhibitId);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setOverlayVisible(true);
      return;
    }

    setOverlayVisible(false);
    openTimerRef.current = window.setTimeout(() => {
      setOverlayVisible(true);
      openTimerRef.current = null;
    }, 16);
  };

  useEffect(() => {
    if (!displayedId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeOverlay();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeOverlay, displayedId]);

  useEffect(() => {
    if (overlayVisible) {
      closeBtnRef.current?.focus({ preventScroll: true });
      if (window.innerWidth < 960 && panelRef.current) {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const rect = panelRef.current.getBoundingClientRect();
        const targetTop =
          window.scrollY +
          rect.top -
          Math.max(100, (window.innerHeight + 70 - rect.height) / 2);
        window.scrollTo({
          top: Math.max(0, targetTop),
          behavior: prefersReduced ? 'auto' : 'smooth',
        });
      }
    }
  }, [overlayVisible]);

  const activeExhibit = VAULT_EXHIBITS.find((e) => e.id === displayedId) ?? null;
  const activeIdx = activeExhibit
    ? VAULT_EXHIBITS.findIndex((e) => e.id === activeExhibit.id)
    : -1;
  const isBlurred = Boolean(displayedId) && overlayVisible;

  const HeadingTag = isPrimaryHeading ? 'h1' : 'h2';
  const ItemHeadingTag = isPrimaryHeading ? 'h2' : 'h3';

  const handleInternalClick = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (
      !onNavigate ||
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
    <section
      id="achievements"
      className="section section--alt vault-section"
      aria-labelledby="achievements-heading"
    >
      {/* Restrained top overhead ambient architectural gallery beam */}
      <div className="vault-ceiling-glow" aria-hidden="true" />

      <div className="container vault-container">
        {isPrimaryHeading && breadcrumbs && onNavigate && (
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} variant="section" />
        )}

        {/* 2. Opening Section Introduction */}
        <header className="vault-intro">
          <div className="vault-intro__eyebrow-row">
            <span className="section-index">{VAULT_INTRO.indexLabel}</span>
            <span className="vault-intro__tag">{VAULT_INTRO.galleryTag}</span>
          </div>

          <HeadingTag id="achievements-heading" className="vault-intro__headline">
            {VAULT_INTRO.headline}
          </HeadingTag>

          <p className="vault-intro__lead">{VAULT_INTRO.supporting}</p>
        </header>

        {/* 4. The 15+ Hackathon Monolith Centerpiece Installation */}
        <div
          ref={monolithReveal.ref}
          className={`vault-monolith reveal ${monolithReveal.revealed ? 'is-visible' : ''}`}
          aria-label="15+ Hackathon Participations installation"
        >
          <span className="vault-corner vault-corner--tl" aria-hidden="true" />
          <span className="vault-corner vault-corner--tr" aria-hidden="true" />
          <span className="vault-corner vault-corner--bl" aria-hidden="true" />
          <span className="vault-corner vault-corner--br" aria-hidden="true" />
          <div className="vault-monolith__spotlight" aria-hidden="true" />

          <div className="vault-monolith__stat-block">
            <div className="vault-monolith__figure">{VAULT_MONOLITH.count}</div>
            <div className="vault-monolith__caption">{VAULT_MONOLITH.label}</div>
          </div>

          <div className="vault-monolith__copy-block">
            <div className="vault-monolith__period-row">
              <span className="vault-monolith__period">{VAULT_MONOLITH.period}</span>
              <span className="vault-monolith__scope">04 FINALIST FINISHES · 15+ SPRINTS</span>
            </div>
            <p className="vault-monolith__desc">{VAULT_MONOLITH.supporting}</p>
            <p className="vault-monolith__note">{VAULT_MONOLITH.note}</p>
          </div>
        </div>

        {/* 3. Main Exhibition — Four Distinct Finalist Exhibits */}
        <div
          ref={hallReveal.ref}
          className={`vault-hall reveal ${hallReveal.revealed ? 'is-visible' : ''}`}
        >
          <div className={`vault-hall__stage ${isBlurred ? 'is-blurred' : ''}`} aria-hidden={Boolean(displayedId)}>
            <div className="vault-hall__header">
              <span>COMPETITION EXHIBITS · VERIFIED FINALISTS</span>
              <span>CLICK AN EXHIBIT PLAQUE FOR DETAILS</span>
            </div>

            <div className="vault-gallery-grid">
              {VAULT_EXHIBITS.map((exhibit) => (
                <button
                  key={exhibit.id}
                  type="button"
                  data-exhibit-id={exhibit.id}
                  className={`vault-exhibit vault-exhibit--${exhibit.theme} vault-exhibit--span-${exhibit.spanCols}`}
                  aria-haspopup="dialog"
                  aria-expanded={displayedId === exhibit.id}
                  tabIndex={displayedId ? -1 : 0}
                  disabled={Boolean(displayedId)}
                  onClick={(e) => openOverlay(exhibit.id, e.currentTarget)}
                >
                  <span className="vault-exhibit__spotlight" aria-hidden="true" />

                  <div className="vault-exhibit__top">
                    <span className="vault-exhibit__code">{exhibit.exhibitCode}</span>
                    <span className="vault-exhibit__status">{exhibit.status}</span>
                    <span className="vault-exhibit__year">{exhibit.year}</span>
                  </div>

                  <div className="vault-exhibit__mid">
                    <ExhibitSpecimenMark theme={exhibit.theme} />
                  </div>

                  <div className="vault-exhibit__bottom">
                    <div className="vault-exhibit__category">{exhibit.category}</div>
                    <ItemHeadingTag className="vault-exhibit__title">{exhibit.title}</ItemHeadingTag>
                    <p className="vault-exhibit__desc">{exhibit.description}</p>
                    <div className="vault-exhibit__foot">
                      <span>Inspect exhibit plaque</span>
                      <span aria-hidden="true">↗</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {activeExhibit && (
            <div
              className={`vault-overlay ${overlayVisible ? 'is-open' : 'is-closing'}`}
              role="dialog"
              aria-modal="true"
              aria-labelledby="vault-overlay-title"
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  closeOverlay();
                }
              }}
            >
              <div
                ref={panelRef}
                className={`vault-overlay__panel vault-overlay__panel--${activeExhibit.theme}`}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="vault-overlay__accent-rule" aria-hidden="true" />

                <header className="vault-overlay__header">
                  <div>
                    <div className="vault-overlay__meta-row">
                      <span className="vault-exhibit__code">
                        {activeExhibit.exhibitCode}
                      </span>
                      <span className="vault-exhibit__status">
                        {activeExhibit.status}
                      </span>
                      <span className="vault-exhibit__year">{activeExhibit.year}</span>
                    </div>
                    <div className="vault-overlay__category">
                      {activeExhibit.category}
                    </div>
                    <ItemHeadingTag id="vault-overlay-title" className="vault-overlay__title">
                      {activeExhibit.title}
                    </ItemHeadingTag>
                  </div>

                  <button
                    ref={closeBtnRef}
                    type="button"
                    className="vault-overlay__close"
                    onClick={closeOverlay}
                    aria-label={`Close ${activeExhibit.title} exhibit`}
                  >
                    <span aria-hidden="true">✕</span>
                  </button>
                </header>

                <div className="vault-overlay__body">
                  <div className="vault-overlay__specimen-box">
                    <ExhibitSpecimenMark theme={activeExhibit.theme} />
                  </div>

                  <p className="vault-overlay__desc">{activeExhibit.description}</p>

                  <div className="vault-overlay__note">
                    <span className="vault-overlay__note-label">
                      ARCHIVE VERIFICATION
                    </span>
                    <p>{activeExhibit.evidenceNote}</p>
                  </div>

                  <div className="vault-overlay__footer">
                    <div className="vault-overlay__links">
                      <a
                        href="/projects"
                        className="vault-overlay__link"
                        onClick={(event) => {
                          closeOverlay();
                          handleInternalClick(event, '/projects');
                        }}
                      >
                        Project Library ↓
                      </a>
                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="vault-overlay__link vault-overlay__link--secondary"
                      >
                        GitHub Profile ↗
                      </a>
                    </div>

                    <div className="vault-overlay__stepper">
                      <button
                        type="button"
                        className="vault-overlay__step-btn"
                        onClick={() => {
                          const prev =
                            VAULT_EXHIBITS[
                              (activeIdx - 1 + VAULT_EXHIBITS.length) %
                                VAULT_EXHIBITS.length
                            ];
                          setDisplayedId(prev.id);
                        }}
                        aria-label="Previous exhibit"
                      >
                        ← Prev
                      </button>
                      <button
                        type="button"
                        className="vault-overlay__step-btn"
                        onClick={() => {
                          const next =
                            VAULT_EXHIBITS[(activeIdx + 1) % VAULT_EXHIBITS.length];
                          setDisplayedId(next.id);
                        }}
                        aria-label="Next exhibit"
                      >
                        Next →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 5. Community Recognition — Separate Platinum-Blue Display */}
        <div
          ref={recognitionReveal.ref}
          className={`vault-recognition reveal ${
            recognitionReveal.revealed ? 'is-visible' : ''
          }`}
          aria-labelledby="vault-community-title"
        >
          <div className="vault-recognition__rule-label">
            <span>{VAULT_RECOGNITION.label}</span>
            <span>NON-COMPETITION HONOR</span>
          </div>

          <div className="vault-recognition__plinth">
            <div className="vault-recognition__left">
              <CommunityLatticeMark />
              <div>
                <div className="vault-recognition__category">
                  {VAULT_RECOGNITION.category}
                </div>
                <ItemHeadingTag id="vault-community-title" className="vault-recognition__title">
                  {VAULT_RECOGNITION.title}
                </ItemHeadingTag>
                <p className="vault-recognition__desc">
                  {VAULT_RECOGNITION.description}
                </p>
              </div>
            </div>

            <div className="vault-recognition__right">
              <button
                type="button"
                className="vault-recognition__toggle"
                aria-expanded={communityExpanded}
                aria-controls="vault-community-detail"
                onClick={() => setCommunityExpanded((prev) => !prev)}
              >
                <span>{communityExpanded ? 'Hide community scope' : 'View community scope'}</span>
                <span aria-hidden="true">{communityExpanded ? '−' : '+'}</span>
              </button>
            </div>
          </div>

          {communityExpanded && (
            <div id="vault-community-detail" className="vault-recognition__drawer">
              <p>{VAULT_RECOGNITION.scopeNote}</p>
              <div className="vault-recognition__drawer-links">
                <a
                  href="/experience"
                  className="vault-recognition__link"
                  onClick={(event) => handleInternalClick(event, '/experience')}
                >
                  See Entry 01 in Builder&apos;s Record ↑
                </a>
                <a
                  href={VAULT_RECOGNITION.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vault-recognition__link"
                >
                  GitHub Profile ↗
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Subtle transitional fade into Section 06 Certifications */}
      <div className="vault-exit-seam" aria-hidden="true" />
    </section>
  );
}
