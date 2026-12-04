import { type FormEvent, useState } from 'react';
import {
  MEDISPHERE_LAB_QUEUE,
  MEDISPHERE_RECEPTION_QUEUE,
} from '../../../data/mediSphereExperience';

function RoleSvgIcon({
  kind,
  size = 15,
}: {
  kind:
    | 'patient'
    | 'reception'
    | 'doctor'
    | 'laboratory'
    | 'confirm'
    | 'reject'
    | 'clock'
    | 'save'
    | 'print'
    | 'file';
  size?: number;
}) {
  const p = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  };
  switch (kind) {
    case 'patient':
      return (
        <svg {...p}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20c1.8-4 14.2-4 16 0" />
        </svg>
      );
    case 'reception':
      return (
        <svg {...p}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M8 12l2.5 2.5L16 9" />
        </svg>
      );
    case 'doctor':
      return (
        <svg {...p}>
          <path d="M4 4v6a4 4 0 0 0 8 0V4" />
          <path d="M8 14v3a5 5 0 0 0 10 0v-4" />
          <circle cx="18" cy="11" r="2" />
        </svg>
      );
    case 'laboratory':
      return (
        <svg {...p}>
          <path d="M9 3h6" />
          <path d="M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />
        </svg>
      );
    case 'confirm':
    case 'save':
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="9" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case 'reject':
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="9" />
          <path d="M15 9l-6 6M9 9l6 6" />
        </svg>
      );
    case 'clock':
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="9" />
          <polyline points="12 7 12 12 15 14" />
        </svg>
      );
    case 'print':
      return (
        <svg {...p}>
          <polyline points="6 9 6 2 18 2 18 9" />
          <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
          <rect x="6" y="14" width="12" height="8" />
        </svg>
      );
    case 'file':
      return (
        <svg {...p}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
        </svg>
      );
  }
}

type ClinicalRoleTab = 'patient' | 'reception' | 'doctor' | 'laboratory';
type ReceptionStatus = 'REQUESTED' | 'CONFIRMED' | 'REJECTED';
type LabStatus = 'PENDING' | 'IN PROGRESS' | 'COMPLETED';

interface ReceptionQueueRow {
  id: string;
  patient: string;
  requestedSlot: string;
  doctor: string;
  status: ReceptionStatus;
  queueTag: string;
  billingNote: string;
}

interface LabQueueRow {
  id: string;
  patient: string;
  orderedBy: string;
  testName: string;
  status: LabStatus;
  resultSummary: string;
}

const ROLE_META: {
  id: ClinicalRoleTab;
  label: string;
  subtitle: string;
  accent: string;
}[] = [
  {
    id: 'patient',
    label: 'Patient',
    subtitle: 'Profile, appointment intake & notes',
    accent: '#55B7A6',
  },
  {
    id: 'reception',
    label: 'Reception',
    subtitle: 'REQUESTED -> CONFIRMED / REJECTED -> QUEUE',
    accent: '#6A9ED8',
  },
  {
    id: 'doctor',
    label: 'Doctor',
    subtitle: 'Focused consultation document workspace',
    accent: '#A5D6C4',
  },
  {
    id: 'laboratory',
    label: 'Laboratory',
    subtitle: 'PENDING -> IN PROGRESS -> COMPLETED',
    accent: '#D9AC6B',
  },
];

export function MediSphereFourRoles() {
  const [activeRole, setActiveRole] = useState<ClinicalRoleTab>('patient');

  // Shared interactive prototype queue state (strictly demo in-memory state)
  const [receptionQueue, setReceptionQueue] = useState<ReceptionQueueRow[]>(() =>
    MEDISPHERE_RECEPTION_QUEUE.map((row) => ({ ...row })),
  );
  const [labQueue, setLabQueue] = useState<LabQueueRow[]>(() =>
    MEDISPHERE_LAB_QUEUE.map((row) => ({ ...row })),
  );

  // Patient portal quick demo request
  const [slotInput, setSlotInput] = useState('12:15 PM · General Medicine');
  const [reasonInput, setReasonInput] = useState('Routine follow-up review & CBC check');
  const [patientSubmittedNote, setPatientSubmittedNote] = useState<string | null>(null);

  // Doctor focused consultation workspace
  const [symptoms, setSymptoms] = useState('Mild seasonal fatigue over 5 days; vitals stable.');
  const [assessment, setAssessment] = useState(
    'Preliminary check — review CBC & fasting blood glucose values.',
  );
  const [treatmentPlan, setTreatmentPlan] = useState(
    'Hydration guidance, balanced diet, follow-up review after lab completion.',
  );
  const [medicationNotes, setMedicationNotes] = useState(
    'Sample Row: Multivitamin 1 tab once daily after breakfast (Demo entry)',
  );
  const [followUpWindow, setFollowUpWindow] = useState('7 Days');
  const [consultationSavedAt, setConsultationSavedAt] = useState<string | null>(null);

  // Laboratory inline demo report preview
  const [previewLabId, setPreviewLabId] = useState<string | null>(null);

  const handlePatientRequest = (e: FormEvent) => {
    e.preventDefault();
    const nextNum = receptionQueue.length + 201;
    const newId = `APT-${nextNum}`;
    setReceptionQueue((prev) => [
      {
        id: newId,
        patient: 'Aarav Kulkarni (Demo)',
        requestedSlot: slotInput,
        doctor: 'Dr. Meera Deshpande (Demo)',
        status: 'REQUESTED',
        queueTag: 'Awaiting Confirmation',
        billingNote: `Pending Desk Confirmation · ${reasonInput.slice(0, 32)}`,
      },
      ...prev,
    ]);
    setPatientSubmittedNote(
      `Demo request ${newId} added to Reception queue with status REQUESTED.`,
    );
  };

  const updateReceptionStatus = (id: string, nextStatus: 'CONFIRMED' | 'REJECTED') => {
    setReceptionQueue((prev) =>
      prev.map((row, idx) => {
        if (row.id !== id) return row;
        return nextStatus === 'CONFIRMED'
          ? {
              ...row,
              status: 'CONFIRMED',
              queueTag: `QUEUE #0${idx + 1}`,
              billingNote: 'Consultation Fee Receipt Logged (Demo)',
            }
          : {
              ...row,
              status: 'REJECTED',
              queueTag: 'Reschedule Suggested',
              billingNote: 'Slot Declined · No Charge',
            };
      }),
    );
  };

  const advanceLabStatus = (id: string) => {
    setLabQueue((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (item.status === 'PENDING') {
          return {
            ...item,
            status: 'IN PROGRESS',
            resultSummary: 'Technician preparing sample values inside demo lab report editor.',
          };
        }
        if (item.status === 'IN PROGRESS') {
          return {
            ...item,
            status: 'COMPLETED',
            resultSummary: 'Demo Result Recorded · Printable summary unlocked for Patient & Doctor.',
          };
        }
        return item;
      }),
    );
  };

  const renderRoleIcon = (roleId: ClinicalRoleTab) => <RoleSvgIcon kind={roleId} size={16} />;

  const activePreviewLab = labQueue.find((row) => row.id === previewLabId) ?? null;

  return (
    <section id="ms-roles" className="ms-section">
      <div className="ms-container">
        <div className="ms-section-header">
          <span className="ms-eyebrow">03 // FOUR CONNECTED EXPERIENCES</span>
          <h2 className="ms-section-title">Designed for Each Participant in Care</h2>
          <p className="ms-section-desc">
            Switch between the four role workspaces to explore how appointment requests, queue
            transitions, focused consultation documentation, and laboratory report status stay
            coordinated in one client prototype.
          </p>
        </div>

        <div className="ms-role-tabs" role="tablist" aria-label="MediSphere role workspaces">
          {ROLE_META.map((role) => {
            const isSelected = activeRole === role.id;
            return (
              <button
                key={role.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveRole(role.id)}
                className={`ms-role-tab ${isSelected ? 'is-active' : ''}`}
              >
                <span className="ms-role-tab__head">
                  <span
                    className="ms-role-tab__icon"
                    style={{ color: role.accent }}
                  >
                    {renderRoleIcon(role.id)}
                  </span>
                  <span className="ms-role-tab__title">{role.label}</span>
                </span>
                <span className="ms-role-tab__sub">{role.subtitle}</span>
              </button>
            );
          })}
        </div>

        <div className="ms-workspace-panel" role="tabpanel">
          {activeRole === 'patient' && (
            <div className="ms-split-workspace">
              <div className="ms-card">
                <div className="ms-card__head">
                  <span className="ms-role-kicker">PATIENT PORTAL // DEMO PROFILE</span>
                  <span className="ms-badge ms-badge--teal">Seeded Patient State</span>
                </div>
                <h3 className="ms-card__title">Aarav Kulkarni (Demo)</h3>
                <p className="ms-card__meta">Patient ID: DEMO-PAT-104 · Care Team Connected</p>

                <div className="ms-info-list">
                  <div className="ms-info-row">
                    <span>Active Appointment</span>
                    <strong>10:30 AM · CONFIRMED (QUEUE #04)</strong>
                  </div>
                  <div className="ms-info-row">
                    <span>Assigned Clinician</span>
                    <strong>Dr. Meera Deshpande (Demo)</strong>
                  </div>
                  <div className="ms-info-row">
                    <span>Consultation Notes</span>
                    <strong>Saved Summary &amp; 7-Day Follow-Up Visible</strong>
                  </div>
                  <div className="ms-info-row">
                    <span>Laboratory Reports</span>
                    <strong>
                      {labQueue.filter((l) => l.status === 'COMPLETED').length} Completed /{' '}
                      {labQueue.length} Total Demo Orders
                    </strong>
                  </div>
                </div>
              </div>

              <form className="ms-card" onSubmit={handlePatientRequest}>
                <div className="ms-card__head">
                  <span className="ms-role-kicker">REQUEST NEW APPOINTMENT (DEMO)</span>
                  <span className="ms-badge ms-badge--blue">Routes to Reception</span>
                </div>
                <label className="ms-field">
                  <span>Preferred Clinic Slot</span>
                  <select
                    value={slotInput}
                    onChange={(e) => setSlotInput(e.target.value)}
                    className="ms-input"
                  >
                    <option value="12:15 PM · General Medicine">12:15 PM · General Medicine</option>
                    <option value="02:30 PM · Lab Review">02:30 PM · Lab Review</option>
                    <option value="04:00 PM · Follow-Up Visit">04:00 PM · Follow-Up Visit</option>
                  </select>
                </label>
                <label className="ms-field">
                  <span>Visit Context Note</span>
                  <input
                    type="text"
                    value={reasonInput}
                    onChange={(e) => setReasonInput(e.target.value)}
                    className="ms-input"
                  />
                </label>
                <button type="submit" className="ms-btn ms-btn--primary ms-btn--sm">
                  Submit Demo Appointment Request
                </button>
                {patientSubmittedNote && (
                  <p className="ms-feedback-note" role="status">
                    {patientSubmittedNote} Switch to the <strong>Reception</strong> tab to confirm
                    or reject it.
                  </p>
                )}
              </form>
            </div>
          )}

          {activeRole === 'reception' && (
            <div className="ms-card">
              <div className="ms-card__head">
                <div>
                  <span className="ms-role-kicker">RECEPTION DESK // APPOINTMENT LIFECYCLE</span>
                  <h3 className="ms-card__title">REQUESTED -&gt; CONFIRMED / REJECTED -&gt; QUEUE</h3>
                </div>
                <span className="ms-badge ms-badge--blue">Live Queue Simulation</span>
              </div>

              <div className="ms-queue-list">
                {receptionQueue.map((row) => (
                  <div key={row.id} className="ms-queue-row">
                    <div className="ms-queue-row__info">
                      <div className="ms-queue-row__top">
                        <strong>{row.patient}</strong>
                        <span className="ms-id-chip">{row.id}</span>
                        <span
                          className={`ms-status-tag ${
                            row.status === 'CONFIRMED'
                              ? 'is-confirmed'
                              : row.status === 'REJECTED'
                                ? 'is-rejected'
                                : 'is-requested'
                          }`}
                        >
                          {row.status}
                        </span>
                      </div>
                      <p className="ms-queue-row__sub">
                        {row.requestedSlot} · {row.doctor}
                      </p>
                      <p className="ms-queue-row__meta">
                        {row.queueTag} · {row.billingNote}
                      </p>
                    </div>

                    <div className="ms-queue-row__actions">
                      {row.status === 'REQUESTED' ? (
                        <>
                          <button
                            type="button"
                            className="ms-action-btn ms-action-btn--confirm"
                            onClick={() => updateReceptionStatus(row.id, 'CONFIRMED')}
                          >
                            <RoleSvgIcon kind="confirm" size={14} />
                            Confirm -&gt; Queue
                          </button>
                          <button
                            type="button"
                            className="ms-action-btn ms-action-btn--reject"
                            onClick={() => updateReceptionStatus(row.id, 'REJECTED')}
                          >
                            <RoleSvgIcon kind="reject" size={14} />
                            Reject
                          </button>
                        </>
                      ) : (
                        <span className="ms-locked-state">
                          <RoleSvgIcon kind="clock" size={14} />
                          {row.queueTag}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeRole === 'doctor' && (
            <div className="ms-doctor-workspace">
              <aside className="ms-card ms-doctor-context">
                <div className="ms-card__head">
                  <span className="ms-role-kicker">FOCUSED PATIENT CONTEXT</span>
                  <span className="ms-badge ms-badge--mint">Queue #04</span>
                </div>
                <h3 className="ms-card__title">Aarav Kulkarni (Demo)</h3>
                <p className="ms-card__meta">No sidebar clutter · Structured clinical view</p>
                <div className="ms-info-list">
                  <div className="ms-info-row">
                    <span>Demo Vitals Snapshot</span>
                    <strong>BP 118/76 · Pulse 74 bpm</strong>
                  </div>
                  <div className="ms-info-row">
                    <span>Listed Allergies</span>
                    <strong>None reported (Demo)</strong>
                  </div>
                  <div className="ms-info-row">
                    <span>Recent Lab Linked</span>
                    <strong>CBC (LAB-81) · Completed</strong>
                  </div>
                </div>
              </aside>

              <div className="ms-card ms-doctor-doc">
                <div className="ms-card__head">
                  <span className="ms-role-kicker">CONSULTATION DOCUMENT (DEMO EDITOR)</span>
                  <span className="ms-badge ms-badge--teal">In-Memory Save</span>
                </div>

                <div className="ms-doc-grid">
                  <label className="ms-field">
                    <span>Observed Symptoms</span>
                    <textarea
                      rows={2}
                      value={symptoms}
                      onChange={(e) => setSymptoms(e.target.value)}
                      className="ms-input ms-textarea"
                    />
                  </label>
                  <label className="ms-field">
                    <span>Clinical Notes &amp; Preliminary Assessment</span>
                    <textarea
                      rows={2}
                      value={assessment}
                      onChange={(e) => setAssessment(e.target.value)}
                      className="ms-input ms-textarea"
                    />
                  </label>
                  <label className="ms-field">
                    <span>Treatment Plan</span>
                    <input
                      type="text"
                      value={treatmentPlan}
                      onChange={(e) => setTreatmentPlan(e.target.value)}
                      className="ms-input"
                    />
                  </label>
                  <label className="ms-field">
                    <span>Medicines &amp; Dosage Row (Demo)</span>
                    <input
                      type="text"
                      value={medicationNotes}
                      onChange={(e) => setMedicationNotes(e.target.value)}
                      className="ms-input"
                    />
                  </label>
                  <label className="ms-field">
                    <span>Follow-Up Window</span>
                    <select
                      value={followUpWindow}
                      onChange={(e) => setFollowUpWindow(e.target.value)}
                      className="ms-input"
                    >
                      <option value="7 Days">7 Days · Standard Follow-Up</option>
                      <option value="14 Days">14 Days · Lab Re-check</option>
                      <option value="As Needed">As Needed</option>
                    </select>
                  </label>
                </div>

                <div className="ms-doc-footer">
                  <button
                    type="button"
                    className="ms-btn ms-btn--primary ms-btn--sm"
                    onClick={() =>
                      setConsultationSavedAt(
                        `Saved locally in demo store (${followUpWindow} follow-up noted).`,
                      )
                    }
                  >
                    <RoleSvgIcon kind="save" size={16} />
                    Save Consultation (Demo)
                  </button>
                  {consultationSavedAt && (
                    <span className="ms-feedback-inline" role="status">
                      {consultationSavedAt}
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeRole === 'laboratory' && (
            <div className="ms-card">
              <div className="ms-card__head">
                <div>
                  <span className="ms-role-kicker">LABORATORY BENCH // TEST REPORT WORKFLOW</span>
                  <h3 className="ms-card__title">PENDING -&gt; IN PROGRESS -&gt; COMPLETED</h3>
                </div>
                <span className="ms-badge ms-badge--amber">Manual Demo Report Entry</span>
              </div>

              <div className="ms-queue-list">
                {labQueue.map((item) => (
                  <div key={item.id} className="ms-queue-row">
                    <div className="ms-queue-row__info">
                      <div className="ms-queue-row__top">
                        <strong>{item.testName}</strong>
                        <span className="ms-id-chip">{item.id}</span>
                        <span
                          className={`ms-status-tag ${
                            item.status === 'COMPLETED'
                              ? 'is-confirmed'
                              : item.status === 'IN PROGRESS'
                                ? 'is-progress'
                                : 'is-requested'
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>
                      <p className="ms-queue-row__sub">
                        {item.patient} · Ordered by {item.orderedBy}
                      </p>
                      <p className="ms-queue-row__meta">{item.resultSummary}</p>
                    </div>

                    <div className="ms-queue-row__actions">
                      {item.status !== 'COMPLETED' ? (
                        <button
                          type="button"
                          className="ms-action-btn ms-action-btn--confirm"
                          onClick={() => advanceLabStatus(item.id)}
                        >
                          {item.status === 'PENDING' ? 'Start (IN PROGRESS)' : 'Complete Report'}
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="ms-action-btn ms-action-btn--preview"
                          onClick={() =>
                            setPreviewLabId((prev) => (prev === item.id ? null : item.id))
                          }
                        >
                          <RoleSvgIcon kind="print" size={14} />
                          {previewLabId === item.id ? 'Hide Preview' : 'Preview Demo Report'}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {activePreviewLab && (
                <div className="ms-report-preview" role="region" aria-label="Laboratory demo report preview">
                  <div className="ms-report-preview__head">
                    <span className="ms-role-kicker" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <RoleSvgIcon kind="file" size={14} />
                      PRINTABLE DEMO REPORT SHEET // {activePreviewLab.id}
                    </span>
                    <span className="ms-badge ms-badge--amber">Manual Prototype Entry Only</span>
                  </div>
                  <p className="ms-report-preview__title">{activePreviewLab.testName}</p>
                  <p className="ms-report-preview__body">
                    Patient: {activePreviewLab.patient} · Clinician: {activePreviewLab.orderedBy}
                  </p>
                  <p className="ms-report-preview__body">{activePreviewLab.resultSummary}</p>
                  <p className="ms-report-preview__disclaimer">
                    Illustrative report layout only — MediSphere does not connect to automated
                    diagnostic instruments or clinical laboratory hardware.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
