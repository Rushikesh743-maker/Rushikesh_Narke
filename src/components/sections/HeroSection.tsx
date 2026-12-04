import { lazy, Suspense, type MouseEvent, useCallback, useEffect, useRef, useState } from 'react';
import { PROFILE } from '../../data/portfolio';
import { GreetingSpeechBubble } from '../ui/GreetingSpeechBubble';

const LazyHeroCanvas = lazy(() => import('../scene/HeroCanvas'));

interface HeroSectionProps {
  isPrimaryHeading?: boolean;
  onNavigate?: (targetPath: string) => void;
}

/**
 * Hero section pairing editorial typography on the left with the code-split 3D
 * claymation living room stage on the right (stacking cleanly on mobile).
 */
export function HeroSection({
  isPrimaryHeading = true,
  onNavigate,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [heroInView, setHeroInView] = useState(true);
  const [bubbleVisible, setBubbleVisible] = useState(false);
  const [bubbleMessage, setBubbleMessage] = useState('');
  const bubbleAnchorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setHeroInView(entry.isIntersecting);
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleGreetingChange = useCallback((visible: boolean, message: string) => {
    setBubbleMessage(message);
    setBubbleVisible(visible);
  }, []);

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

  const TitleTag = isPrimaryHeading ? 'h1' : 'p';

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="hero"
      aria-label="Hero showcase"
    >
      <div className="hero__content">
        <div className="hero__copy">
          <div className="hero__eyebrow">
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            <span>
              {PROFILE.degree} · {PROFILE.institution} ({PROFILE.graduationSpan})
            </span>
          </div>

          <TitleTag className="hero__title">{PROFILE.name}</TitleTag>

          <p className="hero__subtitle">{PROFILE.headline}</p>

          <div className="hero__actions">
            <a
              href="/projects"
              className="btn btn--primary"
              onClick={(event) => handleInternalClick(event, '/projects')}
            >
              <span>Explore Featured Work</span>
              <span aria-hidden="true">↓</span>
            </a>
            <a
              href="/contact"
              className="btn btn--ghost"
              onClick={(event) => handleInternalClick(event, '/contact')}
            >
              <span>Get in Touch</span>
            </a>
          </div>

          <div className="hero__meta-row">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-link"
            >
              <span>GitHub</span>
              <span aria-hidden="true">↗</span>
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-link"
            >
              <span>LinkedIn</span>
              <span aria-hidden="true">↗</span>
            </a>
            <span aria-hidden="true">·</span>
            <span>Microsoft Ambassador</span>
          </div>
        </div>
      </div>

      {/* Preserves Milestone 1 & 2 interactive 3D living-room stage; lazy-loaded & pauses when offscreen */}
      <div className="hero__stage">
        <Suspense fallback={<div className="hero__stage-fallback" aria-hidden="true" />}>
          <LazyHeroCanvas
            heroInView={heroInView}
            onGreetingChange={handleGreetingChange}
            bubbleAnchorRef={bubbleAnchorRef}
          />
        </Suspense>

        <div className="hero__scrim" aria-hidden="true" />

        <GreetingSpeechBubble
          ref={bubbleAnchorRef}
          visible={bubbleVisible}
          message={bubbleMessage}
        />

        <div className="hero__scene-hint" aria-hidden="true">
          Click the developer to say hello
        </div>
      </div>
    </section>
  );
}
