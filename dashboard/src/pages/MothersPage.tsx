import React, { useMemo, useState } from 'react';
import { ArrowDownUp, ArrowRight, Download, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { RiskBadge } from '../components/RiskBadge';
import { useApp } from '../context/AppContext';
import { exportMothersCsv, getRiskWeight, getStageLabel } from '../lib/risk';
import { RiskStatus } from '../types';

type SortField = 'id' | 'status' | 'weeks' | 'village' | 'lastAlert';

export const MothersPage: React.FC = () => {
  const { snapshot, language, t, demoMotherId } = useApp();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | RiskStatus>('all');
  const [villageFilter, setVillageFilter] = useState<string>('all');
  const [ashaFilter, setAshaFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortField>('status');
  const [sortAsc, setSortAsc] = useState(false);

  const mothers = useMemo(() => {
    if (!snapshot) return [];
    const filtered = snapshot.mothers.filter((m) => {
      if (statusFilter !== 'all' && m.status !== statusFilter) return false;
      if (villageFilter !== 'all' && m.villageId !== villageFilter) return false;
      if (ashaFilter !== 'all' && m.assignedAshaId !== ashaFilter) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const match =
          m.id.toLowerCase().includes(q) ||
          m.villageName.toLowerCase().includes(q) ||
          m.assignedAshaName.toLowerCase().includes(q) ||
          m.plainReason.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (sortBy === 'status') {
        cmp = getRiskWeight(a.status) - getRiskWeight(b.status);
      } else if (sortBy === 'id') {
        cmp = a.id.localeCompare(b.id);
      } else if (sortBy === 'weeks') {
        cmp = a.gestationalWeeks - b.gestationalWeeks;
      } else if (sortBy === 'village') {
        cmp = a.villageName.localeCompare(b.villageName);
      } else if (sortBy === 'lastAlert') {
        cmp = (b.lastAlertMinutesAgo ?? 99999) - (a.lastAlertMinutesAgo ?? 99999);
      }
      return sortAsc ? cmp : -cmp;
    });
  }, [snapshot, query, statusFilter, villageFilter, ashaFilter, sortBy, sortAsc]);

  if (!snapshot) return null;

  const toggleSort = (field: SortField) => {
    if (sortBy === field) {
      setSortAsc((v) => !v);
    } else {
      setSortBy(field);
      setSortAsc(field === 'id' || field === 'village');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-teal-deep">
            {t.nav.mothers} ({mothers.length})
          </h1>
          <p className="text-sm text-teal-muted mt-0.5">
            Anonymised mother IDs only · Every status includes its plain-language reason
          </p>
        </div>
        <button
          type="button"
          onClick={() => exportMothersCsv(mothers)}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-sand bg-card text-xs font-semibold text-teal-deep hover:bg-teal-soft transition-colors"
        >
          <Download className="w-4 h-4" />
          Export filtered CSV
        </button>
      </div>

      {/* Filter bar */}
      <div className="bg-card border border-sand rounded-xl p-4 shadow-card grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-teal-muted absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ID (MR-0007), village, ASHA..."
            aria-label="Search mothers"
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-sand bg-cream text-xs text-teal-deep placeholder:text-teal-muted/70"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | RiskStatus)}
          aria-label="Filter by status"
          className="rounded-lg border border-sand bg-cream px-3 py-2 text-xs font-medium text-teal-deep"
        >
          <option value="all">All statuses (G/Y/R)</option>
          <option value="red">Red — Visit first</option>
          <option value="yellow">Yellow — Check soon</option>
          <option value="green">Green — Routine</option>
        </select>

        <select
          value={villageFilter}
          onChange={(e) => setVillageFilter(e.target.value)}
          aria-label="Filter by village"
          className="rounded-lg border border-sand bg-cream px-3 py-2 text-xs font-medium text-teal-deep"
        >
          <option value="all">All 7 villages</option>
          {snapshot.villages.map((v) => (
            <option key={v.id} value={v.id}>
              {v.name}
            </option>
          ))}
        </select>

        <select
          value={ashaFilter}
          onChange={(e) => setAshaFilter(e.target.value)}
          aria-label="Filter by assigned ASHA"
          className="rounded-lg border border-sand bg-cream px-3 py-2 text-xs font-medium text-teal-deep"
        >
          <option value="all">All 8 ASHAs</option>
          {snapshot.ashas.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-card border border-sand rounded-xl shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-teal-soft/60 border-b border-sand text-xs font-semibold text-teal-deep">
                <th className="py-3 px-4">
                  <button
                    type="button"
                    onClick={() => toggleSort('id')}
                    className="inline-flex items-center gap-1 hover:text-orange-dark"
                  >
                    ID <ArrowDownUp className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-3 px-4">
                  <button
                    type="button"
                    onClick={() => toggleSort('village')}
                    className="inline-flex items-center gap-1 hover:text-orange-dark"
                  >
                    Village <ArrowDownUp className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-3 px-4">
                  <button
                    type="button"
                    onClick={() => toggleSort('weeks')}
                    className="inline-flex items-center gap-1 hover:text-orange-dark"
                  >
                    Weeks <ArrowDownUp className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-3 px-4">
                  <button
                    type="button"
                    onClick={() => toggleSort('status')}
                    className="inline-flex items-center gap-1 hover:text-orange-dark"
                  >
                    Status <ArrowDownUp className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-3 px-4">
                  <button
                    type="button"
                    onClick={() => toggleSort('lastAlert')}
                    className="inline-flex items-center gap-1 hover:text-orange-dark"
                  >
                    Last alert <ArrowDownUp className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-3 px-4">Last ASHA visit</th>
                <th className="py-3 px-4">Assigned ASHA</th>
                <th className="py-3 px-4">Referral status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand">
              {mothers.map((m) => (
                <tr
                  key={m.id}
                  onClick={() => navigate(`/mothers/${m.id}`)}
                  className={`cursor-pointer transition-colors hover:bg-teal-soft/40 ${
                    demoMotherId === m.id ? 'bg-risk-redBg/50' : ''
                  }`}
                >
                  <td className="py-3 px-4 font-display font-bold text-teal-deep whitespace-nowrap">
                    {m.id}
                  </td>
                  <td className="py-3 px-4 text-xs text-teal-deep whitespace-nowrap">
                    {m.villageName}
                  </td>
                  <td className="py-3 px-4 text-xs text-teal-muted whitespace-nowrap">
                    {m.gestationalWeeks} wks
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <RiskBadge status={m.status} pulse={demoMotherId === m.id} />
                  </td>
                  <td className="py-3 px-4 text-xs text-teal-muted whitespace-nowrap">
                    {m.lastAlertAt ?? '—'}
                  </td>
                  <td className="py-3 px-4 text-xs text-teal-muted whitespace-nowrap">
                    {m.lastAshaVisit}
                  </td>
                  <td className="py-3 px-4 text-xs text-teal-deep whitespace-nowrap">
                    {m.assignedAshaName}
                  </td>
                  <td className="py-3 px-4 text-xs whitespace-nowrap">
                    <span
                      className={`px-2 py-0.5 rounded-md font-medium ${
                        m.referralStage === 'none'
                          ? 'text-teal-muted'
                          : 'bg-teal-tint/50 text-teal-deep'
                      }`}
                    >
                      {getStageLabel(m.referralStage, language)}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/mothers/${m.id}`);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-teal-mid hover:text-teal-deep"
                    >
                      {t.sections.viewMother}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
              {mothers.length === 0 && (
                <tr>
                  <td colSpan={9} className="py-8 text-center text-sm text-teal-muted">
                    No mothers match the current search or filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
