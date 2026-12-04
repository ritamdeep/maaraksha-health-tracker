import React from 'react';
import { Printer, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getRiskWeight } from '../lib/risk';
import { RiskBadge } from './RiskBadge';

export const PrintVisitListModal: React.FC = () => {
  const { snapshot, printModalOpen, setPrintModalOpen, t } = useApp();

  if (!printModalOpen || !snapshot) return null;

  const prioritized = [...snapshot.mothers]
    .filter((m) => m.status === 'red' || m.status === 'yellow')
    .sort((a, b) => getRiskWeight(b.status) - getRiskWeight(a.status));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-teal-deep/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="print-modal-title"
    >
      <div className="bg-card border border-sand rounded-2xl shadow-soft max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6">
        <div className="flex items-start justify-between gap-4 border-b border-sand pb-4 no-print">
          <div>
            <h2 id="print-modal-title" className="text-xl font-bold text-teal-deep">
              Daily Visit-First List · {snapshot.phcName}
            </h2>
            <p className="text-sm text-teal-muted">
              One-page printable summary for PHC Medical Officer / ANM & ASHA morning huddle
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-dark text-white text-sm font-semibold hover:bg-orange-accent transition-colors"
            >
              <Printer className="w-4 h-4" />
              Print page
            </button>
            <button
              type="button"
              onClick={() => setPrintModalOpen(false)}
              className="p-2 rounded-lg border border-sand text-teal-deep hover:bg-cream"
              aria-label="Close print preview"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-teal-muted border-b border-sand pb-2">
            <span className="font-semibold text-teal-deep">
              {snapshot.phcName}, {snapshot.district} ({snapshot.state})
            </span>
            <span>Generated: Dec 04, 2026 · {t.demoBadge}</span>
          </div>

          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-teal-deep text-teal-deep">
                <th className="py-2 pr-3">Priority</th>
                <th className="py-2 pr-3">Mother ID</th>
                <th className="py-2 pr-3">Village</th>
                <th className="py-2 pr-3">Weeks</th>
                <th className="py-2 pr-3">Assigned ASHA</th>
                <th className="py-2">Plain-Language Reason</th>
              </tr>
            </thead>
            <tbody>
              {prioritized.map((m) => (
                <tr key={m.id} className="border-b border-sand align-top">
                  <td className="py-2.5 pr-3">
                    <RiskBadge status={m.status} />
                  </td>
                  <td className="py-2.5 pr-3 font-semibold text-teal-deep">{m.id}</td>
                  <td className="py-2.5 pr-3">{m.villageName}</td>
                  <td className="py-2.5 pr-3">{m.gestationalWeeks}w</td>
                  <td className="py-2.5 pr-3">{m.assignedAshaName}</td>
                  <td className="py-2.5 text-teal-muted">{m.plainReason}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="text-xs text-teal-muted pt-2 border-t border-sand">
            <strong>Safety note:</strong> {t.safety.screeningDisclaimer} · {t.safety.footerConsent}
          </p>
        </div>
      </div>
    </div>
  );
};
