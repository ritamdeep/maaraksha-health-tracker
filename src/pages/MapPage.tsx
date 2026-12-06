import React, { useMemo, useState } from 'react';
import { ArrowRight, Calendar, Filter, Layers, MapPin, UserCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { RiskBadge } from '../components/RiskBadge';
import { VillageLeafletMap } from '../components/VillageLeafletMap';
import { useApp } from '../context/AppContext';
import { RiskStatus } from '../types';

export const MapPage: React.FC = () => {
  const { snapshot, t, demoMotherId } = useApp();
  const navigate = useNavigate();

  const [riskFilter, setRiskFilter] = useState<'all' | RiskStatus>('all');
  const [ashaFilter, setAshaFilter] = useState<string>('all');
  const [timeRange, setTimeRange] = useState<'today' | '7d' | '14d'>('today');
  const [viewMode, setViewMode] = useState<'risk' | 'heat'>('risk');
  const [selectedVillageId, setSelectedVillageId] = useState<string>('V1');

  const filteredMothers = useMemo(() => {
    if (!snapshot) return [];
    return snapshot.mothers.filter((m) => {
      if (riskFilter !== 'all' && m.status !== riskFilter) return false;
      if (ashaFilter !== 'all' && m.assignedAshaId !== ashaFilter) return false;
      if (timeRange === 'today' && m.status !== 'green' && (m.lastAlertMinutesAgo ?? 9999) > 1440) {
        return true; // keep enrolled mothers visible while filtering alerts by range
      }
      return true;
    });
  }, [snapshot, riskFilter, ashaFilter, timeRange]);

  if (!snapshot) return null;

  const selectedVillage =
    snapshot.villages.find((v) => v.id === selectedVillageId) ?? snapshot.villages[0];

  const villageMothers = filteredMothers.filter((m) => m.villageId === selectedVillage.id);
  const villageAshas = snapshot.ashas.filter((a) => selectedVillage.ashaIds.includes(a.id));

  const redCount = villageMothers.filter((m) => m.status === 'red').length;
  const yellowCount = villageMothers.filter((m) => m.status === 'yellow').length;
  const greenCount = villageMothers.filter((m) => m.status === 'green').length;

  const pulseVillageId = demoMotherId
    ? snapshot.mothers.find((m) => m.id === demoMotherId)?.villageId ?? null
    : null;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-teal-deep">
            {t.nav.map}
          </h1>
          <p className="text-sm text-teal-muted mt-0.5">
            {snapshot.phcName}, {snapshot.district} district, {snapshot.state} · Click a village circle to inspect mothers
          </p>
        </div>

        {/* Mode toggle: Risk now vs Alerts last 7 days */}
        <div
          className="inline-flex rounded-xl border border-sand bg-card p-1 shadow-card"
          role="group"
          aria-label="Map layer mode"
        >
          <button
            type="button"
            onClick={() => setViewMode('risk')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              viewMode === 'risk'
                ? 'bg-teal-deep text-white'
                : 'text-teal-muted hover:text-teal-deep'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            Risk now
          </button>
          <button
            type="button"
            onClick={() => setViewMode('heat')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              viewMode === 'heat'
                ? 'bg-orange-dark text-white'
                : 'text-teal-muted hover:text-teal-deep'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Alerts last 7 days
          </button>
        </div>
      </div>

      {/* Filters bar */}
      <div className="bg-card border border-sand rounded-xl p-4 shadow-card flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-teal-deep">
          <Filter className="w-4 h-4 text-teal-mid" />
          Filters:
        </div>

        <label className="text-xs text-teal-muted flex items-center gap-2">
          <span>Risk level</span>
          <select
            value={riskFilter}
            onChange={(e) => setRiskFilter(e.target.value as 'all' | RiskStatus)}
            className="rounded-lg border border-sand bg-cream px-2.5 py-1.5 text-xs font-medium text-teal-deep"
          >
            <option value="all">All levels</option>
            <option value="red">Red — Visit first</option>
            <option value="yellow">Yellow — Check soon</option>
            <option value="green">Green — Routine</option>
          </select>
        </label>

        <label className="text-xs text-teal-muted flex items-center gap-2">
          <span>ASHA</span>
          <select
            value={ashaFilter}
            onChange={(e) => setAshaFilter(e.target.value)}
            className="rounded-lg border border-sand bg-cream px-2.5 py-1.5 text-xs font-medium text-teal-deep"
          >
            <option value="all">All 8 ASHAs</option>
            {snapshot.ashas.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>
        </label>

        <label className="text-xs text-teal-muted flex items-center gap-2">
          <Calendar className="w-3.5 h-3.5 text-teal-mid" />
          <span>Time range</span>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as 'today' | '7d' | '14d')}
            className="rounded-lg border border-sand bg-cream px-2.5 py-1.5 text-xs font-medium text-teal-deep"
          >
            <option value="today">Today</option>
            <option value="7d">Last 7 days</option>
            <option value="14d">Last 14 days</option>
          </select>
        </label>
      </div>

      {/* Map + Side Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 bg-card border border-sand rounded-xl p-3 shadow-card">
          <VillageLeafletMap
            villages={snapshot.villages}
            mothers={filteredMothers}
            selectedVillageId={selectedVillage.id}
            onSelectVillage={setSelectedVillageId}
            mode={viewMode}
            heightClass="h-[460px]"
            pulseVillageId={pulseVillageId}
          />
          <div className="flex flex-wrap gap-2 mt-3">
            {snapshot.villages.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setSelectedVillageId(v.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                  selectedVillage.id === v.id
                    ? 'bg-teal-deep text-white border-teal-deep'
                    : 'bg-cream text-teal-deep border-sand hover:bg-teal-tint/40'
                }`}
              >
                {v.name}
              </button>
            ))}
          </div>
        </div>

        {/* Village Details Side Panel */}
        <aside
          className="lg:col-span-4 bg-card border border-sand rounded-xl p-5 shadow-card space-y-4"
          aria-label="Selected village details"
        >
          <div className="border-b border-sand pb-3">
            <div className="text-xs font-semibold uppercase tracking-wide text-teal-mid">
              {selectedVillage.block}
            </div>
            <h2 className="font-display text-xl font-bold text-teal-deep mt-0.5">
              {selectedVillage.name}
            </h2>
            <div className="mt-2 flex flex-wrap gap-3 text-xs text-teal-muted">
              <span className="inline-flex items-center gap-1">
                <UserCheck className="w-3.5 h-3.5 text-teal-mid" />
                {villageAshas.map((a) => a.name).join(', ')}
              </span>
            </div>
            <div className="mt-1 text-xs text-teal-muted">
              Last ASHA visit: <strong className="text-teal-deep">{selectedVillage.lastAshaVisit}</strong> ·{' '}
              7d alerts: <strong className="text-teal-deep">{selectedVillage.alertsLast7Days}</strong>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-risk-redBg border border-risk-red/20 p-2">
              <div className="font-display text-lg font-bold text-risk-red">{redCount}</div>
              <div className="text-[11px] font-medium text-risk-red">Visit first</div>
            </div>
            <div className="rounded-lg bg-risk-yellowBg border border-risk-yellow p-2">
              <div className="font-display text-lg font-bold text-risk-yellowText">{yellowCount}</div>
              <div className="text-[11px] font-medium text-risk-yellowText">Check soon</div>
            </div>
            <div className="rounded-lg bg-risk-greenBg border border-risk-green/20 p-2">
              <div className="font-display text-lg font-bold text-risk-green">{greenCount}</div>
              <div className="text-[11px] font-medium text-risk-green">Routine</div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-teal-muted mb-2">
              Enrolled mothers ({villageMothers.length})
            </h3>
            {villageMothers.length === 0 ? (
              <p className="text-xs text-teal-muted py-4 text-center bg-cream rounded-lg border border-sand">
                No mothers match the selected filters in this village.
              </p>
            ) : (
              <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {villageMothers.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => navigate(`/mothers/${m.id}`)}
                    className="w-full text-left rounded-xl border border-sand bg-cream/70 hover:bg-teal-soft/60 p-3 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-bold text-sm text-teal-deep">
                        {m.id}
                      </span>
                      <RiskBadge status={m.status} />
                    </div>
                    <p className="text-xs text-teal-muted mt-1 line-clamp-2">{m.plainReason}</p>
                    <div className="flex items-center justify-between text-[11px] text-teal-mid font-medium mt-1.5">
                      <span>{m.gestationalWeeks} weeks</span>
                      <span className="inline-flex items-center gap-0.5">
                        Open detail <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
