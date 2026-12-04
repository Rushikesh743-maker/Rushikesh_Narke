import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import type { BreadcrumbItem } from '../../config/routes';
import { ENGINEERING_MODULES, type BlueprintModule } from '../../data/skillsBlueprint';
import { useReveal } from '../../hooks/useReveal';
import { BlueprintIcon } from '../skills/BlueprintIcons';
import { TechLogo } from '../skills/TechLogo';
import { Breadcrumbs } from '../ui/Breadcrumbs';

const LEFT_MODULES = ENGINEERING_MODULES.filter((m) => m.wing === 'left');
const RIGHT_MODULES = ENGINEERING_MODULES.filter((m) => m.wing === 'right');

const TRACE_PATHS: Record<string, string> = {
  'programming-languages': 'M 475 156 L 364 156 L 364 55 L 340 55',
  'ai-machine-learning': 'M 455 180 L 340 180',
  'computer-vision-robotics': 'M 475 204 L 364 204 L 364 305 L 340 305',
  'ai-speech-systems': 'M 525 156 L 636 156 L 636 55 L 660 55',
  'full-stack-engineering': 'M 545 180 L 660 180',
  'cs-foundations-tools': 'M 525 204 L 636 204 L 636 305 L 660 305',
};

const OVERLAY_EXIT_MS = 220;

interface SkillsSectionProps {
  isPrimaryHeading?: boolean;
  breadcrumbs?: readonly BreadcrumbItem[];
  onNavigate?: (targetPath: string) => void;
}

/**
 * Interactive Engineering Systems Blueprint with a full-blueprint blurred detail
 * overlay featuring verified technology logos, compiler-inspired module accents,
 * backdrop click dismissal, Escape support, and mobile scroll adaptation.
 */
export function SkillsSection({
  isPrimaryHeading = false,
  breadcrumbs,
  onNavigate,
}: SkillsSectionProps) {
  const { ref, revealed } = useReveal<HTMLElement>();
  const [displayedId, setDisplayedId] = useState<string | null>(null);
  const [overlayVisible, setOverlayVisible] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isCompact, setIsCompact] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 960 : false,
  );

  const HeadingTag = isPrimaryHeading ? 'h1' : 'h2';
  const ModuleHeadingTag = isPrimaryHeading ? 'h2' : 'h3';

  const closeTimerRef = useRef<number | null>(null);
  const openTimerRef = useRef<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 959px)');
    const sync = () => setIsCompact(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
      if (openTimerRef.current !== null) window.clearTimeout(openTimerRef.current);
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
      lastTriggerRef.current?.focus();
      return;
    }

    closeTimerRef.current = window.setTimeout(() => {
      setDisplayedId(null);
      closeTimerRef.current = null;
      lastTriggerRef.current?.focus();
    }, OVERLAY_EXIT_MS);
  }, [displayedId]);

  const openOverlay = (moduleId: string, triggerEl: HTMLButtonElement) => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }

    lastTriggerRef.current = triggerEl;
    setHoveredId(null);
    setDisplayedId(moduleId);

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
      if (isCompact && panelRef.current) {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const rect = panelRef.current.getBoundingClientRect();
        const navOffset = 104;
        const targetTop =
          window.scrollY +
          rect.top -
          Math.max(navOffset, (window.innerHeight + 70 - rect.height) / 2);
        window.scrollTo({
          top: Math.max(0, targetTop),
          behavior: prefersReduced ? 'auto' : 'smooth',
        });
      }
    }
  }, [isCompact, overlayVisible]);

  const activeOverlayModule =
    ENGINEERING_MODULES.find((m) => m.id === displayedId) ?? null;
  const activeInspectModule =
    ENGINEERING_MODULES.find((m) => m.id === (displayedId ?? hoveredId)) ?? null;
  const isBlurred = Boolean(displayedId) && overlayVisible;

  const renderModuleButton = (mod: BlueprintModule, sideClass: string) => {
    const isActive = (displayedId ?? hoveredId) === mod.id;
    const totalCount = mod.subgroups.reduce((sum, g) => sum + g.items.length, 0);

    return (
      <button
        type="button"
        data-module-id={mod.id}
        className={`blueprint-module ${sideClass} ${isActive ? 'is-hovered' : ''}`}
        style={{ '--mod-accent': mod.accentColor } as CSSProperties}
        aria-haspopup="dialog"
        aria-expanded={displayedId === mod.id}
        tabIndex={displayedId ? -1 : 0}
        disabled={Boolean(displayedId)}
        onClick={(e) => openOverlay(mod.id, e.currentTarget)}
        onMouseEnter={() => {
          if (!displayedId) setHoveredId(mod.id);
        }}
        onMouseLeave={() => {
          if (!displayedId) setHoveredId((prev) => (prev === mod.id ? null : prev));
        }}
      >
        <div className="blueprint-module__top">
          <span className="blueprint-module__index">{mod.index}</span>
          <span className="blueprint-module__tag">{mod.shortTag}</span>
          <span className="blueprint-module__icon">
            <BlueprintIcon id={mod.icon} />
          </span>
        </div>

        <ModuleHeadingTag className="blueprint-module__title">{mod.title}</ModuleHeadingTag>
        <p className="blueprint-module__desc">{mod.description}</p>

        <div className="blueprint-module__foot">
          <span>
            {totalCount} {totalCount === 1 ? 'item' : 'items'}
          </span>
          <span className="blueprint-module__state">Open specification ↗</span>
        </div>
      </button>
    );
  };

  return (
    <section
      id="skills"
      ref={ref}
      className={`section section--alt blueprint-section reveal ${
        revealed ? 'is-visible' : ''
      }`}
      aria-labelledby="skills-heading"
    >
      <div className="container">
        {isPrimaryHeading && breadcrumbs && onNavigate && (
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} variant="section" />
        )}

        <div className="section-header">
          <div className="section-index">03 / Technical Blueprint</div>
          <div>
            <HeadingTag id="skills-heading" className="section-title">
              Engineering systems &amp; capabilities.
            </HeadingTag>
            <p className="section-lead">
              Six connected technical modules spanning programming languages, applied AI,
              computer vision, speech pipelines, full-stack systems, and core computer
              science foundations. Click any module to open its focused specification.
            </p>
          </div>
        </div>

        <div className="blueprint-frame">
          <div
            className={`blueprint-stage-content ${isBlurred ? 'is-blurred' : ''}`}
            aria-hidden={Boolean(displayedId)}
          >
            <div className="blueprint-frame__meta">
              <span>ARCHITECTURE MAP · 06 CONNECTED MODULES</span>
              <span>
                {activeInspectModule
                  ? `TRACE // ${activeInspectModule.index} ${activeInspectModule.title.toUpperCase()}`
                  : 'READY // SELECT A MODULE NODE TO INSPECT'}
              </span>
            </div>

            {!isCompact ? (
              <div className="blueprint-schematic">
                <svg
                  className="blueprint-traces"
                  viewBox="0 0 1000 360"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  {ENGINEERING_MODULES.map((mod) => {
                    const isActive = (displayedId ?? hoveredId) === mod.id;
                    const d = TRACE_PATHS[mod.id];
                    return (
                      <g key={mod.id}>
                        <path d={d} className="blueprint-trace__base" />
                        {isActive && (
                          <path
                            d={d}
                            className="blueprint-trace__active is-selected"
                            style={{ stroke: mod.accentColor }}
                          />
                        )}
                      </g>
                    );
                  })}
                </svg>

                <div className="blueprint-wing blueprint-wing--left">
                  {LEFT_MODULES.map((mod) => (
                    <div key={mod.id} className="blueprint-slot">
                      {renderModuleButton(mod, 'blueprint-module--left')}
                    </div>
                  ))}
                </div>

                <div className="blueprint-hub-col">
                  <div
                    className="blueprint-hub"
                    style={
                      activeInspectModule
                        ? ({
                            borderColor: activeInspectModule.accentColor,
                          } as CSSProperties)
                        : undefined
                    }
                  >
                    <span className="blueprint-hub__eyebrow">SYSTEM CORE · REV 06</span>
                    <div className="blueprint-hub__title">ENGINEERING SYSTEMS</div>
                    <div className="blueprint-hub__readout">
                      {activeInspectModule
                        ? `TRACE ${activeInspectModule.index} · ${activeInspectModule.shortTag}`
                        : 'SELECT MODULE NODE'}
                    </div>
                  </div>
                </div>

                <div className="blueprint-wing blueprint-wing--right">
                  {RIGHT_MODULES.map((mod) => (
                    <div key={mod.id} className="blueprint-slot">
                      {renderModuleButton(mod, 'blueprint-module--right')}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="blueprint-vertical">
                <div className="blueprint-hub blueprint-hub--compact">
                  <span className="blueprint-hub__eyebrow">SYSTEM CORE · 06 MODULES</span>
                  <div className="blueprint-hub__title">ENGINEERING SYSTEMS</div>
                </div>

                <div className="blueprint-rail">
                  {ENGINEERING_MODULES.map((mod) => {
                    const isActive = (displayedId ?? hoveredId) === mod.id;
                    return (
                      <div
                        key={mod.id}
                        className={`blueprint-rail-item ${isActive ? 'is-selected' : ''}`}
                        style={{ '--mod-accent': mod.accentColor } as CSSProperties}
                      >
                        {renderModuleButton(mod, 'blueprint-module--compact')}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {activeOverlayModule && (
            <div
              className={`blueprint-overlay ${overlayVisible ? 'is-open' : 'is-closing'}`}
              role="dialog"
              aria-modal="true"
              aria-labelledby="blueprint-overlay-title"
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  closeOverlay();
                }
              }}
            >
              <div
                ref={panelRef}
                className="blueprint-overlay__panel"
                style={
                  { '--mod-accent': activeOverlayModule.accentColor } as CSSProperties
                }
                onClick={(e) => e.stopPropagation()}
              >
                <div className="blueprint-overlay__accent-bar" aria-hidden="true" />

                <header className="blueprint-overlay__header">
                  <div className="blueprint-overlay__meta-wrap">
                    <div className="blueprint-overlay__kicker-row">
                      <span className="blueprint-overlay__trace-decor" aria-hidden="true">
                        <span className="blueprint-overlay__trace-dot" />
                        <span className="blueprint-overlay__trace-line" />
                      </span>
                      <span className="blueprint-overlay__kicker">
                        MODULE {activeOverlayModule.index} · {activeOverlayModule.shortTag}
                      </span>
                    </div>

                    <div className="blueprint-overlay__title-row">
                      <span className="blueprint-overlay__icon">
                        <BlueprintIcon id={activeOverlayModule.icon} />
                      </span>
                      <ModuleHeadingTag
                        id="blueprint-overlay-title"
                        className="blueprint-overlay__title"
                      >
                        {activeOverlayModule.title}
                      </ModuleHeadingTag>
                    </div>

                    <p className="blueprint-overlay__desc">
                      {activeOverlayModule.description}
                    </p>
                  </div>

                  <button
                    ref={closeBtnRef}
                    type="button"
                    className="blueprint-overlay__close"
                    onClick={closeOverlay}
                    aria-label={`Close ${activeOverlayModule.title} specification`}
                  >
                    <span aria-hidden="true">✕</span>
                  </button>
                </header>

                <div className="blueprint-overlay__body">
                  {activeOverlayModule.subgroups.map((subgroup) => (
                    <div key={subgroup.label} className="blueprint-overlay__group">
                      <div className="blueprint-overlay__group-head">
                        <span className="blueprint-overlay__group-label">
                          {subgroup.label}
                        </span>
                        <span className="blueprint-overlay__group-count">
                          {String(subgroup.items.length).padStart(2, '0')} ITEMS
                        </span>
                      </div>

                      <ul className="blueprint-logo-grid">
                        {subgroup.items.map((item) => (
                          <li key={item.name} className="blueprint-logo-item">
                            <TechLogo
                              id={item.logoId}
                              accentColor={activeOverlayModule.accentColor}
                            />
                            <span className="blueprint-logo__name">{item.name}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
