import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { BreadcrumbItem } from '../../config/routes';
import {
  CERTIFICATE_ASSET_DIR,
  CERTIFICATE_CATEGORIES,
  CREDENTIAL_ENTRIES,
  CREDENTIAL_WALL_INTRO,
  GALLERY_FRAME_CAPACITY,
  resolveCertificateMedia,
  type CertificateCategoryFilter,
  type CredentialEntry,
} from '../../data/credentialWall';
import { Breadcrumbs } from '../ui/Breadcrumbs';

interface CertificationsSectionProps {
  isPrimaryHeading?: boolean;
  breadcrumbs?: readonly BreadcrumbItem[];
  onNavigate?: (targetPath: string) => void;
}

/**
 * 06 / THE CREDENTIAL WALL
 * Architectural salon gallery displaying all 12 real credentials with
 * category filtering, uncropped previews, and single-frame lightbox inspection.
 */
export function CertificationsSection({
  isPrimaryHeading = false,
  breadcrumbs,
  onNavigate,
}: CertificationsSectionProps) {
  const HeadingTag = isPrimaryHeading ? 'h1' : 'h2';
  const CardHeadingTag = isPrimaryHeading ? 'h2' : 'h3';
  const [selectedCategory, setSelectedCategory] =
    useState<CertificateCategoryFilter>('All');
  const [activeEntryId, setActiveEntryId] = useState<string | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const visibleEntries = useMemo<readonly CredentialEntry[]>(() => {
    if (selectedCategory === 'All') return CREDENTIAL_ENTRIES;
    return CREDENTIAL_ENTRIES.filter((entry) => entry.category === selectedCategory);
  }, [selectedCategory]);

  const activeEntry: CredentialEntry | null = useMemo(() => {
    if (!activeEntryId) return null;
    return CREDENTIAL_ENTRIES.find((entry) => entry.id === activeEntryId) ?? null;
  }, [activeEntryId]);

  const activeIndexInAll = useMemo(() => {
    if (!activeEntry) return -1;
    return CREDENTIAL_ENTRIES.findIndex((entry) => entry.id === activeEntry.id);
  }, [activeEntry]);

  const mediaById = useMemo(() => {
    const entries = CREDENTIAL_ENTRIES.map((entry) => [
      entry.id,
      resolveCertificateMedia(entry),
    ] as const);
    return Object.fromEntries(entries);
  }, []);

  const markFailed = useCallback((id: string) => {
    setFailedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  const closeLightbox = useCallback(() => {
    setActiveEntryId(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus({ preventScroll: true });
    });
  }, []);

  const openLightbox = useCallback((id: string, button: HTMLButtonElement | null) => {
    lastTriggerRef.current = button;
    setActiveEntryId(id);
  }, []);

  useEffect(() => {
    if (!activeEntryId) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    }, 20);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
        return;
      }

      if (event.key !== 'Tab') return;
      const dialog = document.querySelector('.cred-lightbox');
      if (!dialog) return;
      const focusable = dialog.querySelectorAll<HTMLElement>(
        'button, a[href], [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeEntryId, closeLightbox]);

  const activeMedia = activeEntry ? mediaById[activeEntry.id] : null;
  const activeHasRealImage =
    Boolean(activeEntry && activeMedia?.fullSrc && !failedIds[activeEntry.id]);

  return (
    <section
      id="certifications"
      className="section cred-section"
      aria-labelledby="certifications-heading"
    >
      <div className={`cred-wall__stage ${activeEntry ? 'is-blurred' : ''}`}>
        <div className="cred-wall__lights" aria-hidden="true" />

        <div className="container cred-container">
          {isPrimaryHeading && breadcrumbs && onNavigate && (
            <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} variant="section" />
          )}

          {/* Editorial Header */}
          <header className="cred-header">
            <div className="cred-header__bar">
              <span className="cred-header__index">{CREDENTIAL_WALL_INTRO.index}</span>
              <span className="cred-header__tag">{CREDENTIAL_WALL_INTRO.galleryTag}</span>
            </div>

            <div className="cred-header__main">
              <HeadingTag id="certifications-heading" className="cred-header__headline">
                {CREDENTIAL_WALL_INTRO.headline}
              </HeadingTag>
              <p className="cred-header__subtitle">{CREDENTIAL_WALL_INTRO.subtitle}</p>
            </div>

            <div className="cred-header__ledger" aria-label="Credential wall inventory">
              <span>{String(CREDENTIAL_ENTRIES.length).padStart(2, '0')} CREDENTIALS COMPLETED</span>
              <span>{String(GALLERY_FRAME_CAPACITY).padStart(2, '0')} EXHIBITION FRAMES</span>
              <span>SHOWING {String(visibleEntries.length).padStart(2, '0')}</span>
              <span>ASSET PATH: {CERTIFICATE_ASSET_DIR}/</span>
            </div>

            {/* Minimal Category Filter Bar */}
            <div
              className="cred-filters"
              role="tablist"
              aria-label="Filter credentials by category"
            >
              {CERTIFICATE_CATEGORIES.map((category) => {
                const count =
                  category === 'All'
                    ? CREDENTIAL_ENTRIES.length
                    : CREDENTIAL_ENTRIES.filter((c) => c.category === category).length;
                const isSelected = selectedCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`cred-filter-btn ${isSelected ? 'is-active' : ''}`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    <span>{category}</span>
                    <span className="cred-filter-btn__count">{count}</span>
                  </button>
                );
              })}
            </div>
          </header>

          {/* Architectural Hanging Salon Wall Grid (4 × 3 Desktop) */}
          <div className="cred-wall" role="region" aria-label="Certificate exhibition frames">
            {visibleEntries.map((entry) => {
              const media = mediaById[entry.id];
              const hasImage = Boolean(media?.previewSrc && !failedIds[entry.id]);

              return (
                <button
                  key={entry.id}
                  type="button"
                  data-credential-id={entry.id}
                  data-category={entry.category}
                  data-has-image={hasImage ? 'true' : 'false'}
                  className={`cred-frame cred-frame--ratio-${entry.proportions}${
                    hasImage ? ' has-photo' : ' is-empty'
                  }`}
                  aria-label={`Inspect ${entry.issuer} — ${entry.title}`}
                  onClick={(event) => openLightbox(entry.id, event.currentTarget)}
                >
                  <span className="cred-frame__spotlight" aria-hidden="true" />

                  <div className="cred-frame__bezel">
                    <div className="cred-frame__mat">
                      <div className="cred-frame__viewport">
                        {hasImage && media?.previewSrc ? (
                          <img
                            src={media.previewSrc}
                            alt={`${entry.issuer} certificate awarded to Rushikesh Narke for ${entry.title} (${entry.category})`}
                            loading="lazy"
                            decoding="async"
                            className="cred-frame__img"
                            onError={() => markFailed(entry.id)}
                          />
                        ) : (
                          <div className="cred-frame__empty">
                            <span className="cred-frame__empty-status">UNAVAILABLE</span>
                            <span className="cred-frame__empty-issuer">{entry.issuer}</span>
                            <span className="cred-frame__empty-title">{entry.title}</span>
                          </div>
                        )}
                      </div>
                      <span className="cred-frame__glass" aria-hidden="true" />
                    </div>
                  </div>

                  <div className="cred-frame__plaque">
                    <div className="cred-frame__plaque-top">
                      <span className="cred-frame__code">{entry.frameCode}</span>
                      <span className="cred-frame__track">{entry.category}</span>
                    </div>
                    <div className="cred-frame__issuer">{entry.issuer}</div>
                    <CardHeadingTag className="cred-frame__title">{entry.title}</CardHeadingTag>
                    <div className="cred-frame__hover-cue">
                      <span>Inspect Certificate</span>
                      <span aria-hidden="true">↗</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Single-Frame Certificate Lightbox Modal (no Previous/Next controls) */}
      {activeEntry &&
        createPortal(
          <div
            className="cred-lightbox"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cred-lightbox-title"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                closeLightbox();
              }
            }}
          >
            <div
              className="cred-lightbox__stage-wrap"
              onClick={(event) => {
                if (event.target === event.currentTarget) {
                  closeLightbox();
                }
              }}
            >
              <div
                className="cred-lightbox__panel"
                onClick={(event) => event.stopPropagation()}
              >
                {/* Top Exhibition Header */}
                <div className="cred-lightbox__header">
                  <div className="cred-lightbox__meta">
                    <div className="cred-lightbox__eyebrow">
                      <span className="cred-lightbox__count">
                        {String(Math.max(1, activeIndexInAll + 1)).padStart(2, '0')} /{' '}
                        {String(CREDENTIAL_ENTRIES.length).padStart(2, '0')}
                      </span>
                      <span className="cred-lightbox__code">{activeEntry.frameCode}</span>
                      <span className="cred-lightbox__track">{activeEntry.category}</span>
                      {activeEntry.credentialType && (
                        <span className="cred-lightbox__type">{activeEntry.credentialType}</span>
                      )}
                    </div>
                    <div className="cred-lightbox__issuer">{activeEntry.issuer}</div>
                    <CardHeadingTag id="cred-lightbox-title" className="cred-lightbox__title">
                      {activeEntry.title}
                    </CardHeadingTag>
                  </div>

                  <button
                    ref={closeButtonRef}
                    type="button"
                    className="cred-lightbox__close"
                    aria-label="Close certificate lightbox"
                    onClick={closeLightbox}
                  >
                    ✕
                  </button>
                </div>

                {/* High-Resolution Certificate Stage */}
                <div className="cred-lightbox__center">
                  <div className="cred-lightbox__frame">
                    <div className="cred-lightbox__mat">
                      {activeHasRealImage && activeMedia?.fullSrc ? (
                        <img
                          src={activeMedia.fullSrc}
                          alt={`${activeEntry.issuer} full certificate awarded to Rushikesh Narke for ${activeEntry.title} (${activeEntry.category})`}
                          decoding="async"
                          className="cred-lightbox__img"
                          onError={() => markFailed(activeEntry.id)}
                        />
                      ) : (
                        <div className="cred-lightbox__empty">
                          <span className="cred-lightbox__empty-badge">
                            CERTIFICATE IMAGE UNAVAILABLE
                          </span>
                          <span className="cred-lightbox__empty-issuer">
                            {activeEntry.issuer}
                          </span>
                          <p className="cred-lightbox__empty-title">{activeEntry.title}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Verified Metadata & Verification Action Footer */}
                <div className="cred-lightbox__footer">
                  <div className="cred-lightbox__details">
                    {activeEntry.issueDate && (
                      <span className="cred-lightbox__detail-item">
                        <strong>Issued:</strong> {activeEntry.issueDate}
                      </span>
                    )}
                    {activeEntry.credentialId && (
                      <span className="cred-lightbox__detail-item">
                        <strong>ID:</strong> {activeEntry.credentialId}
                      </span>
                    )}
                    {activeEntry.skills && activeEntry.skills.length > 0 && (
                      <span className="cred-lightbox__detail-item">
                        <strong>Covered:</strong> {activeEntry.skills.join(' · ')}
                      </span>
                    )}
                  </div>

                  {activeEntry.verificationUrl && (
                    <a
                      href={activeEntry.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cred-lightbox__verify-btn"
                    >
                      Verify Credential ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
