import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Download,
  Edit3,
  Save,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { exportReferralsCsv } from '../lib/risk';
import { ReferralStage } from '../types';

const STAGES: ReferralStage[] = [
  'flagged',
  'referred_to_phc',
  'seen_at_phc',
  'referred_higher',
  'closed',
];

export const ReferralsPage: React.FC = () => {
  const { snapshot, t, moveReferral } = useApp();
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');

  if (!snapshot) return null;

  const handleDrop = (stage: ReferralStage) => {
    if (draggingId) {
      moveReferral(draggingId, stage);
      setDraggingId(null);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-teal-deep">
            {t.nav.referrals}
          </h1>
          <p className="text-sm text-teal-muted mt-0.5">
            Track referrals from ASHA flag to PHC review and closure. Drag cards or use quick stage buttons.
          </p>
        </div>

        <button
          type="button"
          onClick={() => exportReferralsCsv(snapshot.referrals)}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-sand bg-card text-xs font-semibold text-teal-deep hover:bg-teal-soft transition-colors"
        >
          <Download className="w-4 h-4" />
          Export referrals CSV
        </button>
      </div>

      {/* Pipeline columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4 items-start">
        {STAGES.map((stage, stageIdx) => {
          const cards = snapshot.referrals.filter((r) => r.stage === stage);
          const nextStage = STAGES[stageIdx + 1];

          return (
            <section
              key={stage}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(stage)}
              aria-label={t.stages[stage]}
              className="bg-card border border-sand rounded-xl p-3.5 shadow-card min-h-[340px] flex flex-col gap-3"
            >
              <div className="flex items-center justify-between border-b border-sand pb-2">
                <h2 className="font-display text-sm font-bold text-teal-deep">
                  {t.stages[stage]}
                </h2>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-teal-soft text-teal-deep">
                  {cards.length}
                </span>
              </div>

              <div className="space-y-3 flex-1">
                {cards.map((ref) => {
                  const isEditing = editingNoteId === ref.id;
                  return (
                    <article
                      key={ref.id}
                      draggable
                      onDragStart={() => setDraggingId(ref.id)}
                      onDragEnd={() => setDraggingId(null)}
                      className={`rounded-xl border p-3 text-xs space-y-2 cursor-grab active:cursor-grabbing transition-shadow hover:shadow-soft ${
                        ref.overdue
                          ? 'bg-risk-redBg/70 border-risk-red/50'
                          : 'bg-cream/80 border-sand'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <Link
                          to={`/mothers/${ref.motherId}`}
                          className="font-display font-bold text-sm text-teal-deep hover:underline whitespace-nowrap"
                        >
                          {ref.motherId}
                        </Link>
                        {ref.overdue ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-risk-red text-white font-bold text-[10px] whitespace-nowrap shrink-0">
                            <AlertTriangle className="w-3 h-3 shrink-0" />
                            Overdue · {ref.daysWaiting}d
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] text-teal-muted whitespace-nowrap shrink-0">
                            <Clock className="w-3 h-3 shrink-0" />
                            {ref.daysWaiting}d waiting
                          </span>
                        )}
                      </div>

                      <div className="text-[11px] font-semibold text-teal-mid">
                        {ref.villageName} · {ref.referredByAshaName}
                      </div>

                      <p className="text-teal-deep leading-snug">{ref.reason}</p>

                      {/* Editable Note */}
                      {isEditing ? (
                        <div className="space-y-1.5">
                          <textarea
                            rows={2}
                            value={noteDraft}
                            onChange={(e) => setNoteDraft(e.target.value)}
                            aria-label="Referral note"
                            className="w-full rounded-lg border border-sand bg-card p-1.5 text-xs text-teal-deep"
                          />
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                moveReferral(ref.id, ref.stage, noteDraft);
                                setEditingNoteId(null);
                              }}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded bg-teal-deep text-white text-[11px] font-semibold"
                            >
                              <Save className="w-3 h-3" />
                              Save note
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingNoteId(null)}
                              className="px-2 py-1 rounded border border-sand text-[11px]"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="bg-card/80 border border-sand/80 rounded-lg p-2 text-[11px] text-teal-muted flex items-start justify-between gap-2">
                          <span>{ref.notes}</span>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingNoteId(ref.id);
                              setNoteDraft(ref.notes);
                            }}
                            aria-label={`Edit note for ${ref.id}`}
                            className="text-teal-mid hover:text-teal-deep shrink-0"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}

                      <div className="text-[10px] text-teal-muted">Date: {ref.createdDate}</div>

                      {/* Quick Actions */}
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        {stage !== 'seen_at_phc' && stage !== 'closed' && (
                          <button
                            type="button"
                            onClick={() => moveReferral(ref.id, 'seen_at_phc')}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-deep text-white text-[11px] font-semibold hover:bg-teal-dark"
                          >
                            <CheckCircle2 className="w-3 h-3" />
                            Mark as seen
                          </button>
                        )}
                        {nextStage && (
                          <button
                            type="button"
                            onClick={() => moveReferral(ref.id, nextStage)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-sand bg-card text-teal-deep text-[11px] font-semibold hover:bg-teal-soft"
                          >
                            Next
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })}

                {cards.length === 0 && (
                  <div className="text-xs text-teal-muted text-center py-8 border border-dashed border-sand rounded-xl">
                    Drop a referral here
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
