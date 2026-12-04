import { type MouseEvent, useState } from 'react';
import type { BreadcrumbItem } from '../../config/routes';
import { ABOUT_DRIVERS, ABOUT_HIGHLIGHTS } from '../../data/portfolio';
import { useCountUp } from '../../hooks/useCountUp';
import { useReveal } from '../../hooks/useReveal';
import { Breadcrumbs } from '../ui/Breadcrumbs';

/**
 * Minimal stroke icon matching fine editorial typography weight.
 */
function DownArrowIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 5v14" />
      <path d="m19 12-7 7-7-7" />
    </svg>
  );
}

interface AboutSectionProps {
  isPrimaryHeading?: boolean;
  breadcrumbs?: readonly BreadcrumbItem[];
  onNavigate?: (targetPath: string) => void;
}

/**
 * Cinematic editorial About section combining an oversized typographic manifesto,
 * split-screen approved 3D character studio portrait & personal narrative,
 * non-card editorial pillars ("WHAT DRIVES ME"), and count-up hackathon highlights.
 */
export function AboutSection({
  isPrimaryHeading = false,
  breadcrumbs,
  onNavigate,
}: AboutSectionProps) {
  const openerReveal = useReveal<HTMLDivElement>();
  const splitReveal = useReveal<HTMLDivElement>();
  const drivesReveal = useReveal<HTMLDivElement>();
  const highlightsReveal = useReveal<HTMLDivElement>();

  const hackathonCount = useCountUp(15, highlightsReveal.revealed, 850);
  const [activeHighlight, setActiveHighlight] = useState<string | null>(null);

  const SectionHeadingTag = isPrimaryHeading ? 'h1' : 'h2';
  const SubHeadingTag = isPrimaryHeading ? 'h2' : 'h3';
  const PillarHeadingTag = isPrimaryHeading ? 'h3' : 'h4';

  const handleRouteLink = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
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
      id="about"
      className="section about-cinematic"
      aria-labelledby="about-heading"
    >
      {/* Subtle atmospheric seam bridging the Hero living room into Graphite/Platinum UI */}
      <div className="about-transition-seam" aria-hidden="true" />
      <div className="about-ambient-wash" aria-hidden="true" />

      <div className="container">
        {isPrimaryHeading && breadcrumbs && onNavigate && (
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} variant="section" />
        )}

        {/* 1. Opening Editorial Statement */}
        <div
          ref={openerReveal.ref}
          className={`about-opener reveal ${openerReveal.revealed ? 'is-visible' : ''}`}
        >
          <div className="about-opener__eyebrow">A LITTLE ABOUT ME / 01</div>

          <SectionHeadingTag id="about-heading" className="about-opener__heading">
            <span className="about-opener__line about-opener__line--secondary">
              I DON&apos;T JUST WRITE CODE.
            </span>
            <span className="about-opener__line about-opener__line--primary">
              I BUILD THINGS THAT MATTER.
            </span>
          </SectionHeadingTag>

          <div className="about-opener__footer">
            <p className="about-opener__supporting">
              Computer Engineering student. Developer. Hackathon enthusiast. Always building
              something new.
            </p>

            <a
              href="#about-story"
              className="about-scroll-cue"
              aria-label="Scroll to personal introduction"
            >
              <span className="about-scroll-cue__line" aria-hidden="true" />
              <DownArrowIcon />
              <span>Story</span>
            </a>
          </div>
        </div>

        {/* 2. Personal Introduction — Split-Screen Storytelling */}
        <div
          id="about-story"
          ref={splitReveal.ref}
          className={`about-split reveal ${splitReveal.revealed ? 'is-visible' : ''}`}
        >
          <div className="about-portrait-wrap">
            <div className="about-portrait-frame">
              <div className="about-portrait-canvas">
                <div className="about-portrait-halo" aria-hidden="true" />
                <div className="about-portrait-meta">
                  <span>NMIET · 2024–2028</span>
                  <span>B.E. COMPUTER ENG.</span>
                </div>
                <picture>
                  <source srcSet="/images/developer-about-portrait.webp" type="image/webp" />
                  <img
                    src="/images/developer-about-portrait.png"
                    alt="3D claymation studio portrait of Rushikesh Ashruba Narke waving hello while seated with his laptop"
                    className="about-portrait-img"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>
            </div>
          </div>

          <div className="about-story">
            <SubHeadingTag className="about-story__heading">Hey, I&apos;m Rushikesh.</SubHeadingTag>

            <div className="about-story__paragraphs">
              <p>
                I&apos;m a Computer Engineering student at NMIET who enjoys turning ideas into{' '}
                <em className="about-emphasis">practical software</em>.
              </p>

              <p>
                I work across full-stack development, Java, AI-driven applications and
                problem-solving. I enjoy taking an idea{' '}
                <em className="about-emphasis">from concept to implementation</em>,
                understanding how things work under the hood, and building solutions that{' '}
                <em className="about-emphasis">people can actually use</em>.
              </p>

              <p>
                Hackathons and personal projects have given me opportunities to experiment,
                collaborate, solve problems and{' '}
                <em className="about-emphasis">continuously improve</em> as a developer.
              </p>

              <p className="about-story__closing">
                I&apos;m always curious about what I can build next.{' '}
                <a
                  href="/projects"
                  className="about-story__crosslink"
                  onClick={(event) => handleRouteLink(event, '/projects')}
                >
                  Browse 10 volumes in the Project Library →
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* 3. Editorial Pillars — WHAT DRIVES ME (Unboxed Stepped Triptych) */}
        <div
          ref={drivesReveal.ref}
          className={`about-drives reveal ${drivesReveal.revealed ? 'is-visible' : ''}`}
        >
          <div className="about-subband-header">
            <span className="about-subband-kicker">ETHOS / 02</span>
            <SubHeadingTag className="about-subband-title">WHAT DRIVES ME</SubHeadingTag>
          </div>

          <div className="drives-grid">
            {ABOUT_DRIVERS.map((item, idx) => (
              <article
                key={item.id}
                className={`drive-pillar drive-pillar--${idx + 1}`}
                style={{ '--stagger': `${idx * 90}ms` } as React.CSSProperties}
              >
                <div className="drive-pillar__meta">
                  <span className="drive-pillar__index">{item.index}</span>
                  <span className="drive-pillar__rule" aria-hidden="true" />
                </div>
                <PillarHeadingTag className="drive-pillar__title">{item.title}</PillarHeadingTag>
                <p className="drive-pillar__statement">{item.statement}</p>
              </article>
            ))}
          </div>
        </div>

        {/* 4. Interactive Editorial Highlights */}
        <div
          ref={highlightsReveal.ref}
          className={`about-highlights reveal ${highlightsReveal.revealed ? 'is-visible' : ''}`}
        >
          <div className="about-highlights__stat-col">
            <div className="about-subband-kicker">VERIFIED HIGHLIGHTS / 03</div>
            <div
              className="highlights-counter"
              aria-label="15 plus hackathon participations"
            >
              <span className="highlights-counter__num">{hackathonCount}</span>
              <span className="highlights-counter__plus">+</span>
            </div>
            <p className="highlights-counter__label">Hackathon participations</p>
            <p className="highlights-counter__note">
              Rapidly prototyping and pitching applied software systems across competitive
              engineering sprints.{' '}
              <a
                href="/achievements"
                className="about-story__crosslink"
                onClick={(event) => handleRouteLink(event, '/achievements')}
              >
                Enter the Achievement Vault →
              </a>
            </p>
          </div>

          <div className="about-highlights__list-col" role="list">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const isSelected = activeHighlight === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="listitem"
                  className={`highlight-row ${isSelected ? 'highlight-row--active' : ''}`}
                  onMouseEnter={() => setActiveHighlight(item.id)}
                  onMouseLeave={() => setActiveHighlight(null)}
                  onFocus={() => setActiveHighlight(item.id)}
                  onBlur={() => setActiveHighlight(null)}
                  onClick={() =>
                    setActiveHighlight((prev) => (prev === item.id ? null : item.id))
                  }
                >
                  <span className="highlight-row__idx">0{idx + 1}</span>
                  <span className="highlight-row__title">{item.title}</span>
                  <span className="highlight-row__meta">
                    <span>{item.year}</span>
                    <span className="highlight-row__badge">{item.status}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
