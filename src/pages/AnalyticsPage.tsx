import React, { useMemo } from 'react';
import { Info, MessageSquareQuote, ShieldCheck } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../context/AppContext';

export const AnalyticsPage: React.FC = () => {
  const { snapshot, t } = useApp();

  const derived = useMemo(() => {
    if (!snapshot) return null;

    // Split precision by ASHA
    const ashaPrecision = snapshot.ashas.map((asha) => {
      const aAlerts = snapshot.alerts.filter(
        (a) => a.ashaId === asha.id && a.ashaOutcome !== 'pending'
      );
      const confirmed = aAlerts.filter((a) => a.ashaOutcome === 'confirmed').length;
      const rate = aAlerts.length > 0 ? Math.round((confirmed / aAlerts.length) * 100) : 80;
      const assignedMothers = snapshot.mothers.filter((m) => m.assignedAshaId === asha.id);
      const pendingVisits = assignedMothers.filter(
        (m) => m.status === 'red' || m.status === 'yellow'
      ).length;

      return {
        id: asha.id,
        name: asha.name.replace(' (demo)', ''),
        confirmationRatePct: rate,
        mothersCount: assignedMothers.length,
        visitsDone: asha.visitsThisWeek,
        pending: pendingVisits,
      };
    });

    // Alerts by village
    const alertsByVillage = snapshot.villages.map((v) => ({
      village: v.name.replace(' (Demo)', ''),
      count: snapshot.alerts.filter((a) => a.villageId === v.id).length,
    }));

    // Alerts by time of day
    const bucketOrder: Array<
      'Night (10p–6a)' | 'Morning (6a–12p)' | 'Afternoon (12p–6p)' | 'Evening (6p–10p)'
    > = [
      'Night (10p–6a)',
      'Morning (6a–12p)',
      'Afternoon (12p–6p)',
      'Evening (6p–10p)',
    ];
    const alertsByTime = bucketOrder.map((bucket) => ({
      bucket,
      count: snapshot.alerts.filter((a) => a.timeOfDayBucket === bucket).length,
    }));

    // Soft-check to hard-alert funnel
    const totalSoftChecks = snapshot.alerts.length;
    const resolvedAtSoft = snapshot.alerts.filter(
      (a) => a.softCheck.resolvedAtSoftCheck
    ).length;
    const escalatedHard = snapshot.alerts.filter((a) => Boolean(a.hardAlert)).length;
    const confirmedByAsha = snapshot.alerts.filter(
      (a) => a.hardAlert && a.ashaOutcome === 'confirmed'
    ).length;

    const latestConfirmationPct =
      snapshot.analytics.precisionTrend[snapshot.analytics.precisionTrend.length - 1]
        ?.confirmationRatePct ?? 84;

    return {
      ashaPrecision,
      alertsByVillage,
      alertsByTime,
      funnel: {
        totalSoftChecks,
        resolvedAtSoft,
        escalatedHard,
        confirmedByAsha,
      },
      latestConfirmationPct,
    };
  }, [snapshot]);

  if (!snapshot || !derived) return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-teal-deep">
          {t.nav.analytics}
        </h1>
        <p className="text-sm text-teal-muted mt-0.5">
          Four pilot success metrics tracking alert trustworthiness, speed, and ASHA/mother experience
        </p>
      </div>

      {/* Required Pilot Banner */}
      <div
        role="note"
        className="rounded-xl border border-teal-mid/30 bg-teal-soft px-4 py-3 flex items-center gap-2.5 text-sm font-medium text-teal-deep"
      >
        <Info className="w-4 h-4 text-teal-mid shrink-0" aria-hidden="true" />
        <span>{t.safety.pilotBanner}</span>
      </div>

      {/* 4 Pilot Success Metric Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 1. False alerts per mother per week */}
        <section className="bg-card border border-sand rounded-xl p-5 shadow-card space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-bold text-teal-deep">
                1. False alerts per mother per week
              </h2>
              <p className="text-xs text-teal-muted">
                Personal baselines + motion gating reduce unnecessary buzzes below 0.5/wk target
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-risk-greenBg text-risk-green font-display font-bold text-sm whitespace-nowrap shrink-0">
              0.31 / wk
            </span>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={snapshot.analytics.falseAlertsWeekly}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E3D6C0" />
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#44605E' }} />
                <YAxis domain={[0, 1.1]} tick={{ fontSize: 11, fill: '#44605E' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFDF9',
                    borderColor: '#E3D6C0',
                    borderRadius: '10px',
                    fontSize: '12px',
                  }}
                />
                <ReferenceLine
                  y={0.5}
                  stroke="#B4501F"
                  strokeDasharray="4 4"
                  label={{ value: 'Target ≤ 0.5', position: 'right', fill: '#B4501F', fontSize: 11 }}
                />
                <Line
                  type="monotone"
                  dataKey="falseAlertsPerMother"
                  name="False alerts / mother / wk"
                  stroke="#123B3A"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#E8743B' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* 2. Alert precision / ASHA confirmation rate */}
        <section className="bg-card border border-sand rounded-xl p-5 shadow-card space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-bold text-teal-deep">
                2. Alert precision (ASHA confirmation rate)
              </h2>
              <p className="text-xs text-teal-muted">
                Share of hard alerts confirmed as genuine concerns on ASHA follow-up
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-teal-soft text-teal-deep font-display font-bold text-sm">
              {derived.latestConfirmationPct}%
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={snapshot.analytics.precisionTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E3D6C0" />
                  <XAxis dataKey="week" tick={{ fontSize: 10, fill: '#44605E' }} />
                  <YAxis domain={[40, 100]} tick={{ fontSize: 10, fill: '#44605E' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFDF9',
                      borderColor: '#E3D6C0',
                      borderRadius: '10px',
                      fontSize: '12px',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="confirmationRatePct"
                    name="Confirmation %"
                    stroke="#1B7A58"
                    strokeWidth={2.5}
                    dot={{ r: 3.5, fill: '#1B7A58' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-1.5">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-teal-muted">
                Split by ASHA
              </div>
              {derived.ashaPrecision.map((row) => (
                <div key={row.id} className="text-xs space-y-0.5">
                  <div className="flex justify-between">
                    <span className="text-teal-deep font-medium">{row.name}</span>
                    <span className="font-bold text-teal-deep">{row.confirmationRatePct}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-cream rounded-full overflow-hidden border border-sand/60">
                    <div
                      className="h-full bg-teal-mid rounded-full"
                      style={{ width: `${row.confirmationRatePct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Time from alert to ASHA action */}
        <section className="bg-card border border-sand rounded-xl p-5 shadow-card space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-bold text-teal-deep">
                3. Time from alert to ASHA action (hours)
              </h2>
              <p className="text-xs text-teal-muted">
                Distribution from hard alert call to ASHA phone log or visit
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-teal-soft text-teal-deep font-display font-bold text-sm">
              Median 1.8h
            </span>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={snapshot.analytics.responseTimeHistogram}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E3D6C0" />
                <XAxis dataKey="bucket" tick={{ fontSize: 11, fill: '#44605E' }} />
                <YAxis tick={{ fontSize: 11, fill: '#44605E' }} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFDF9',
                    borderColor: '#E3D6C0',
                    borderRadius: '10px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" name="Alerts acted on" fill="#2B6663" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* 4. Mother & ASHA feedback */}
        <section className="bg-card border border-sand rounded-xl p-5 shadow-card space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-bold text-teal-deep">
                4. Mother & ASHA feedback (usability, trust, workload)
              </h2>
              <p className="text-xs text-teal-muted">
                Structured pilot survey scores (out of 5) and field voices
              </p>
            </div>
            <ShieldCheck className="w-5 h-5 text-teal-mid shrink-0" />
          </div>

          <div className="space-y-2.5">
            {snapshot.analytics.feedbackScores.map((item) => (
              <div key={item.metric} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-teal-deep">
                    {item.metric}{' '}
                    <span className="text-teal-muted">({item.respondentGroup})</span>
                  </span>
                  <span className="font-display font-bold text-teal-deep">
                    {item.scoreOutOf5.toFixed(1)} / 5
                  </span>
                </div>
                <div className="h-2.5 w-full bg-cream rounded-full border border-sand overflow-hidden">
                  <div
                    className="h-full bg-orange-accent rounded-full"
                    style={{ width: `${(item.scoreOutOf5 / 5) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2 pt-1">
            {snapshot.analytics.quotes.map((q) => (
              <blockquote
                key={q.id}
                className="rounded-xl border border-sand bg-cream/70 p-3 text-xs space-y-1"
              >
                <p className="text-teal-deep italic flex items-start gap-1.5">
                  <MessageSquareQuote className="w-4 h-4 text-orange-dark shrink-0 mt-0.5" />
                  <span>&ldquo;{q.quote}&rdquo;</span>
                </p>
                <footer className="text-[11px] font-semibold text-teal-mid pl-5">
                  — {q.speaker}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      </div>

      {/* Secondary analytics: Funnel + By Village + By Time of Day */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Funnel */}
        <section className="bg-card border border-sand rounded-xl p-5 shadow-card space-y-3">
          <h2 className="font-display text-base font-bold text-teal-deep">
            Soft-check → Hard-alert funnel
          </h2>
          <p className="text-xs text-teal-muted">
            Two-stage gating prevents unnecessary escalation when a mother rests and feels fine
          </p>
          <div className="space-y-2.5 pt-1 text-xs">
            <div className="rounded-lg bg-teal-soft p-3 flex justify-between items-center">
              <span className="font-semibold text-teal-deep">1. Total soft checks triggered</span>
              <span className="font-display font-bold text-lg text-teal-deep">
                {derived.funnel.totalSoftChecks}
              </span>
            </div>
            <div className="rounded-lg bg-risk-greenBg p-3 flex justify-between items-center">
              <span className="font-semibold text-risk-green">2. Resolved gently at soft check</span>
              <span className="font-display font-bold text-lg text-risk-green">
                {derived.funnel.resolvedAtSoft}
              </span>
            </div>
            <div className="rounded-lg bg-risk-yellowBg p-3 flex justify-between items-center">
              <span className="font-semibold text-risk-yellowText">3. Escalated to hard alert + ASHA call</span>
              <span className="font-display font-bold text-lg text-risk-yellowText">
                {derived.funnel.escalatedHard}
              </span>
            </div>
            <div className="rounded-lg bg-risk-redBg p-3 flex justify-between items-center">
              <span className="font-semibold text-risk-red">4. Confirmed concern by ASHA</span>
              <span className="font-display font-bold text-lg text-risk-red">
                {derived.funnel.confirmedByAsha}
              </span>
            </div>
          </div>
        </section>

        {/* Alerts by Village */}
        <section className="bg-card border border-sand rounded-xl p-5 shadow-card space-y-3">
          <h2 className="font-display text-base font-bold text-teal-deep">Alerts by village</h2>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={derived.alertsByVillage} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#E3D6C0" />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#44605E' }} allowDecimals={false} />
                <YAxis
                  type="category"
                  dataKey="village"
                  width={88}
                  tick={{ fontSize: 11, fill: '#123B3A' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFDF9',
                    borderColor: '#E3D6C0',
                    borderRadius: '10px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" name="Alerts" fill="#E8743B" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Alerts by Time of Day */}
        <section className="bg-card border border-sand rounded-xl p-5 shadow-card space-y-3">
          <h2 className="font-display text-base font-bold text-teal-deep">Alerts by time of day</h2>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={derived.alertsByTime}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E3D6C0" />
                <XAxis dataKey="bucket" tick={{ fontSize: 10, fill: '#44605E' }} />
                <YAxis tick={{ fontSize: 11, fill: '#44605E' }} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFDF9',
                    borderColor: '#E3D6C0',
                    borderRadius: '10px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" name="Alerts" fill="#123B3A" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {/* ASHA Workload Table */}
      <section className="bg-card border border-sand rounded-xl p-5 shadow-card space-y-3">
        <h2 className="font-display text-lg font-bold text-teal-deep">
          ASHA workload balance (support view)
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-sand text-xs font-semibold text-teal-muted">
                <th className="py-2.5 pr-4">ASHA</th>
                <th className="py-2.5 pr-4">Mothers assigned</th>
                <th className="py-2.5 pr-4">Visits completed (wk)</th>
                <th className="py-2.5 pr-4">Pending follow-ups (Red/Yellow)</th>
                <th className="py-2.5">Alert confirmation rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand text-xs">
              {derived.ashaPrecision.map((row) => (
                <tr key={row.id}>
                  <td className="py-2.5 pr-4 font-semibold text-teal-deep">{row.name} (demo)</td>
                  <td className="py-2.5 pr-4">{row.mothersCount}</td>
                  <td className="py-2.5 pr-4">{row.visitsDone}</td>
                  <td className="py-2.5 pr-4">
                    <span
                      className={`px-2 py-0.5 rounded-full font-semibold ${
                        row.pending > 1
                          ? 'bg-risk-yellowBg text-risk-yellowText'
                          : 'bg-risk-greenBg text-risk-green'
                      }`}
                    >
                      {row.pending} pending
                    </span>
                  </td>
                  <td className="py-2.5 font-semibold text-teal-deep">{row.confirmationRatePct}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
