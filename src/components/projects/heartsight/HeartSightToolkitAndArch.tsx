import { useEffect, useState } from 'react';
import {
  HEARTSIGHT_STACK_ARCHITECTURE,
  HEARTSIGHT_TOOLKIT,
} from '../../../data/heartSightExperience';

interface LocalSessionEntry {
  id: string;
  recordedAt: string;
  avgBpm: number;
  respEst: number;
  confidence: number;
}

const SESSION_STORAGE_KEY = 'portfolio_heartsight_sessions_v1';

const SEEDED_DEMO_SESSIONS: LocalSessionEntry[] = [
  {
    id: 'SES-102',
    recordedAt: 'Local Demo Sample A',
    avgBpm: 72,
    respEst: 15,
    confidence: 86,
  },
  {
    id: 'SES-101',
    recordedAt: 'Local Demo Sample B',
    avgBpm: 75,
    respEst: 16,
    confidence: 82,
  },
];

export function HeartSightToolkitAndArch() {
  const [selectedToolId, setSelectedToolId] = useState<string>(HEARTSIGHT_TOOLKIT[0].id);

  // Interactive Calculator values inside Health Calculators tab
  const [heightCm, setHeightCm] = useState(172);
  const [weightKg, setWeightKg] = useState(68);
  const [ageYears, setAgeYears] = useState(24);

  // Personal Health History persisted locally in browser localStorage
  const [sessions, setSessions] = useState<LocalSessionEntry[]>(() => {
    if (typeof window === 'undefined') return SEEDED_DEMO_SESSIONS;
    try {
      const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore localStorage read issues
    }
    return SEEDED_DEMO_SESSIONS;
  });
  const [csvPreviewOpen, setCsvPreviewOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessions));
    } catch {
      // ignore quota issues
    }
  }, [sessions]);

  const activeTool =
    HEARTSIGHT_TOOLKIT.find((t) => t.id === selectedToolId) ?? HEARTSIGHT_TOOLKIT[0];

  const heightM = Math.max(heightCm, 100) / 100;
  const bmi = Number((weightKg / (heightM * heightM)).toFixed(1));
  const estMaxHr = Math.max(120, 220 - ageYears);
  const zone2Low = Math.round(estMaxHr * 0.6);
  const zone2High = Math.round(estMaxHr * 0.7);
  const bmrApprox = Math.round(10 * weightKg + 6.25 * heightCm - 5 * ageYears + 5);

  const handleLogDemoSession = () => {
    const nextNum = sessions.length + 101;
    const sampleBpm = 70 + (sessions.length % 6);
    setSessions((prev) => [
      {
        id: `SES-${nextNum}`,
        recordedAt: `Saved Locally (#${nextNum})`,
        avgBpm: sampleBpm,
        respEst: 15,
        confidence: 85,
      },
      ...prev,
    ]);
  };

  const csvContent = [
    'session_id,label,avg_bpm_est,resp_brpm_est,confidence_pct',
    ...sessions.map(
      (s) => `${s.id},"${s.recordedAt}",${s.avgBpm},${s.respEst},${s.confidence}`,
    ),
  ].join('\n');

  return (
    <>
      {/* 06. WELLNESS & HEALTH TOOLS */}
      <section id="hs-toolkit" className="hs-section">
        <div className="hs-container">
          <div className="hs-section-head">
            <span className="hs-eyebrow">05 // CONNECTED WELLNESS TOOLKIT</span>
            <h2 className="hs-section-title">Integrated Health &amp; Education Modules</h2>
            <p className="hs-section-desc">
              Explore the seven modules uniting configurable OpenAI/Gemini companions, deterministic
              calculators, structured First Aid guides, curated articles, and HeartSight Fit.
            </p>
          </div>

          <div className="hs-toolkit-grid">
            <div className="hs-tool-list" role="tablist" aria-label="HeartSight wellness toolkit">
              {HEARTSIGHT_TOOLKIT.map((tool) => (
                <button
                  key={tool.id}
                  type="button"
                  role="tab"
                  aria-selected={tool.id === activeTool.id}
                  className={`hs-tool-btn ${tool.id === activeTool.id ? 'is-active' : ''}`}
                  onClick={() => setSelectedToolId(tool.id)}
                >
                  <strong>{tool.name}</strong>
                  <span>{tool.engineLabel}</span>
                </button>
              ))}
            </div>

            <div className="hs-studio-card" role="tabpanel">
              <div className="hs-card-head">
                <div>
                  <span className="hs-kicker">{activeTool.engineLabel}</span>
                  <h3 className="hs-tool-title">{activeTool.name}</h3>
                </div>
                <span className="hs-pill hs-pill--mint">Verified App Capability</span>
              </div>

              <p className="hs-tool-summary">{activeTool.summary}</p>
              <ul className="hs-tool-points">
                {activeTool.detailPoints.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>

              {activeTool.id === 'calculators' && (
                <div className="hs-calc-box">
                  <div className="hs-calc-inputs">
                    <label>
                      <span>Height (cm)</span>
                      <input
                        type="number"
                        min={120}
                        max={220}
                        value={heightCm}
                        onChange={(e) => setHeightCm(Number(e.target.value) || 170)}
                      />
                    </label>
                    <label>
                      <span>Weight (kg)</span>
                      <input
                        type="number"
                        min={35}
                        max={180}
                        value={weightKg}
                        onChange={(e) => setWeightKg(Number(e.target.value) || 65)}
                      />
                    </label>
                    <label>
                      <span>Age</span>
                      <input
                        type="number"
                        min={14}
                        max={95}
                        value={ageYears}
                        onChange={(e) => setAgeYears(Number(e.target.value) || 24)}
                      />
                    </label>
                  </div>

                  <div className="hs-calc-outputs">
                    <div>
                      <small>Sample BMI</small>
                      <strong>{bmi}</strong>
                    </div>
                    <div>
                      <small>Moderate Zone (60–70%)</small>
                      <strong>
                        {zone2Low}–{zone2High} BPM
                      </strong>
                    </div>
                    <div>
                      <small>Est. Resting BMR</small>
                      <strong>{bmrApprox} kcal</strong>
                    </div>
                  </div>
                </div>
              )}

              <p className="hs-disclaimer">{activeTool.disclaimer}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 07. PERSONAL HEALTH HISTORY */}
      <section id="hs-history" className="hs-section hs-section--surface">
        <div className="hs-container">
          <div className="hs-section-head hs-section-head--split">
            <div>
              <span className="hs-eyebrow">06 // PERSONAL HEALTH HISTORY</span>
              <h2 className="hs-section-title">Session Lifecycle &amp; Browser Local Storage</h2>
              <p className="hs-section-desc">
                Sessions follow a transparent lifecycle: Start Measurement -&gt; Collect Readings -&gt;
                Stop Session -&gt; Calculate Session Average -&gt; Save Locally in browser{' '}
                <code>localStorage</code> -&gt; Export CSV.
              </p>
            </div>

            <div className="hs-history-actions">
              <button
                type="button"
                className="hs-btn hs-btn--primary hs-btn--sm"
                onClick={handleLogDemoSession}
              >
                + Save Sample Local Session
              </button>
              <button
                type="button"
                className="hs-btn hs-btn--secondary hs-btn--sm"
                onClick={() => setCsvPreviewOpen((prev) => !prev)}
              >
                {csvPreviewOpen ? 'Hide CSV Export' : 'Preview CSV Export'}
              </button>
            </div>
          </div>

          <div className="hs-lifecycle-strip">
            {[
              'Start Measurement',
              'Collect Readings',
              'Stop Session',
              'Calculate Average',
              'Save to localStorage',
              'Export CSV',
            ].map((step, i) => (
              <div key={step} className="hs-lifecycle-step">
                <span>0{i + 1}</span>
                <strong>{step}</strong>
              </div>
            ))}
          </div>

          <div className="hs-sessions-list">
            {sessions.slice(0, 5).map((s) => (
              <div key={s.id} className="hs-session-row">
                <div>
                  <strong>{s.id}</strong> · <span>{s.recordedAt}</span>
                </div>
                <div className="hs-session-stats">
                  <span>Avg {s.avgBpm} BPM</span>
                  <span>Resp ~{s.respEst} brpm</span>
                  <span>Confidence {s.confidence}%</span>
                </div>
              </div>
            ))}
          </div>

          {csvPreviewOpen && (
            <pre className="hs-csv-preview" aria-label="Formatted CSV session export preview">
              {csvContent}
            </pre>
          )}
        </div>
      </section>

      {/* 08. ARCHITECTURE & TECHNOLOGY */}
      <section id="hs-arch" className="hs-section">
        <div className="hs-container">
          <div className="hs-section-head">
            <span className="hs-eyebrow">07 // VERIFIED ARCHITECTURE</span>
            <h2 className="hs-section-title">Technology &amp; Integration Stack</h2>
            <p className="hs-section-desc">
              Structured from browser media capture and facial landmark extraction cleanly up to
              React/Recharts visualization, localStorage session persistence, Supabase, and
              configured OpenAI / Gemini APIs.
            </p>
          </div>

          <div className="hs-arch-grid">
            {HEARTSIGHT_STACK_ARCHITECTURE.map((tier) => (
              <article key={tier.id} className="hs-studio-card">
                <span className="hs-kicker">{tier.layer}</span>
                <ul className="hs-arch-list">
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
