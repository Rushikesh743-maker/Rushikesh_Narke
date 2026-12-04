import type { CSSProperties, MouseEvent } from 'react';
import type { BreadcrumbItem } from '../../config/routes';
import { PROFILE } from '../../data/portfolio';
import { useCountUp } from '../../hooks/useCountUp';
import { useReveal } from '../../hooks/useReveal';
import { Breadcrumbs } from '../ui/Breadcrumbs';

const VERIFIED_FINALISTS = [
  {
    name: 'Hack4Access 2025',
    focus: 'Accessibility Software Hackathon',
    status: 'Finalist',
  },
  {
    name: 'LaserHacks 2025',
    focus: 'Competitive Builder Hackathon',
    status: 'Finalist',
  },
  {
    name: 'E-Tech Hacks 2025',
    focus: 'Emerging Technology Hackathon',
    status: 'Finalist',
  },
  {
    name: 'KPIT Sparkle 2026',
    focus: 'National Engineering & Mobility Challenge',
    status: 'Finalist',
  },
] as const;

function CommunityMotif() {
  return (
    <svg
      className="record-motif record-motif--community"
      viewBox="0 0 64 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="20" r="4" />
      <circle cx="34" cy="10" r="4" />
      <circle cx="34" cy="30" r="4" />
      <circle cx="54" cy="20" r="3.5" />
      <path d="M15.6 18.2 30.3 11.6" />
      <path d="M15.6 21.8 30.3 28.4" />
      <path d="M37.7 11.7 50.6 18.4" />
      <path d="M37.7 28.3 50.6 21.6" />
    </svg>
  );
}

function AcademicMotif() {
  return (
    <svg
      className="record-motif record-motif--academic"
      viewBox="0 0 56 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="6" y="7" width="18" height="26" rx="2" />
      <rect x="28" y="7" width="22" height="12" rx="2" />
      <rect x="28" y="23" width="22" height="10" rx="2" />
      <path d="M11 14h8M11 19h8M11 24h5" />
    </svg>
  );
}

interface ExperienceSectionProps {
  isPrimaryHeading?: boolean;
  breadcrumbs?: readonly BreadcrumbItem[];
  onNavigate?: (targetPath: string) => void;
}

/**
 * Editorial Experience Exhibition — "THE BUILDER'S RECORD"
 * Highlights three distinct dimensions (Community Leadership, Hackathon Execution
 * centerpiece, and Academic Foundations) with varied asymmetric treatments.
 */
export function ExperienceSection({
  isPrimaryHeading = false,
  breadcrumbs,
  onNavigate,
}: ExperienceSectionProps) {
  const leadershipReveal = useReveal<HTMLElement>();
  const centerpieceReveal = useReveal<HTMLElement>();
  const academicReveal = useReveal<HTMLElement>();

  const hackathonCount = useCountUp(15, centerpieceReveal.revealed, 760);

  const HeadingTag = isPrimaryHeading ? 'h1' : 'h2';
  const EntryHeadingTag = isPrimaryHeading ? 'h2' : 'h3';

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
      id="experience"
      className="section record-section"
      aria-labelledby="experience-heading"
    >
      <div className="container">
        {isPrimaryHeading && breadcrumbs && onNavigate && (
          <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} variant="section" />
        )}

        {/* Opening Editorial Composition */}
        <header className="record-opener">
          <div className="record-opener__top">
            <span className="section-index">04 / THE BUILDER&apos;S RECORD</span>
            <span className="record-opener__mantra">
              BUILDER · COMPETITOR · COMMUNITY LEADER
            </span>
          </div>

          <HeadingTag id="experience-heading" className="record-opener__title">
            Not just learning technology.
            <span className="record-opener__title-sub">Putting it to work.</span>
          </HeadingTag>

          <p className="record-opener__lead">
            Leadership, engineering under pressure, and the academic foundations behind
            the work.
          </p>

          <div className="record-spectrum" aria-hidden="true">
            <span className="record-spectrum__seg record-spectrum__seg--blue" />
            <span className="record-spectrum__seg record-spectrum__seg--amber" />
            <span className="record-spectrum__seg record-spectrum__seg--sage" />
          </div>
        </header>

        <div className="record-stack">
          {/* Entry 01 — Community Leadership */}
          <article
            ref={leadershipReveal.ref}
            className={`record-entry record-entry--leadership reveal ${
              leadershipReveal.revealed ? 'is-visible' : ''
            }`}
            aria-labelledby="record-role-community"
          >
            <div className="record-leadership__rail">
              <span className="record-num record-num--blue" aria-hidden="true">
                01
              </span>
              <CommunityMotif />
              <div className="record-status-pill">Active Role</div>
            </div>

            <div className="record-leadership__main">
              <div className="record-eyebrow-row">
                <span className="record-category record-category--blue">
                  COMMUNITY / LEADERSHIP
                </span>
                <span className="record-org">Student Developer Community</span>
              </div>

              <EntryHeadingTag id="record-role-community" className="record-role">
                Microsoft Ambassador
              </EntryHeadingTag>

              <p className="record-summary">
                Representing student developer initiatives, sharing technical learning
                resources, and encouraging collaborative project building on campus.
              </p>

              <ul className="record-bullets record-bullets--blue">
                <li>
                  Advocate for modern cloud, AI, and developer tooling workflows among
                  peers.
                </li>
                <li>
                  Support peer builders preparing ideas for technical showcases and
                  hackathons.
                </li>
              </ul>
            </div>
          </article>

          {/* Entry 02 — Visual Centerpiece: Hackathon Engineering */}
          <article
            ref={centerpieceReveal.ref}
            className={`record-entry record-entry--centerpiece reveal ${
              centerpieceReveal.revealed ? 'is-visible' : ''
            }`}
            aria-labelledby="record-role-hackathon"
          >
            <div className="record-centerpiece__grid">
              {/* Left Monumental Metric Specimen */}
              <div className="record-centerpiece__metric-col">
                <div className="record-centerpiece__eyebrow-bar">
                  <span className="record-num-inline">02</span>
                  <span className="record-category record-category--amber">
                    BUILD / COMPETE
                  </span>
                </div>

                <div className="record-stat-hero">
                  <div className="record-stat-hero__value" aria-label="15 plus">
                    {hackathonCount}
                    <span className="record-stat-hero__plus">+</span>
                  </div>
                  <div className="record-stat-hero__label">
                    HACKATHON PARTICIPATIONS
                  </div>
                </div>

                <p className="record-stat-hero__note">
                  Rapid full-stack &amp; AI prototyping sprints (2025 – 2026), including
                  four verified finalist competition finishes.
                </p>

                <div className="record-centerpiece__actions">
                  <a
                    href="/projects"
                    className="record-link"
                    onClick={(event) => handleInternalClick(event, '/projects')}
                  >
                    Explore built volumes in Project Library{' '}
                    <span aria-hidden="true">↓</span>
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="record-link record-link--subtle"
                  >
                    GitHub <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>

              {/* Right Exhibition Narrative & Finalist Strip */}
              <div className="record-centerpiece__body-col">
                <div className="record-centerpiece__meta-top">
                  <span className="record-org">
                    15+ Hackathons &amp; Innovation Challenges
                  </span>
                  <span className="record-period">2025 – 2026</span>
                </div>

                <EntryHeadingTag id="record-role-hackathon" className="record-role record-role--lg">
                  Software Developer &amp; Team Finalist
                </EntryHeadingTag>

                <p className="record-summary">
                  Architected, implemented, and pitched full-stack and AI prototypes under
                  tight hackathon deadlines across security, accessibility, healthcare,
                  and mobility.
                </p>

                <ul className="record-bullets record-bullets--amber">
                  <li>
                    Reached finalist rounds across Hack4Access 2025, LaserHacks 2025,
                    E-Tech Hacks 2025, and KPIT Sparkle 2026.
                  </li>
                  <li>
                    Owned end-to-end delivery from problem framing and APIs to interactive
                    React frontends.
                  </li>
                </ul>

                <div className="record-finalists">
                  <div className="record-finalists__head">
                    <span>VERIFIED FINALIST SELECTIONS</span>
                    <span>04 OF 15+ HACKATHONS</span>
                  </div>

                  <ul className="record-finalists__grid">
                    {VERIFIED_FINALISTS.map((comp, idx) => (
                      <li
                        key={comp.name}
                        className="record-finalist-plaque"
                        style={{ '--stagger': idx } as CSSProperties}
                      >
                        <span className="record-finalist-plaque__badge">
                          {comp.status}
                        </span>
                        <span className="record-finalist-plaque__name">{comp.name}</span>
                        <span className="record-finalist-plaque__focus">{comp.focus}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>

          {/* Entry 03 — Academic Foundations */}
          <article
            ref={academicReveal.ref}
            className={`record-entry record-entry--academic reveal ${
              academicReveal.revealed ? 'is-visible' : ''
            }`}
            aria-labelledby="record-role-academic"
          >
            <div className="record-academic__id-col">
              <span className="record-num record-num--sage" aria-hidden="true">
                03
              </span>
              <AcademicMotif />
              <div className="record-academic__period">
                <span className="record-period">2024 – 2028</span>
                <span className="record-status-text">In Progress · Undergraduate</span>
              </div>
            </div>

            <div className="record-academic__main">
              <div className="record-eyebrow-row">
                <span className="record-category record-category--sage">
                  FOUNDATIONS / EDUCATION
                </span>
                <span className="record-org">
                  Nutan Maharashtra Institute of Engineering and Technology (NMIET)
                </span>
              </div>

              <EntryHeadingTag id="record-role-academic" className="record-role">
                B.E. Computer Engineering Undergraduate
              </EntryHeadingTag>

              <p className="record-summary">
                Pursuing undergraduate studies in Computer Engineering while
                strengthening fundamentals in Java, DSA, OOP, databases, and full-stack
                software engineering.
              </p>

              <ul className="record-bullets record-bullets--sage">
                <li>
                  Applying classroom CS principles in systems-oriented side projects and
                  team builds.
                </li>
                <li>
                  Focused on software engineering craftsmanship and practical AI
                  integration.
                </li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
