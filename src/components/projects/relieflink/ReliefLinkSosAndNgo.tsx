import { useState } from 'react';
import {
  INITIAL_DEMO_REQUESTS,
  SEEDED_NGO_UNITS,
  type ReliefCategory,
  type ReliefLifecycleStatus,
  type ReliefPriority,
  type ReliefRequestItem,
} from '../../../data/reliefLinkExperience';

interface ReliefLinkSosAndNgoProps {
  HeadingTag: 'h2' | 'h3';
}

const NEXT_STAGE: Record<ReliefLifecycleStatus, ReliefLifecycleStatus> = {
  PENDING: 'ASSIGNED',
  ASSIGNED: 'IN PROGRESS',
  'IN PROGRESS': 'COMPLETED',
  COMPLETED: 'PENDING',
};

const PRIORITY_COLOR: Record<ReliefPriority, string> = {
  CRITICAL: '#D96B6B',
  HIGH: '#E58A58',
  MEDIUM: '#E5B467',
  LOW: '#91B59A',
};

const CATEGORY_PRESET_COPY: Record<ReliefCategory, string> = {
  Medical: 'Severe asthma inhaler & first-aid support requested near east block (demo).',
  Rescue: 'Elderly occupant needing mobility assistance out of flooded stairwell (demo).',
  'Food / Water': 'Clean drinking water & dry rations requested for 12 sheltered families (demo).',
  Other: 'Portable charging & emergency lantern supply requested at local shelter (demo).',
};

/**
 * Sections 06 & 07:
 * - Interactive SOS Request Builder (synced locally — never sends real emergency traffic)
 * - NGO Operations Center & Response Map inspired by ReliefMap.tsx / NgoDashboard.tsx
 */
export function ReliefLinkSosAndNgo({ HeadingTag }: ReliefLinkSosAndNgoProps) {
  const [requests, setRequests] = useState<ReliefRequestItem[]>([...INITIAL_DEMO_REQUESTS]);
  const [selectedReqId, setSelectedReqId] = useState<string>(INITIAL_DEMO_REQUESTS[0].id);

  // SOS Form State
  const [sosCategory, setSosCategory] = useState<ReliefCategory>('Medical');
  const [sosDescription, setSosDescription] = useState<string>(CATEGORY_PRESET_COPY.Medical);
  const [sosName, setSosName] = useState<string>('Demo Requester');
  const [useGeoDemo, setUseGeoDemo] = useState<boolean>(false);
  const [isOfflineSubmit, setIsOfflineSubmit] = useState<boolean>(false);
  const [lastSosNotice, setLastSosNotice] = useState<string | null>(null);

  const selectedReq = requests.find((r) => r.id === selectedReqId) ?? requests[0];

  const handleCategoryChange = (cat: ReliefCategory) => {
    setSosCategory(cat);
    setSosDescription(CATEGORY_PRESET_COPY[cat]);
  };

  const handleCreateDemoSos = (oneTap = false) => {
    const newId = `REQ-DEMO-${100 + requests.length + 1}`;
    const priority: ReliefPriority =
      oneTap || sosCategory === 'Medical'
        ? 'CRITICAL'
        : sosCategory === 'Rescue'
        ? 'HIGH'
        : 'MEDIUM';

    const nextItem: ReliefRequestItem = {
      id: newId,
      category: oneTap ? 'Medical' : sosCategory,
      description: oneTap
        ? 'One-Tap Demo SOS triggered — illustrative medical priority showcase.'
        : sosDescription.trim() || CATEGORY_PRESET_COPY[sosCategory],
      requesterName: sosName.trim() || 'Anonymous Demo',
      priority,
      status: 'PENDING',
      assignedNgoId: null,
      x: 270 + ((requests.length * 64) % 250),
      y: 135 + ((requests.length * 41) % 140),
      locationLabel: useGeoDemo
        ? 'Browser Geolocation Sample Point'
        : 'Fallback Illustrative Point (Not Live GPS)',
      locationSource: useGeoDemo
        ? 'Browser Geolocation (Demo)'
        : 'Fallback Illustrative Point',
      queuedOffline: isOfflineSubmit,
    };

    setRequests((prev) => [nextItem, ...prev]);
    setSelectedReqId(newId);
    setLastSosNotice(
      isOfflineSubmit
        ? `${newId} queued inside browser localStorage offline demo queue.`
        : `${newId} created in local portfolio demo store and visible on NGO Map below.`,
    );
  };

  const advanceSelectedStage = (reqId: string) => {
    setRequests((prev) =>
      prev.map((r) => {
        if (r.id !== reqId) return r;
        const nextStatus = NEXT_STAGE[r.status];
        const matchingUnit =
          SEEDED_NGO_UNITS.find((u) => u.active && u.capabilities.includes(r.category)) ??
          SEEDED_NGO_UNITS[0];
        return {
          ...r,
          status: nextStatus,
          assignedNgoId: nextStatus === 'PENDING' ? null : r.assignedNgoId ?? matchingUnit.id,
        };
      }),
    );
  };

  return (
    <>
      {/* SECTION 06: THE SOS EXPERIENCE */}
      <section id="rl-sos" className="rl-section" aria-labelledby="rl-sos-heading">
        <div className="rl-container">
          <div className="rl-section-head">
            <span className="rl-kicker">03 // THE SOS EXPERIENCE — FROM NEED TO REQUEST</span>
            <HeadingTag id="rl-sos-heading" className="rl-section-title">
              ONE-TAP &amp; STRUCTURED EMERGENCY ASSISTANCE INTAKE
            </HeadingTag>
            <p className="rl-section-lead">
              Modeled on <code>UserApp.tsx</code>: submit categorized requests with optional
              contact context, browser geolocation or deterministic fallback coordinates, and offline
              localStorage queueing. Dispatched straight into the interactive NGO map below.
            </p>
          </div>

          <div className="rl-demo-disclaimer">
            <strong>PORTFOLIO DEMONSTRATION ONLY:</strong> Never sends a real emergency alert.
            Fallback coordinates apply only when geolocation permission is absent and do not represent
            verified GPS position.
          </div>

          <div className="rl-sos-grid">
            {/* Left: One-Tap & Builder */}
            <div className="rl-card rl-sos-builder">
              <div className="rl-sos-builder__head">
                <div>
                  <span className="rl-micro-label rl-micro-label--red">
                    CITIZEN SOS INTERFACE (DEMO)
                  </span>
                  <h3 className="rl-card__title">Create Illustrative Assistance Request</h3>
                </div>

                <button
                  type="button"
                  className="rl-btn rl-btn--red"
                  onClick={() => handleCreateDemoSos(true)}
                >
                  One-Tap Demo SOS
                </button>
              </div>

              <div className="rl-cat-strip" role="group" aria-label="Request categories">
                {(['Medical', 'Rescue', 'Food / Water', 'Other'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`rl-chip ${sosCategory === cat ? 'is-active' : ''}`}
                    onClick={() => handleCategoryChange(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="rl-form-stack">
                <label className="rl-field">
                  <span>DESCRIPTION</span>
                  <textarea
                    rows={2}
                    value={sosDescription}
                    onChange={(e) => setSosDescription(e.target.value)}
                  />
                </label>

                <div className="rl-form-row">
                  <label className="rl-field">
                    <span>OPTIONAL NAME</span>
                    <input
                      type="text"
                      value={sosName}
                      onChange={(e) => setSosName(e.target.value)}
                    />
                  </label>

                  <div className="rl-field">
                    <span>LOCATION SOURCE &amp; CONNECTIVITY</span>
                    <div className="rl-toggle-row">
                      <button
                        type="button"
                        className={`rl-chip ${useGeoDemo ? 'is-active' : ''}`}
                        onClick={() => setUseGeoDemo((p) => !p)}
                      >
                        {useGeoDemo ? 'Browser Geo Mode' : 'Seeded Fallback'}
                      </button>
                      <button
                        type="button"
                        className={`rl-chip ${isOfflineSubmit ? 'is-active' : ''}`}
                        onClick={() => setIsOfflineSubmit((p) => !p)}
                      >
                        {isOfflineSubmit ? 'Offline Queue Mode' : 'Connected Mode'}
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="rl-btn rl-btn--teal"
                  onClick={() => handleCreateDemoSos(false)}
                >
                  Simulate Request Submission → Send to NGO Map
                </button>

                {lastSosNotice && (
                  <p className="rl-sos-confirm" role="status" aria-live="polite">
                    {lastSosNotice}
                  </p>
                )}
              </div>
            </div>

            {/* Right: Lifecycle Status Summary */}
            <aside className="rl-card rl-sos-status">
              <span className="rl-micro-label rl-micro-label--teal">
                ACTIVE DEMO TRACKER // {selectedReq.id}
              </span>
              <h3 className="rl-card__title">
                {selectedReq.category} · {selectedReq.status}
              </h3>
              <p className="rl-card__copy">{selectedReq.description}</p>

              <div className="rl-status-meta">
                <div>
                  <span className="rl-micro-label">LOCATION RECORD</span>
                  <strong>{selectedReq.locationLabel}</strong>
                </div>
                <div>
                  <span className="rl-micro-label">PRIORITY / STORAGE</span>
                  <strong>
                    {selectedReq.priority} ·{' '}
                    {selectedReq.queuedOffline
                      ? 'Queued in localStorage Demo'
                      : 'Browser Store Demo'}
                  </strong>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* SECTION 07: NGO OPERATIONS CENTER — THE RESPONSE MAP */}
      <section id="rl-ngo" className="rl-section" aria-labelledby="rl-ngo-heading">
        <div className="rl-container">
          <div className="rl-section-head">
            <span className="rl-kicker">04 // NGO OPERATIONS CENTER — RESPONSE MAP</span>
            <HeadingTag id="rl-ngo-heading" className="rl-section-title">
              INTERACTIVE REQUEST MAP &amp; LIFECYCLE COORDINATION
            </HeadingTag>
            <p className="rl-section-lead">
              Select any marker on the map or card in the queue feed to inspect its priority and
              advance it across{' '}
              <code>PENDING → ASSIGNED → IN PROGRESS → COMPLETED</code>. Seeded NGOs and browser
              storage are demonstration mechanisms rather than a live dispatch server.
            </p>
          </div>

          <div className="rl-ngo-layout">
            {/* Geographic Response SVG Map */}
            <div className="rl-ngo-map-card">
              <div className="rl-ngo-map-card__top">
                <span className="rl-micro-label rl-micro-label--teal">
                  SEEDED RELIEF MAP (INSPIRED BY ReliefMap.tsx)
                </span>
                <span className="rl-spec-badge">CLICK ANY PIN OR FEED ITEM</span>
              </div>

              <svg
                viewBox="0 0 720 360"
                className="rl-map-svg"
                role="img"
                aria-label="Interactive ReliefLink NGO coordination map with seeded units and prioritized requests"
              >
                <rect
                  x="16"
                  y="16"
                  width="688"
                  height="328"
                  rx="8"
                  fill="#0B1218"
                  stroke="rgba(165, 177, 179, 0.16)"
                />

                {/* Active assignment coordination links */}
                {requests.map((req) => {
                  if (!req.assignedNgoId) return null;
                  const unit = SEEDED_NGO_UNITS.find((u) => u.id === req.assignedNgoId);
                  if (!unit) return null;
                  const isSel = req.id === selectedReq.id;
                  return (
                    <line
                      key={`link-${req.id}`}
                      x1={req.x}
                      y1={req.y}
                      x2={unit.x}
                      y2={unit.y}
                      stroke={req.status === 'COMPLETED' ? '#91B59A' : '#70C6D1'}
                      strokeWidth={isSel ? 2.4 : 1.3}
                      strokeDasharray={req.status === 'COMPLETED' ? undefined : '5 4'}
                      opacity={isSel ? 0.95 : 0.45}
                    />
                  );
                })}

                {/* Seeded NGO Units */}
                {SEEDED_NGO_UNITS.map((unit) => (
                  <g key={unit.id} transform={`translate(${unit.x}, ${unit.y})`}>
                    <rect
                      x="-13"
                      y="-13"
                      width="26"
                      height="26"
                      rx="5"
                      fill="#19262E"
                      stroke={unit.active ? '#70C6D1' : '#6F7D86'}
                      strokeWidth="1.6"
                    />
                    <text y="3" textAnchor="middle" className="rl-unit-glyph">
                      NGO
                    </text>
                    <text y="26" textAnchor="middle" className="rl-pin-sub">
                      {unit.name.split(' (')[0]}
                    </text>
                  </g>
                ))}

                {/* Request Pins */}
                {requests.map((req) => {
                  const isSel = req.id === selectedReq.id;
                  const color =
                    req.status === 'COMPLETED' ? '#91B59A' : PRIORITY_COLOR[req.priority];
                  return (
                    <g
                      key={req.id}
                      transform={`translate(${req.x}, ${req.y})`}
                      className="rl-map-pin"
                      onClick={() => setSelectedReqId(req.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedReqId(req.id);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`Select request ${req.id} (${req.category}, ${req.status})`}
                    >
                      {isSel && (
                        <circle
                          r="18"
                          fill="none"
                          stroke={color}
                          strokeWidth="1.4"
                          strokeDasharray="3 3"
                        />
                      )}
                      <circle r={isSel ? 10 : 8} fill={color} stroke="#0B1218" strokeWidth="2" />
                      <text y="23" textAnchor="middle" className="rl-pin-label">
                        {req.id}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Selected Request Controls */}
              <div className="rl-selected-bar">
                <div>
                  <span className="rl-micro-label rl-micro-label--amber">
                    SELECTED REQUEST // {selectedReq.id} ({selectedReq.priority})
                  </span>
                  <p>{selectedReq.description}</p>
                </div>

                <button
                  type="button"
                  className="rl-btn rl-btn--teal"
                  onClick={() => advanceSelectedStage(selectedReq.id)}
                >
                  Advance Stage: {selectedReq.status} → {NEXT_STAGE[selectedReq.status]}
                </button>
              </div>
            </div>

            {/* Synchronized Queue Feed */}
            <aside className="rl-card rl-request-feed" aria-label="Request coordination feed">
              <span className="rl-micro-label rl-micro-label--cyan">
                SYNCHRONIZED REQUEST FEED ({requests.length})
              </span>

              <div className="rl-feed-list">
                {requests.map((req) => {
                  const active = req.id === selectedReq.id;
                  return (
                    <button
                      key={req.id}
                      type="button"
                      className={`rl-feed-item ${active ? 'is-selected' : ''}`}
                      onClick={() => setSelectedReqId(req.id)}
                    >
                      <div className="rl-feed-item__top">
                        <strong>{req.id}</strong>
                        <span
                          className={`rl-status-pill rl-status-pill--${
                            req.status === 'COMPLETED'
                              ? 'resolved'
                              : req.priority.toLowerCase()
                          }`}
                        >
                          {req.status}
                        </span>
                      </div>
                      <span className="rl-feed-item__cat">
                        {req.category} · {req.priority}
                      </span>
                      <p className="rl-feed-item__desc">{req.description}</p>
                    </button>
                  );
                })}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
