import { useCallback, useEffect, useRef, useState } from 'react';
import { PROFILE } from '../../data/portfolio';

interface LaptopScreenUIProps {
  compact?: boolean;
  illuminated?: boolean;
  isPrimaryHeading?: boolean;
}

/**
 * The complete Contact interface rendered directly inside the 3D laptop display
 * (and inside the non-WebGL laptop bezel fallback). No contact cards or duplicate
 * links are rendered outside the laptop screen.
 */
export function LaptopScreenUI({
  compact = false,
  illuminated = true,
  isPrimaryHeading = false,
}: LaptopScreenUIProps) {
  const HeadingTag = isPrimaryHeading ? 'h1' : 'h2';
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        const tmp = document.createElement('textarea');
        tmp.value = PROFILE.email;
        tmp.setAttribute('readonly', '');
        tmp.style.position = 'fixed';
        tmp.style.left = '-9999px';
        document.body.appendChild(tmp);
        tmp.select();
        ok = document.execCommand('copy');
        document.body.removeChild(tmp);
      } catch {
        ok = false;
      }
    }

    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 3000);
  }, []);

  return (
    <div
      className={`laptop-os ${compact ? 'laptop-os--compact' : ''} ${
        illuminated ? 'is-illuminated' : ''
      }`}
      data-testid="laptop-screen-ui"
    >
      {/* Subtle Display Glass Scan/Sheen Reflection */}
      <div className="laptop-os__glare" aria-hidden="true" />

      {/* Top Screen Header */}
      <div className="laptop-os__topbar">
        <div className="laptop-os__brand">
          <span className="laptop-os__dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="laptop-os__brand-name">RUSHIKESH.DEV</span>
        </div>

        <div className="laptop-os__status">
          <span className="laptop-os__status-dot" aria-hidden="true" />
          <span>AVAILABLE TO CONNECT</span>
        </div>
      </div>

      {/* Main Contact Body */}
      <div className="laptop-os__main">
        <div className="laptop-os__intro">
          <div className="laptop-os__eyebrow">07 / CONTACT</div>
          <HeadingTag id="contact-heading" className="laptop-os__headline">
            Let&apos;s build something meaningful.
          </HeadingTag>
          <p className="laptop-os__lead">
            Open to engineering collaborations, internships, and technical conversations.
          </p>
          <p className="laptop-os__sub">
            Reach out directly via email to connect on full-stack projects, applied AI
            research, or hackathon collaborations.
          </p>
        </div>

        <div className="laptop-os__grid">
          {/* Email Panel */}
          <div className="laptop-os__card laptop-os__card--email">
            <div className="laptop-os__card-head">
              <span className="laptop-os__label">EMAIL ADDRESS</span>
              <span
                className={`laptop-os__copied ${copied ? 'is-visible' : ''}`}
                role="status"
                aria-live="polite"
              >
                {copied ? 'EMAIL COPIED' : ''}
              </span>
            </div>

            <a href={`mailto:${PROFILE.email}`} className="laptop-os__email-link">
              {PROFILE.email}
            </a>

            <div className="laptop-os__actions">
              <a
                href={`mailto:${PROFILE.email}`}
                className="laptop-os__btn laptop-os__btn--primary"
                data-laptop-action="send-email"
              >
                <span>SEND EMAIL</span>
                <span aria-hidden="true">↗</span>
              </a>

              <button
                type="button"
                className={`laptop-os__btn laptop-os__btn--secondary ${
                  copied ? 'is-copied' : ''
                }`}
                data-laptop-action="copy-email"
                onClick={handleCopyEmail}
              >
                <span>{copied ? 'EMAIL COPIED' : 'COPY EMAIL'}</span>
              </button>
            </div>
          </div>

          {/* Social Connections */}
          <div className="laptop-os__card laptop-os__card--social">
            <span className="laptop-os__label">SOCIAL PROFILES</span>

            <div className="laptop-os__socials">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="laptop-os__social-link"
                data-laptop-action="github"
              >
                <div className="laptop-os__social-text">
                  <span className="laptop-os__social-name">GITHUB</span>
                  <span className="laptop-os__social-handle">
                    github.com/Rushikesh743-maker
                  </span>
                </div>
                <span className="laptop-os__social-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="laptop-os__social-link"
                data-laptop-action="linkedin"
              >
                <div className="laptop-os__social-text">
                  <span className="laptop-os__social-name">LINKEDIN</span>
                  <span className="laptop-os__social-handle">
                    /in/rushikesh-narke-2404bb32a
                  </span>
                </div>
                <span className="laptop-os__social-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Screen Footer */}
      <div className="laptop-os__footer">
        <span>DESIGNED &amp; BUILT BY RUSHIKESH NARKE</span>
        <span className="laptop-os__footer-env">CONNECTION DESK · v1.0</span>
      </div>
    </div>
  );
}
