import { useEffect, useState } from 'react';
import {
  SKILLCONNECT_DASHBOARD_CATEGORIES,
  SKILLCONNECT_RESUME_SECTIONS,
  SKILLCONNECT_ROADMAP_MILESTONES,
} from '../../../data/skillConnectExperience';

const ROADMAP_STORAGE_KEY = 'portfolio_skillconnect_roadmap_v1';

export function SkillConnectResumeAndDash() {
  // Resume Studio — deterministic 8-section completeness calculation
  const [checkedSections, setCheckedSections] = useState<string[]>([
    'personal',
    'summary',
    'education',
    'skills',
    'projects',
  ]);
  const [pdfFeedback, setPdfFeedback] = useState(false);

  // Curated Learning Roadmap — persists in browser localStorage
  const [completedMilestones, setCompletedMilestones] = useState<string[]>(() => {
    if (typeof window === 'undefined') return ['m1'];
    try {
      const saved = window.localStorage.getItem(ROADMAP_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage read issues
    }
    return ['m1'];
  });

  // Student Dashboard active category tab
  const [activeDashTab, setActiveDashTab] = useState<string>('profile');

  useEffect(() => {
    try {
      window.localStorage.setItem(ROADMAP_STORAGE_KEY, JSON.stringify(completedMilestones));
    } catch {
      // ignore storage quota errors
    }
  }, [completedMilestones]);

  const toggleResumeSection = (id: string) => {
    setCheckedSections((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
    setPdfFeedback(false);
  };

  const toggleMilestone = (id: string) => {
    setCompletedMilestones((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id],
    );
  };

  const completenessPct = Math.round(
    (checkedSections.length / SKILLCONNECT_RESUME_SECTIONS.length) * 100,
  );
  const roadmapPct = Math.round(
    (completedMilestones.length / SKILLCONNECT_ROADMAP_MILESTONES.length) * 100,
  );

  const selectedDashCategory =
    SKILLCONNECT_DASHBOARD_CATEGORIES.find((c) => c.id === activeDashTab) ??
    SKILLCONNECT_DASHBOARD_CATEGORIES[0];

  return (
    <>
      {/* 07. RESUME STUDIO — TURN SKILLS INTO A PROFILE */}
      <section id="sc-resume" className="sc-section">
        <div className="sc-container">
          <div className="sc-section-head">
            <span className="sc-eyebrow">05 // TURN SKILLS INTO A PROFILE</span>
            <h2 className="sc-section-title">Resume Studio &amp; Rule-Based Completeness</h2>
            <p className="sc-section-desc">
              Transforms structured student inputs into an export-ready 8-section document. Toggle
              sections below to inspect the deterministic rule-based completeness indicator (separate
              from optional AI critique).
            </p>
          </div>

          <div className="sc-resume-grid">
            <div className="sc-studio-card">
              <div className="sc-card-head">
                <span className="sc-kicker">8 STRUCTURED RESUME SECTIONS</span>
                <span className="sc-pill sc-pill--blue">
                  Rule-Based Score: {completenessPct}%
                </span>
              </div>

              <div
                className="sc-progress-track"
                role="progressbar"
                aria-valuenow={completenessPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Rule-based resume section completeness"
              >
                <div className="sc-progress-fill" style={{ width: `${completenessPct}%` }} />
              </div>

              <div className="sc-resume-checklist">
                {SKILLCONNECT_RESUME_SECTIONS.map((sec) => {
                  const isChecked = checkedSections.includes(sec.id);
                  return (
                    <label
                      key={sec.id}
                      className={`sc-check-row ${isChecked ? 'is-checked' : ''}`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleResumeSection(sec.id)}
                      />
                      <span className="sc-check-main">
                        <strong>{sec.label}</strong>
                        <small>{sec.weightLabel}</small>
                      </span>
                    </label>
                  );
                })}
              </div>

              <p className="sc-disclaimer">
                Note: Resume strength here is computed purely from populated section rules—distinct
                from the optional AI Resume Reviewer in the AI Hub.
              </p>
            </div>

            <div className="sc-studio-card sc-resume-doc">
              <div className="sc-card-head">
                <span className="sc-kicker">STRUCTURED DOCUMENT PREVIEW</span>
                <button
                  type="button"
                  className="sc-btn sc-btn--primary sc-btn--sm"
                  onClick={() => setPdfFeedback(true)}
                >
                  Simulate PDF Export
                </button>
              </div>

              <div className="sc-doc-sheet">
                <div className="sc-doc-sheet__bar">
                  <strong>
                    {checkedSections.length} of {SKILLCONNECT_RESUME_SECTIONS.length} Sections
                    Included
                  </strong>
                  <span>Print / PDF Layout</span>
                </div>

                {checkedSections.length === 0 ? (
                  <p className="sc-empty-doc">
                    Blank document canvas — select sections on the left to populate your structured
                    resume.
                  </p>
                ) : (
                  <div className="sc-doc-sections">
                    {SKILLCONNECT_RESUME_SECTIONS.filter((s) =>
                      checkedSections.includes(s.id),
                    ).map((sec) => (
                      <div key={sec.id} className="sc-doc-block">
                        <h4>{sec.label}</h4>
                        <p>{sec.samplePreview}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {pdfFeedback && (
                <p className="sc-pdf-status" role="status">
                  PDF Export ready for {checkedSections.length} structured sections via browser
                  print-to-PDF workflow.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 08. LEARNING ROADMAP — MAKE PROGRESS VISIBLE */}
      <section id="sc-roadmap" className="sc-section sc-section--navy">
        <div className="sc-container">
          <div className="sc-section-head sc-section-head--split">
            <div>
              <span className="sc-eyebrow">06 // MAKE PROGRESS VISIBLE</span>
              <h2 className="sc-section-title">Curated Learning Roadmap (Local Progress)</h2>
              <p className="sc-section-desc">
                Moves step-by-step from foundational clarity to applied project and resume prep.
                Existing roadmaps are curated and store milestone progress in browser{' '}
                <code>localStorage</code>.
              </p>
            </div>
            <span className="sc-pill sc-pill--lime">
              Local Completion: {roadmapPct}% ({completedMilestones.length}/
              {SKILLCONNECT_ROADMAP_MILESTONES.length})
            </span>
          </div>

          <div className="sc-roadmap-rail">
            {SKILLCONNECT_ROADMAP_MILESTONES.map((ms) => {
              const isDone = completedMilestones.includes(ms.id);
              return (
                <button
                  key={ms.id}
                  type="button"
                  className={`sc-milestone-card ${isDone ? 'is-done' : ''}`}
                  aria-pressed={isDone}
                  onClick={() => toggleMilestone(ms.id)}
                >
                  <div className="sc-milestone-top">
                    <span className="sc-step-num">{ms.step}</span>
                    <span className={`sc-pill ${isDone ? 'sc-pill--lime' : 'sc-pill--cyan'}`}>
                      {isDone ? 'Completed (Local)' : ms.phase}
                    </span>
                  </div>
                  <h3 className="sc-milestone-title">{ms.title}</h3>
                  <p className="sc-milestone-desc">{ms.lessonSummary}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 09. STUDENT DASHBOARD — EVERYTHING IN ONE PLACE */}
      <section id="sc-dashboard" className="sc-section">
        <div className="sc-container">
          <div className="sc-section-head">
            <span className="sc-eyebrow">07 // EVERYTHING IN ONE PLACE</span>
            <h2 className="sc-section-title">Student Dashboard Architecture</h2>
            <p className="sc-section-desc">
              Brings Supabase-backed profile, resumes, skill tests, locally tracked learning
              progress, and saved study videos into one organized workspace—without fabricated
              platform metrics or placement claims.
            </p>
          </div>

          <div className="sc-dash-frame">
            <div className="sc-dash-tabs" role="tablist" aria-label="Student Dashboard categories">
              {SKILLCONNECT_DASHBOARD_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeDashTab === cat.id}
                  className={`sc-dash-tab ${activeDashTab === cat.id ? 'is-active' : ''}`}
                  onClick={() => setActiveDashTab(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="sc-dash-body" role="tabpanel">
              <div className="sc-card-head">
                <h3 className="sc-dash-title">{selectedDashCategory.label} Workspace</h3>
                <span className="sc-pill sc-pill--blue">{selectedDashCategory.backend}</span>
              </div>
              <p className="sc-dash-summary">{selectedDashCategory.summary}</p>
              <p className="sc-disclaimer">
                Note: Landing-page counters inside the application are static UI placeholders, not
                live global user telemetry.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
