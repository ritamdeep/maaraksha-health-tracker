import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Clock,
  HeartHandshake,
  Info,
  MapPin,
  ShieldAlert,
  UserCheck,
  Users,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CountUpNumber } from '../components/CountUpNumber';
import { RiskBadge } from '../components/RiskBadge';
import { VillageLeafletMap } from '../components/VillageLeafletMap';
import { useApp } from '../context/AppContext';
import { formatMinutesAgo } from '../lib/risk';

export const OverviewPage: React.FC = () => {
  const { snapshot, t, demoTriggered, demoMotherId } = useApp();
  const navigate = useNavigate();

  if (!snapshot) return null;

  const redMothers = snapshot.mothers
    .filter((m) => m.status === 'red')
    .sort((a, b) => (a.lastAlertMinutesAgo ?? 9999) - (b.lastAlertMinutesAgo ?? 9999))
    .slice(0, 5);

  const redCount = snapshot.mothers.filter((m) => m.status === 'red').length;
  const yellowCount = snapshot.mothers.filter((m) => m.status === 'yellow').length;
  const greenCount = snapshot.mothers.filter((m) => m.status === 'green').length;
  const openReferralsCount = snapshot.referrals.filter((r) => r.stage !== 'closed').length;

  const avgResponseHrs =
    snapshot.ashas.reduce((acc, a) => acc + a.avgResponseHours, 0) / snapshot.ashas.length;

  const pulseVillageId = demoMotherId
    ? snapshot.mothers.find((m) => m.id === demoMotherId)?.villageId ?? null
    : null;

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-teal-deep">
            {t.nav.overview}
          </h1>
          <p className="text-sm text-teal-muted mt-0.5">
            {snapshot.phcName}, {snapshot.district} ({snapshot.state}) · {t.tagline}
          </p>
        </div>
        <div className="text-xs text-teal-muted bg-card border border-sand rounded-lg px-3 py-1.5">
          {t.lastSynced}: <span className="font-semibold text-teal-deep">{snapshot.syncSummary.lastUpdatedLabel}</span> ·{' '}
          {snapshot.syncSummary.syncedLastHour} ASHA phones synced in the last hour,{' '}
          {snapshot.syncSummary.pendingPhones} pending
        </div>
      </div>

      {/* Top KPI Cards */}
      <section aria-label="Key PHC summary metrics" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
        <div className="bg-card border border-sand rounded-xl p-4 shadow-card">
          <div className="flex items-center justify-between text-teal-muted text-xs font-medium">
            <span>{t.kpi.mothersEnrolled}</span>
            <Users className="w-4 h-4 text-teal-mid" aria-hidden="true" />
          </div>
          <div className="font-display text-3xl font-bold text-teal-deep mt-2">
            <CountUpNumber value={snapshot.mothers.length} />
          </div>
          <div className="text-xs text-teal-muted mt-1">Across {snapshot.villages.length} villages</div>
        </div>

        <div className="bg-card border border-sand rounded-xl p-4 shadow-card">
          <div className="flex items-center justify-between text-teal-muted text-xs font-medium">
            <span>{t.kpi.activeAshas}</span>
            <UserCheck className="w-4 h-4 text-teal-mid" aria-hidden="true" />
          </div>
          <div className="font-display text-3xl font-bold text-teal-deep mt-2">
            <CountUpNumber value={snapshot.ashas.length} />
          </div>
          <div className="text-xs text-teal-muted mt-1">
            {snapshot.syncSummary.syncedLastHour} synced in last hour
          </div>
        </div>

        <div className="bg-card border border-sand rounded-xl p-4 shadow-card sm:col-span-2 xl:col-span-1">
          <div className="flex items-center justify-between text-teal-muted text-xs font-medium">
            <span>{t.kpi.todayRiskSplit}</span>
            <ShieldAlert className="w-4 h-4 text-risk-red" aria-hidden="true" />
          </div>
          <div className="flex items-baseline gap-2 mt-2 font-display text-2xl font-bold">
            <span className="text-risk-red" title="Visit first">
              <CountUpNumber value={redCount} />
            </span>
            <span className="text-sand">/</span>
            <span className="text-risk-yellowText" title="Check soon">
              <CountUpNumber value={yellowCount} />
            </span>
            <span className="text-sand">/</span>
            <span className="text-risk-green" title="Routine">
              <CountUpNumber value={greenCount} />
            </span>
          </div>
          <div className="text-[11px] text-teal-muted mt-1">
            Red: Visit first · Yellow: Check soon · Green: Routine
          </div>
        </div>

        <div className="bg-card border border-sand rounded-xl p-4 shadow-card">
          <div className="flex items-center justify-between text-teal-muted text-xs font-medium">
            <span>{t.kpi.openReferrals}</span>
            <AlertTriangle className="w-4 h-4 text-orange-accent" aria-hidden="true" />
          </div>
          <div className="font-display text-3xl font-bold text-teal-deep mt-2">
            <CountUpNumber value={openReferralsCount} />
          </div>
          <div className="text-xs text-risk-red font-medium mt-1">
            {snapshot.referrals.filter((r) => r.overdue && r.stage !== 'closed').length} overdue (&gt;3d)
          </div>
        </div>

        <div className="bg-card border border-sand rounded-xl p-4 shadow-card">
          <div className="flex items-center justify-between text-teal-muted text-xs font-medium">
            <span>{t.kpi.avgResponseTime}</span>
            <Clock className="w-4 h-4 text-teal-mid" aria-hidden="true" />
          </div>
          <div className="font-display text-3xl font-bold text-teal-deep mt-2">
            <CountUpNumber value={avgResponseHrs} decimals={1} suffix=" hrs" />
          </div>
          <div className="text-xs text-teal-muted mt-1">From hard alert to visit/call</div>
        </div>
      </section>

      {/* Needs Attention Now (Top Red Mothers) */}
      <section className="bg-card border border-sand rounded-xl p-5 shadow-card" aria-labelledby="needs-attention-heading">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 id="needs-attention-heading" className="font-display text-lg font-bold text-teal-deep flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-risk-red animate-pulse-alert" aria-hidden="true" />
              {t.sections.needsAttentionNow}
            </h2>
            <p className="text-xs text-teal-muted">{t.sections.needsAttentionSub}</p>
          </div>
          <Link
            to="/mothers"
            className="inline-flex items-center gap-1 text-xs font-semibold text-teal-mid hover:text-teal-deep"
          >
            {t.sections.viewAllMothers}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="space-y-3">
          {redMothers.map((mother) => {
            const isLiveDemoMother = demoTriggered && mother.id === demoMotherId;
            return (
              <div
                key={mother.id}
                className={`rounded-xl border p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors ${
                  isLiveDemoMother
                    ? 'bg-risk-redBg/80 border-risk-red shadow-sm'
                    : 'bg-cream/60 border-sand hover:border-teal-mid/40'
                }`}
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-display font-bold text-base text-teal-deep">
                      {mother.id}
                    </span>
                    <RiskBadge status={mother.status} pulse={isLiveDemoMother} />
                    <span className="text-xs font-medium text-teal-muted bg-card px-2 py-0.5 rounded-md border border-sand">
                      {mother.villageName} · {mother.gestationalWeeks} wks
                    </span>
                    <span className="text-xs text-risk-red font-semibold">
                      Alert: {formatMinutesAgo(mother.lastAlertMinutesAgo)}
                    </span>
                    {isLiveDemoMother && (
                      <span className="px-2 py-0.5 text-[11px] font-bold rounded-full bg-orange-dark text-white">
                        LIVE DEMO EVENT
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-teal-deep">{mother.plainReason}</p>
                  <p className="text-xs text-teal-muted">
                    Assigned ASHA: <strong className="text-teal-deep">{mother.assignedAshaName}</strong>
                  </p>
                </div>

                <div className="shrink-0 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigate(`/mothers/${mother.id}`)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-teal-deep text-white text-xs font-semibold hover:bg-teal-dark transition-colors"
                  >
                    {t.sections.viewMother}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mini Risk Map + 7-Day Alerts Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-card border border-sand rounded-xl p-5 shadow-card flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-teal-mid" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-teal-deep">
                {t.sections.miniRiskMap}
              </h2>
            </div>
            <Link
              to="/map"
              className="inline-flex items-center gap-1 text-xs font-semibold text-teal-mid hover:text-teal-deep"
            >
              {t.sections.openFullMap}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <VillageLeafletMap
            villages={snapshot.villages}
            mothers={snapshot.mothers}
            heightClass="h-72"
            pulseVillageId={pulseVillageId}
            onSelectVillage={() => navigate('/map')}
          />
          <p className="text-xs text-teal-muted mt-2.5">
            Circle size reflects enrolled mothers; colour reflects highest current risk in the village. Click any village to inspect on the full map.
          </p>
        </section>

        <section className="bg-card border border-sand rounded-xl p-5 shadow-card flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="font-display text-lg font-bold text-teal-deep">
              {t.sections.alertsTrend7d}
            </h2>
            <Link
              to="/analytics"
              className="inline-flex items-center gap-1 text-xs font-semibold text-teal-mid hover:text-teal-deep"
            >
              Full analytics
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={snapshot.analytics.alertsTrend7d}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E3D6C0" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#44605E' }} />
                <YAxis tick={{ fontSize: 12, fill: '#44605E' }} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFDF9',
                    borderColor: '#E3D6C0',
                    borderRadius: '10px',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="red" name="Hard alerts (Visit first)" stackId="a" fill="#C82828" radius={[0, 0, 0, 0]} />
                <Bar dataKey="yellow" name="Yellow (Check soon)" stackId="a" fill="#F2C14E" radius={[0, 0, 0, 0]} />
                <Bar dataKey="softResolved" name="Soft check resolved" stackId="a" fill="#2B6663" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-teal-muted mt-2.5">
            Soft checks catch minor drifts gently so only persistent trends escalate to ASHA hard alerts.
          </p>
        </section>
      </div>

      {/* Why This Matters (Section 7 context statistics with sources) */}
      <section className="bg-teal-soft/70 border border-teal-tint rounded-xl p-5 shadow-card">
        <div className="flex items-center gap-2 mb-3">
          <HeartHandshake className="w-5 h-5 text-teal-mid" aria-hidden="true" />
          <h2 className="font-display text-lg font-bold text-teal-deep">
            {t.sections.whyThisMatters}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-card border border-sand rounded-xl p-4">
            <div className="font-display text-2xl font-bold text-teal-deep">88 / 100,000</div>
            <p className="text-xs text-teal-muted mt-1 leading-relaxed">
              India Maternal Mortality Ratio (MMR), down from 130; SDG 3.1 target is below 70 by 2030.
            </p>
            <p className="text-[11px] font-semibold text-teal-mid mt-2">Source: SRS 2021–23</p>
          </div>
          <div className="bg-card border border-sand rounded-xl p-4">
            <div className="font-display text-2xl font-bold text-orange-dark">52.2%</div>
            <p className="text-xs text-teal-muted mt-1 leading-relaxed">
              Pregnant women aged 15–49 in India are anaemic, elevating vulnerability between clinic visits.
            </p>
            <p className="text-[11px] font-semibold text-teal-mid mt-2">Source: NFHS-5 (2019–21)</p>
          </div>
          <div className="bg-card border border-sand rounded-xl p-4">
            <div className="font-display text-2xl font-bold text-teal-deep">118 vs 42</div>
            <p className="text-xs text-teal-muted mt-1 leading-relaxed">
              Average MMR is 118 in EAG states + Assam compared to 42 in the southern states.
            </p>
            <p className="text-[11px] font-semibold text-teal-mid mt-2">Source: SRS regional disparity</p>
          </div>
        </div>
        <p className="mt-3 text-xs text-teal-muted flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-teal-mid shrink-0" />
          {t.safety.screeningDisclaimer}
        </p>
      </section>
    </div>
  );
};
