import React from 'react';
import { Clock, HeartHandshake, MapPin, RefreshCw, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AshaTeamPage: React.FC = () => {
  const { snapshot, t } = useApp();
  if (!snapshot) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-teal-deep">
            {t.nav.ashaTeam}
          </h1>
          <p className="text-sm text-teal-muted mt-0.5">
            {snapshot.ashas.length} ASHAs across {snapshot.villages.length} villages · Built as a respectful support tool, not a surveillance tool
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-xl bg-teal-soft border border-teal-tint px-3.5 py-2 text-xs font-medium text-teal-deep">
          <HeartHandshake className="w-4 h-4 text-teal-mid" />
          MaaRaksha helps the ASHA reach the right mother first.
        </div>
      </div>

      {/* ASHA Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {snapshot.ashas.map((asha) => {
          const assignedMothers = snapshot.mothers.filter(
            (m) => m.assignedAshaId === asha.id
          );
          const red = assignedMothers.filter((m) => m.status === 'red').length;
          const yellow = assignedMothers.filter((m) => m.status === 'yellow').length;
          const green = assignedMothers.filter((m) => m.status === 'green').length;
          const villages = snapshot.villages
            .filter((v) => asha.villageIds.includes(v.id))
            .map((v) => v.name.replace(' (Demo)', ''));

          return (
            <article
              key={asha.id}
              className="bg-card border border-sand rounded-xl p-4 shadow-card flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="font-display font-bold text-base text-teal-deep">
                      {asha.name}
                    </h2>
                    <div className="text-xs text-teal-muted flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-teal-mid shrink-0" />
                      <span>{villages.join(', ')}</span>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                      asha.phoneSynced
                        ? 'bg-risk-greenBg text-risk-green'
                        : 'bg-risk-yellowBg text-risk-yellowText'
                    }`}
                  >
                    <RefreshCw className="w-3 h-3" />
                    {asha.phoneSynced ? 'Synced' : 'Queued'}
                  </span>
                </div>

                {/* Red / Yellow / Green split */}
                <div className="grid grid-cols-3 gap-1.5 text-center pt-1">
                  <div className="rounded-lg bg-risk-redBg p-1.5">
                    <div className="font-display font-bold text-sm text-risk-red">{red}</div>
                    <div className="text-[10px] font-medium text-risk-red">Visit first</div>
                  </div>
                  <div className="rounded-lg bg-risk-yellowBg p-1.5">
                    <div className="font-display font-bold text-sm text-risk-yellowText">
                      {yellow}
                    </div>
                    <div className="text-[10px] font-medium text-risk-yellowText">Check soon</div>
                  </div>
                  <div className="rounded-lg bg-risk-greenBg p-1.5">
                    <div className="font-display font-bold text-sm text-risk-green">{green}</div>
                    <div className="text-[10px] font-medium text-risk-green">Routine</div>
                  </div>
                </div>
              </div>

              <div className="border-t border-sand pt-3 grid grid-cols-2 gap-2 text-xs text-teal-muted">
                <div className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-teal-mid" />
                  <span>
                    <strong className="text-teal-deep">{assignedMothers.length}</strong> mothers
                  </span>
                </div>
                <div>
                  Visits (wk): <strong className="text-teal-deep">{asha.visitsThisWeek}</strong>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-teal-mid" />
                  <span>
                    Avg <strong className="text-teal-deep">{asha.avgResponseHours}h</strong>
                  </span>
                </div>
                <div className="truncate" title={asha.lastSyncedLabel}>
                  Sync: <strong className="text-teal-deep">{asha.lastSyncedLabel}</strong>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
