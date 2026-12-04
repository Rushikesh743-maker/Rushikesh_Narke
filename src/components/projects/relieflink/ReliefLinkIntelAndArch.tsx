import { useMemo, useState } from 'react';
import {
  calculatePriorityBreakdown,
  evaluateNgoMatches,
  RELIEFLINK_ARCHITECTURE_TIERS,
  type ReliefCategory,
} from '../../../data/reliefLinkExperience';

interface ReliefLinkIntelAndArchProps {
  HeadingTag: 'h2' | 'h3';
}

/**
 * Sections 09, 10 & 11:
 * - Standalone Priority Scoring & Haversine NGO Matching Logic
 * - Offline Resilience Queue Lifecycle (Browser localStorage)
 * - Verified Frontend / Mapping / Client Integrations Architecture
 */
export function ReliefLinkIntelAndArch({ HeadingTag }: ReliefLinkIntelAndArchProps) {
  // Standalone Priority Inputs
  const [prioCat, setPrioCat] = useState<ReliefCategory>('Medical');
  const [prioAgeMin, setPrioAgeMin] = useState<number>(36);
  const [prioNearby, setPrioNearby] = useState<number>(4);

  // Standalone NGO Matcher Inputs
  const [matchCat, setMatchCat] = useState<ReliefCategory>('Medical');

  // Offline Queue Demo State
  const [networkOnline, setNetworkOnline] = useState<boolean>(false);
  const [queuedCount, setQueuedCount] = useState<number>(2);
  const [offlineBanner, setOfflineBanner] = useState<string>(
    'Offline simulation active: new submissions are appended to browser localStorage until connectivity returns.',
  );

  const priorityResult = useMemo(
    () => calculatePriorityBreakdown(prioCat, prioAgeMin, prioNearby),
    [prioCat, prioAgeMin, prioNearby],
  );

  const ngoEvaluations = useMemo(
    () => evaluateNgoMatches(19.082, 72.881, matchCat, 12),
    [matchCat],
  );

  return (
    <>
      {/* SECTION 09: INTELLIGENCE LAYER — PRIORITY & NGO MATCHING */}
      <section id="rl-intel" className="rl-section" aria-labelledby="rl-intel-heading">
        <div className="rl-container">
          <div className="rl-section-head">
            <span className="rl-kicker">06 // INTELLIGENCE LAYER — DETERMINISTIC COORDINATION</span>
            <HeadingTag id="rl-intel-heading" className="rl-section-title">
              WEIGHTED CRISIS PRIORITY SCORING &amp; HAVERSINE NGO MATCHING
            </HeadingTag>
            <p className="rl-section-lead">
              Implemented inside <code>src/server/crisisIntelligence.ts</code> and{' '}
              <code>ngoMatching.ts</code> as standalone deterministic TypeScript logic. Note:
              these utilities demonstrate coordination architecture rather than driving live
              automatic dispatch on the dashboard today.
            </p>
          </div>

          <div className="rl-intel-split">
            {/* A. Crisis Priority Scoring */}
            <div className="rl-card">
              <div className="rl-card__head">
                <div>
                  <span className="rl-micro-label rl-micro-label--amber">
                    A // calculatePriority() BREAKDOWN
                  </span>
                  <h3 className="rl-card__title">Weighted Request Urgency</h3>
                </div>
                <span
                  className={`rl-status-pill rl-status-pill--${priorityResult.bucket.toLowerCase()}`}
                >
                  {priorityResult.bucket} ({priorityResult.totalScore}/100)
                </span>
              </div>

              <div className="rl-chip-wrap" role="group" aria-label="Priority category input">
                {(['Medical', 'Rescue', 'Food / Water', 'Other'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`rl-chip ${prioCat === cat ? 'is-active' : ''}`}
                    onClick={() => setPrioCat(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="rl-slider-group">
                <label>
                  <span>Request Age: {prioAgeMin} min (+{priorityResult.ageScore} pts)</span>
                  <input
                    type="range"
                    min="2"
                    max="60"
                    value={prioAgeMin}
                    onChange={(e) => setPrioAgeMin(Number(e.target.value))}
                  />
                </label>

                <label>
                  <span>Nearby Cluster Density: {prioNearby} reqs (+{priorityResult.densityScore} pts)</span>
                  <input
                    type="range"
                    min="0"
                    max="5"
                    value={prioNearby}
                    onChange={(e) => setPrioNearby(Number(e.target.value))}
                  />
                </label>
              </div>

              <div className="rl-score-bars">
                <div className="rl-score-row">
                  <span>Category Severity ({priorityResult.categoryWeight} pts)</span>
                  <div className="rl-bar-track">
                    <div
                      className="rl-bar-fill rl-bar-fill--red"
                      style={{ width: `${priorityResult.categoryWeight}%` }}
                    />
                  </div>
                </div>
                <div className="rl-score-row">
                  <span>Request Age Weight ({priorityResult.ageScore} pts)</span>
                  <div className="rl-bar-track">
                    <div
                      className="rl-bar-fill rl-bar-fill--amber"
                      style={{ width: `${priorityResult.ageScore * 2.5}%` }}
                    />
                  </div>
                </div>
                <div className="rl-score-row">
                  <span>Nearby Density Weight ({priorityResult.densityScore} pts)</span>
                  <div className="rl-bar-track">
                    <div
                      className="rl-bar-fill rl-bar-fill--teal"
                      style={{ width: `${priorityResult.densityScore * 3}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* B. NGO Matching */}
            <div className="rl-card">
              <div className="rl-card__head">
                <div>
                  <span className="rl-micro-label rl-micro-label--teal">
                    B // matchNGO() &amp; haversineKm()
                  </span>
                  <h3 className="rl-card__title">Candidate Qualification (12 km Cap)</h3>
                </div>
              </div>

              <div className="rl-chip-wrap" role="group" aria-label="Select required NGO capability">
                {(['Medical', 'Rescue', 'Food / Water', 'Other'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`rl-chip ${matchCat === cat ? 'is-active' : ''}`}
                    onClick={() => setMatchCat(cat)}
                  >
                    Need: {cat}
                  </button>
                ))}
              </div>

              <div className="rl-match-list">
                {ngoEvaluations.map((ev) => (
                  <div
                    key={ev.unit.id}
                    className={`rl-match-row ${ev.isPreferred ? 'is-preferred' : ''} ${
                      ev.eligible ? '' : 'is-rejected'
                    }`}
                  >
                    <div className="rl-match-row__top">
                      <strong>{ev.unit.name}</strong>
                      <span
                        className={`rl-status-pill ${
                          ev.isPreferred
                            ? 'rl-status-pill--resolved'
                            : ev.eligible
                            ? 'rl-status-pill--medium'
                            : 'rl-status-pill--critical'
                        }`}
                      >
                        {ev.isPreferred ? 'PREFERRED MATCH' : ev.eligible ? 'ELIGIBLE' : 'REJECTED'}
                      </span>
                    </div>
                    <p>{ev.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: OFFLINE RESILIENCE */}
      <section id="rl-offline" className="rl-section" aria-labelledby="rl-offline-heading">
        <div className="rl-container">
          <div className="rl-section-head">
            <span className="rl-kicker">07 // OFFLINE RESILIENCE</span>
            <HeadingTag id="rl-offline-heading" className="rl-section-title">
              CONNECTED VS. LOCALSTORAGE QUEUEING UNDER UNSTABLE NETWORKS
            </HeadingTag>
            <p className="rl-section-lead">
              When browser connectivity drops, submitted SOS requests persist inside browser{' '}
              <code>localStorage</code> instead of throwing away user input, then process locally when
              connectivity returns. Does not claim guaranteed server synchronization.
            </p>
          </div>

          <div className="rl-offline-board">
            <div className="rl-offline-state">
              <span
                className={`rl-status-pill ${
                  networkOnline ? 'rl-status-pill--resolved' : 'rl-status-pill--critical'
                }`}
              >
                {networkOnline ? 'CONNECTED' : 'OFFLINE MODE'}
              </span>
              <strong>Local Queue Depth: {queuedCount} pending item(s)</strong>
              <p>{offlineBanner}</p>
            </div>

            <div className="rl-offline-actions">
              <button
                type="button"
                className="rl-btn rl-btn--ghost"
                onClick={() => {
                  setNetworkOnline(false);
                  setQueuedCount((c) => c + 1);
                  setOfflineBanner(
                    'Saved request into localStorage offline queue while disconnected.',
                  );
                }}
              >
                1. Queue Offline Request
              </button>

              <button
                type="button"
                className="rl-btn rl-btn--teal"
                onClick={() => {
                  setNetworkOnline(true);
                  setOfflineBanner(
                    queuedCount > 0
                      ? `Connectivity restored: flushed ${queuedCount} localStorage item(s) to browser store.`
                      : 'Connected: submissions write directly without waiting in offline queue.',
                  );
                  setQueuedCount(0);
                }}
              >
                2. Restore Connectivity &amp; Flush Queue
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: SYSTEM ARCHITECTURE */}
      <section id="rl-arch" className="rl-section" aria-labelledby="rl-arch-heading">
        <div className="rl-container">
          <div className="rl-section-head">
            <span className="rl-kicker">08 // VERIFIED SYSTEM ARCHITECTURE</span>
            <HeadingTag id="rl-arch-heading" className="rl-section-title">
              FRONTEND WORKSPACE, MAPPING STACK &amp; STANDALONE COORDINATION MODULES
            </HeadingTag>
            <p className="rl-section-lead">
              Built cleanly across React 18, Leaflet mapping, Firebase/Firestore &amp; localStorage
              persistence, optional browser Gemini API calls, and standalone TypeScript priority/NGO
              utilities—without misrepresenting Mongoose schemas as a running MongoDB server.
            </p>
          </div>

          <div className="rl-arch-grid">
            {RELIEFLINK_ARCHITECTURE_TIERS.map((tier) => (
              <article key={tier.id} className="rl-card">
                <span className="rl-micro-label rl-micro-label--teal">{tier.layer}</span>
                <p className="rl-card__copy">{tier.note}</p>
                <ul className="rl-tech-list">
                  {tier.items.map((tech) => (
                    <li key={tech} className="rl-spec-badge">
                      {tech}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
