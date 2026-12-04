import { useState } from 'react';
import {
  SKILLCONNECT_AI_TOOLS,
  SKILLCONNECT_SKILL_HUB,
} from '../../../data/skillConnectExperience';

const CONSTELLATION_POS = [
  { x: 145, y: 78 },
  { x: 435, y: 78 },
  { x: 290, y: 155 },
  { x: 145, y: 232 },
  { x: 435, y: 232 },
];

export function SkillConnectHubAndAi() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(
    SKILLCONNECT_SKILL_HUB[0].id,
  );
  const [selectedSkillIdx, setSelectedSkillIdx] = useState<number>(0);
  const [selectedAiId, setSelectedAiId] = useState<string>(SKILLCONNECT_AI_TOOLS[0].id);

  const activeCategory =
    SKILLCONNECT_SKILL_HUB.find((c) => c.id === selectedCategoryId) ??
    SKILLCONNECT_SKILL_HUB[0];
  const activeSkill = activeCategory.skills[selectedSkillIdx] ?? activeCategory.skills[0];
  const activeAiTool =
    SKILLCONNECT_AI_TOOLS.find((t) => t.id === selectedAiId) ?? SKILLCONNECT_AI_TOOLS[0];

  return (
    <>
      {/* 05. SKILL HUB — BUILD YOUR EDGE */}
      <section id="sc-skills" className="sc-section">
        <div className="sc-container">
          <div className="sc-section-head">
            <span className="sc-eyebrow">03 // BUILD YOUR EDGE</span>
            <h2 className="sc-section-title">Skill Hub Constellation</h2>
            <p className="sc-section-desc">
              Explore curated skill tracks across Technical, Creative, Business, Soft Skills, and AI
              &amp; Future categories—including difficulty levels, career relevance, learning paths,
              and assessment availability.
            </p>
          </div>

          <div className="sc-hub-grid">
            <div className="sc-studio-card">
              <div className="sc-card-head">
                <span className="sc-kicker">FIVE DISCIPLINE NODES</span>
                <span className="sc-pill sc-pill--blue">Click Category to Inspect</span>
              </div>

              <div className="sc-svg-frame">
                <svg
                  viewBox="0 0 580 310"
                  className="sc-svg"
                  role="img"
                  aria-label="Skill Hub five-category constellation graph"
                >
                  {/* Constellation lines */}
                  <polygon
                    points="145,78 435,78 435,232 145,232"
                    fill="none"
                    stroke="rgba(167, 178, 193, 0.2)"
                    strokeWidth="1.4"
                  />
                  {CONSTELLATION_POS.map((pos, idx) => (
                    <line
                      key={`spoke-${idx}`}
                      x1="290"
                      y1="155"
                      x2={pos.x}
                      y2={pos.y}
                      stroke="rgba(112, 167, 247, 0.28)"
                      strokeWidth="1.4"
                    />
                  ))}

                  {SKILLCONNECT_SKILL_HUB.map((cat, idx) => {
                    const pt = CONSTELLATION_POS[idx];
                    const isSelected = cat.id === activeCategory.id;
                    return (
                      <g
                        key={cat.id}
                        transform={`translate(${pt.x}, ${pt.y})`}
                        style={{ cursor: 'pointer' }}
                        onClick={() => {
                          setSelectedCategoryId(cat.id);
                          setSelectedSkillIdx(0);
                        }}
                      >
                        <rect
                          x="-74"
                          y="-24"
                          width="148"
                          height="48"
                          rx="11"
                          fill={isSelected ? '#202E40' : '#172233'}
                          stroke={isSelected ? cat.accentHex : 'rgba(167, 178, 193, 0.32)'}
                          strokeWidth={isSelected ? 2.2 : 1.2}
                        />
                        <text
                          x="0"
                          y="4"
                          textAnchor="middle"
                          fill={isSelected ? '#F2F4F7' : '#A7B2C1'}
                          fontSize="12.5"
                          fontWeight="700"
                        >
                          {cat.name}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="sc-cat-tabs" role="tablist" aria-label="Skill Hub categories">
                {SKILLCONNECT_SKILL_HUB.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={cat.id === activeCategory.id}
                    className={`sc-step-chip ${cat.id === activeCategory.id ? 'is-active' : ''}`}
                    onClick={() => {
                      setSelectedCategoryId(cat.id);
                      setSelectedSkillIdx(0);
                    }}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="sc-studio-card" role="tabpanel">
              <div className="sc-card-head">
                <span className="sc-kicker">CURATED TRACK // {activeCategory.name}</span>
                <span className="sc-pill sc-pill--lime">
                  {activeCategory.skills.length} Core Modules
                </span>
              </div>
              <p className="sc-stream-overview">{activeCategory.description}</p>

              <div className="sc-skill-list">
                {activeCategory.skills.map((skill, idx) => {
                  const isOpen = idx === selectedSkillIdx;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      className={`sc-skill-item ${isOpen ? 'is-active' : ''}`}
                      onClick={() => setSelectedSkillIdx(idx)}
                    >
                      <div className="sc-skill-item__top">
                        <strong>{skill.name}</strong>
                        <span className="sc-tag">{skill.difficulty}</span>
                      </div>
                      <span className="sc-skill-item__rel">{skill.relevance}</span>
                    </button>
                  );
                })}
              </div>

              <div className="sc-skill-detail">
                <div className="sc-readout-top">
                  <span className="sc-kicker">CURATED LEARNING PATH</span>
                  <span className="sc-pill sc-pill--cyan">
                    {activeSkill.hasSkillTest ? 'Skill Test Included' : 'Concept Study Track'}
                  </span>
                </div>
                <p className="sc-skill-path-text">{activeSkill.learningPath}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06. AI LEARNING HUB — YOUR PERSONAL LEARNING COMPANION */}
      <section id="sc-ai-hub" className="sc-section sc-section--navy">
        <div className="sc-container">
          <div className="sc-section-head">
            <span className="sc-eyebrow">04 // YOUR PERSONAL LEARNING COMPANION</span>
            <h2 className="sc-section-title">AI Learning Hub Workspace</h2>
            <p className="sc-section-desc">
              Unifies five assistive tools into one structured learning interface. Each tool calls
              configured external AI services and falls back cleanly when API keys are unconfigured.
            </p>
          </div>

          <div className="sc-ai-notice" role="note">
            <strong>Service Dependency Boundary:</strong> AI features require configured external API
            services and are not guaranteed to be active in every static deployment. Curated
            careers, skills, and roadmaps work independently without AI APIs.
          </div>

          <div className="sc-ai-grid">
            <div className="sc-ai-nav" role="tablist" aria-label="AI Learning Hub tools">
              {SKILLCONNECT_AI_TOOLS.map((tool) => (
                <button
                  key={tool.id}
                  type="button"
                  role="tab"
                  aria-selected={tool.id === activeAiTool.id}
                  className={`sc-ai-tool-btn ${tool.id === activeAiTool.id ? 'is-active' : ''}`}
                  onClick={() => setSelectedAiId(tool.id)}
                >
                  <strong>{tool.name}</strong>
                  <span>{tool.role}</span>
                </button>
              ))}
            </div>

            <div className="sc-studio-card sc-ai-stage" role="tabpanel">
              <div className="sc-card-head">
                <span className="sc-kicker">{activeAiTool.name}</span>
                <span className="sc-pill sc-pill--amber">API-Dependent Tool</span>
              </div>
              <p className="sc-disclaimer">{activeAiTool.availabilityNote}</p>

              <div className="sc-ai-prompt-box">
                <span className="sc-kicker">{activeAiTool.structuredPreview.promptLabel}</span>
                <p>{activeAiTool.structuredPreview.promptExample}</p>
              </div>

              <div className="sc-ai-output-box">
                <h3 className="sc-ai-output-title">
                  {activeAiTool.structuredPreview.outputTitle}
                </h3>
                <ul className="sc-ai-output-list">
                  {activeAiTool.structuredPreview.outputPoints.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
