import { type FormEvent, useState } from 'react';
import {
  COSMIC_ARCH_TIERS,
  COSMIC_SPACE_EVENTS,
  INITIAL_COSMIC_FACTS,
  type SpaceEventEntry,
} from '../../../data/cosmicExplorerExperience';

interface CosmicFactItem {
  id: string;
  topic: string;
  text: string;
  sourceNote: string;
}

const EVENT_CATEGORIES: readonly ('All' | SpaceEventEntry['category'])[] = [
  'All',
  'Meteor Showers',
  'Eclipses',
  'Conjunctions',
  'Rocket Launches',
];

export function CosmicFactsAndEvents() {
  const [facts, setFacts] = useState<CosmicFactItem[]>(() =>
    INITIAL_COSMIC_FACTS.map((f) => ({ ...f })),
  );
  const [factIdx, setFactIdx] = useState(0);
  const [topicInput, setTopicInput] = useState('');
  const [factInput, setFactInput] = useState('');
  const [submitNotice, setSubmitNotice] = useState<string | null>(null);

  const [selectedCategory, setSelectedCategory] = useState<
    'All' | SpaceEventEntry['category']
  >('All');

  const drawRandomFact = () => {
    if (facts.length <= 1) return;
    setFactIdx((prev) => (prev + 1) % facts.length);
  };

  const handleSubmitFact = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = factInput.trim();
    if (!cleaned) return;
    const nextItem: CosmicFactItem = {
      id: `cf-user-${facts.length + 1}`,
      topic: (topicInput.trim() || 'COMMUNITY OBSERVATION').toUpperCase(),
      text: cleaned,
      sourceNote: 'Submitted in Portfolio Preview (Stored in Supabase in Live App)',
    };
    setFacts((prev) => [nextItem, ...prev]);
    setFactIdx(0);
    setTopicInput('');
    setFactInput('');
    setSubmitNotice(
      'Added to preview deck. In Cosmic Explorer, community facts persist via Supabase.',
    );
  };

  const activeFact = facts[factIdx] ?? facts[0];
  const visibleEvents =
    selectedCategory === 'All'
      ? COSMIC_SPACE_EVENTS
      : COSMIC_SPACE_EVENTS.filter((ev) => ev.category === selectedCategory);

  return (
    <>
      {/* 04. COSMIC FACTS DISCOVERY */}
      <section id="ce-facts" className="ce-section ce-section--navy">
        <div className="ce-container">
          <div className="ce-section-head">
            <span className="ce-eyebrow">02 // COSMIC FACTS DISCOVERY</span>
            <h2 className="ce-section-title">Random Cosmic Insights &amp; Community Facts</h2>
            <p className="ce-section-desc">
              Cycle through curated astronomical facts or preview how visitors contribute new cosmic
              discoveries stored cleanly in Supabase—without fabricated user counts or moderation
              claims.
            </p>
          </div>

          <div className="ce-facts-grid">
            <div className="ce-surface-card ce-fact-reader">
              <div className="ce-panel-head">
                <span className="ce-kicker">{activeFact.topic}</span>
                <button
                  type="button"
                  className="ce-btn ce-btn--primary ce-btn--sm"
                  onClick={drawRandomFact}
                >
                  Next Cosmic Fact
                </button>
              </div>
              <blockquote className="ce-fact-quote">&ldquo;{activeFact.text}&rdquo;</blockquote>
              <p className="ce-fact-source">{activeFact.sourceNote}</p>
            </div>

            <form className="ce-surface-card ce-fact-form" onSubmit={handleSubmitFact}>
              <div className="ce-panel-head">
                <span className="ce-kicker">USER-SUBMITTED FACT PREVIEW</span>
                <span className="ce-pill ce-pill--violet">Supabase Table Sync</span>
              </div>

              <label className="ce-field">
                <span>Topic Tag (Optional)</span>
                <input
                  type="text"
                  value={topicInput}
                  onChange={(e) => setTopicInput(e.target.value)}
                  placeholder="e.g., EXOPLANETS OR GALAXIES"
                  className="ce-input"
                />
              </label>

              <label className="ce-field">
                <span>Cosmic Fact Note</span>
                <textarea
                  rows={3}
                  value={factInput}
                  onChange={(e) => setFactInput(e.target.value)}
                  placeholder="Share a verified astronomical observation..."
                  className="ce-input"
                />
              </label>

              <button type="submit" className="ce-btn ce-btn--secondary ce-btn--sm">
                Add to Preview Deck
              </button>

              {submitNotice && (
                <p className="ce-submit-msg" role="status">
                  {submitNotice}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* 05. SPACE EVENTS OBSERVATORY */}
      <section id="ce-events" className="ce-section">
        <div className="ce-container">
          <div className="ce-section-head ce-section-head--split">
            <div>
              <span className="ce-eyebrow">03 // SPACE EVENTS OBSERVATORY</span>
              <h2 className="ce-section-title">
                Local Sky Calendar (<code>src/data/spaceEvents.ts</code>)
              </h2>
              <p className="ce-section-desc">
                Filters meteor showers, solar and lunar eclipses, planetary conjunctions, and launch
                categories from the repository’s local event file—not a live NASA telemetry API.
              </p>
            </div>

            <div className="ce-filter-tabs" role="tablist" aria-label="Filter space events">
              {EVENT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  className={`ce-filter-btn ${selectedCategory === cat ? 'is-active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="ce-events-grid">
            {visibleEvents.map((ev) => (
              <article key={ev.id} className="ce-surface-card ce-event-card">
                <div className="ce-panel-head">
                  <span className="ce-kicker">{ev.category}</span>
                  <span
                    className={`ce-pill ${
                      ev.statusTag === 'UPCOMING ASTRONOMICAL WINDOW'
                        ? 'ce-pill--cyan'
                        : 'ce-pill--gold'
                    }`}
                  >
                    {ev.statusTag}
                  </span>
                </div>
                <h3 className="ce-event-title">{ev.title}</h3>
                <p className="ce-event-date">{ev.dateLabel}</p>
                <p className="ce-event-desc">{ev.description}</p>
                <p className="ce-event-vis">
                  <strong>Visibility / Scope:</strong> {ev.visibility}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 06. TECHNICAL ARCHITECTURE */}
      <section id="ce-arch" className="ce-section ce-section--navy">
        <div className="ce-container">
          <div className="ce-section-head">
            <span className="ce-eyebrow">04 // OBSERVATORY ARCHITECTURE</span>
            <h2 className="ce-section-title">How the 3D Scene, Events &amp; Facts Connect</h2>
            <p className="ce-section-desc">
              Built around React 18, TypeScript, Vite, Three.js, React Three Fiber, Drei, Tailwind
              CSS, Framer Motion, React Router, and Supabase.
            </p>
          </div>

          <div className="ce-arch-grid">
            {COSMIC_ARCH_TIERS.map((tier) => (
              <article key={tier.id} className="ce-surface-card">
                <span className="ce-kicker">{tier.layer}</span>
                <ul className="ce-arch-list">
                  {tier.items.map((item) => (
                    <li key={item}>{item}</li>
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
