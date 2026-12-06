import React, { useMemo } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BatteryCharging,
  BellRing,
  CheckCircle2,
  Lock,
  MessageCircleHeart,
  PhoneCall,
  ShieldCheck,
  Signal,
  Smile,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceArea,
  ReferenceDot,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { RiskBadge } from '../components/RiskBadge';
import { useApp } from '../context/AppContext';
import { getStageLabel, RISK_COLORS } from '../lib/risk';

export const MotherDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { snapshot, language, t, demoMotherId } = useApp();

  const mother = useMemo(
    () => snapshot?.mothers.find((m) => m.id === id) ?? snapshot?.mothers[0],
    [snapshot, id]
  );

  const motherAlerts = useMemo(
    () => (snapshot && mother ? snapshot.alerts.filter((a) => a.motherId === mother.id) : []),
    [snapshot, mother]
  );

  const motherReferral = useMemo(
    () =>
      snapshot && mother
        ? snapshot.referrals.find((r) => r.motherId === mother.id)
        : undefined,
    [snapshot, mother]
  );

  if (!snapshot || !mother) return null;

  const statusColors = RISK_COLORS[mother.status];
  const alertPoints = mother.vitals14d.filter((d) => d.hasAlert);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/mothers"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-mid hover:text-teal-deep"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to mothers list
        </Link>
        <div className="flex flex-wrap items-center gap-2 text-xs text-teal-muted">
          <span className="inline-flex items-center gap-1 bg-card border border-sand px-2.5 py-1 rounded-lg">
            <BatteryCharging className="w-3.5 h-3.5 text-teal-mid" />
            Band battery: <strong className="text-teal-deep">{mother.batteryPct}%</strong>
          </span>
          <span className="inline-flex items-center gap-1 bg-card border border-sand px-2.5 py-1 rounded-lg">
            <Signal className="w-3.5 h-3.5 text-teal-mid" />
            Signal: <strong className="text-teal-deep capitalize">{mother.signalQuality}</strong>
          </span>
        </div>
      </div>

      {/* Status Banner with PLAIN REASON */}
      <section
        className={`rounded-2xl border p-5 shadow-card ${statusColors.borderClass}`}
        style={{ backgroundColor: statusColors.bgHex }}
        aria-label="Mother status summary"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-teal-deep">
                {mother.id}
              </h1>
              <RiskBadge status={mother.status} size="md" pulse={demoMotherId === mother.id} />
              <span className="text-xs font-semibold bg-card border border-sand px-2.5 py-1 rounded-lg text-teal-deep">
                {mother.villageName} · {mother.gestationalWeeks} weeks pregnant
              </span>
            </div>
            <p className="text-base font-medium text-teal-deep">{mother.plainReason}</p>
            <p className="text-xs text-teal-muted">
              Assigned ASHA: <strong className="text-teal-deep">{mother.assignedAshaName}</strong> ·
              Last ASHA visit: <strong className="text-teal-deep">{mother.lastAshaVisit}</strong> ·{' '}
              {mother.lastBandSyncLabel}
            </p>
          </div>
          <div className="bg-card/90 border border-sand rounded-xl p-3 text-xs text-teal-deep max-w-xs">
            <div className="font-semibold flex items-center gap-1.5 mb-1">
              <ShieldCheck className="w-4 h-4 text-teal-mid" />
              Screening safety
            </div>
            {t.safety.screeningDisclaimer}
          </div>
        </div>
      </section>

      {/* 14-day Charts with Personal Baseline Shaded */}
      <section className="space-y-3" aria-labelledby="vitals-heading">
        <div>
          <h2 id="vitals-heading" className="font-display text-lg font-bold text-teal-deep">
            14-day vitals compared to her personal baseline
          </h2>
          <p className="text-xs text-teal-muted">
            Shaded teal band = {mother.id}&apos;s own normal baseline. Alerts compare her to herself, not generic cutoffs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Resting Pulse */}
          <div className="bg-card border border-sand rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-display font-bold text-sm text-teal-deep">Resting pulse (bpm)</h3>
              <span className="text-[11px] font-medium text-teal-mid bg-teal-soft px-2 py-0.5 rounded">
                Baseline: {mother.baseline.pulseMin}–{mother.baseline.pulseMax} bpm
              </span>
            </div>
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mother.vitals14d}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E3D6C0" />
                  <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#44605E' }} interval={2} />
                  <YAxis domain={[55, 110]} tick={{ fontSize: 10, fill: '#44605E' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFDF9',
                      borderColor: '#E3D6C0',
                      borderRadius: '10px',
                      fontSize: '12px',
                    }}
                  />
                  <ReferenceArea
                    y1={mother.baseline.pulseMin}
                    y2={mother.baseline.pulseMax}
                    fill="#CFE3E0"
                    fillOpacity={0.6}
                  />
                  <Line
                    type="monotone"
                    dataKey="pulse"
                    name="Resting pulse"
                    stroke="#123B3A"
                    strokeWidth={2.2}
                    dot={{ r: 2.5, fill: '#123B3A' }}
                  />
                  {alertPoints.map((pt) => (
                    <ReferenceDot
                      key={`p-${pt.day}`}
                      x={pt.day}
                      y={pt.pulse}
                      r={5}
                      fill={pt.alertType === 'hard' ? '#C82828' : '#F2C14E'}
                      stroke="#FFFDF9"
                      strokeWidth={1.5}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* SpO2 */}
          <div className="bg-card border border-sand rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-display font-bold text-sm text-teal-deep">SpO2 (%)</h3>
              <span className="text-[11px] font-medium text-teal-mid bg-teal-soft px-2 py-0.5 rounded">
                Baseline: {mother.baseline.spo2Min}–{mother.baseline.spo2Max}%
              </span>
            </div>
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mother.vitals14d}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E3D6C0" />
                  <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#44605E' }} interval={2} />
                  <YAxis domain={[91, 100]} tick={{ fontSize: 10, fill: '#44605E' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFDF9',
                      borderColor: '#E3D6C0',
                      borderRadius: '10px',
                      fontSize: '12px',
                    }}
                  />
                  <ReferenceArea
                    y1={mother.baseline.spo2Min}
                    y2={mother.baseline.spo2Max}
                    fill="#CFE3E0"
                    fillOpacity={0.6}
                  />
                  <Line
                    type="monotone"
                    dataKey="spo2"
                    name="SpO2 %"
                    stroke="#2B6663"
                    strokeWidth={2.2}
                    dot={{ r: 2.5, fill: '#2B6663' }}
                  />
                  {alertPoints.map((pt) => (
                    <ReferenceDot
                      key={`s-${pt.day}`}
                      x={pt.day}
                      y={pt.spo2}
                      r={5}
                      fill={pt.alertType === 'hard' ? '#C82828' : '#F2C14E'}
                      stroke="#FFFDF9"
                      strokeWidth={1.5}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Skin Temp */}
          <div className="bg-card border border-sand rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-display font-bold text-sm text-teal-deep">Skin temperature (°C)</h3>
              <span className="text-[11px] font-medium text-teal-mid bg-teal-soft px-2 py-0.5 rounded">
                Baseline: {mother.baseline.tempMin}–{mother.baseline.tempMax} °C
              </span>
            </div>
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mother.vitals14d}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E3D6C0" />
                  <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#44605E' }} interval={2} />
                  <YAxis domain={[35.5, 38.4]} tick={{ fontSize: 10, fill: '#44605E' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFDF9',
                      borderColor: '#E3D6C0',
                      borderRadius: '10px',
                      fontSize: '12px',
                    }}
                  />
                  <ReferenceArea
                    y1={mother.baseline.tempMin}
                    y2={mother.baseline.tempMax}
                    fill="#CFE3E0"
                    fillOpacity={0.6}
                  />
                  <Line
                    type="monotone"
                    dataKey="skinTemp"
                    name="Skin temp °C"
                    stroke="#B4501F"
                    strokeWidth={2.2}
                    dot={{ r: 2.5, fill: '#B4501F' }}
                  />
                  {alertPoints.map((pt) => (
                    <ReferenceDot
                      key={`t-${pt.day}`}
                      x={pt.day}
                      y={pt.skinTemp}
                      r={5}
                      fill={pt.alertType === 'hard' ? '#C82828' : '#F2C14E'}
                      stroke="#FFFDF9"
                      strokeWidth={1.5}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Greyed-out future clinical validation placeholder (NO BP or Hb live data) */}
        <div className="rounded-xl border border-dashed border-sand bg-cream/70 px-4 py-3 flex items-center justify-between gap-3 text-xs text-teal-muted">
          <span className="inline-flex items-center gap-2">
            <Lock className="w-4 h-4 text-teal-muted" aria-hidden="true" />
            <span>
              <strong>BP / Haemoglobin:</strong> coming after clinical validation (not measured by the current band)
            </span>
          </span>
          <span className="px-2 py-0.5 rounded bg-sand/50 text-teal-muted font-medium">
            Roadmap phase: Extend
          </span>
        </div>
      </section>

      {/* Alert Timeline + Mood + Visit & Referral */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Two-stage Alert Timeline */}
        <section className="lg:col-span-7 bg-card border border-sand rounded-xl p-5 shadow-card space-y-4">
          <h2 className="font-display text-lg font-bold text-teal-deep">
            Two-stage alert timeline & safeguards
          </h2>
          {motherAlerts.length === 0 ? (
            <p className="text-sm text-teal-muted py-6 text-center bg-cream rounded-xl border border-sand">
              No soft checks or hard alerts recorded for {mother.id} in this window.
            </p>
          ) : (
            <div className="space-y-4">
              {motherAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="rounded-xl border border-sand bg-cream/60 p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-display font-bold text-sm text-teal-deep">
                        {alert.id}
                      </span>
                      <RiskBadge status={alert.severity} />
                    </div>
                    <span className="text-xs text-teal-muted">{alert.createdAt}</span>
                  </div>

                  {/* Stage 1: Soft check */}
                  <div className="pl-3 border-l-2 border-risk-yellow space-y-1">
                    <div className="text-xs font-semibold text-risk-yellowText flex items-center gap-1.5">
                      <MessageCircleHeart className="w-3.5 h-3.5" />
                      Stage 1 · Soft check ({alert.softCheck.timestamp})
                    </div>
                    <p className="text-xs text-teal-muted">
                      Asked: &ldquo;{alert.softCheck.question}&rdquo;
                    </p>
                    <p className="text-xs text-teal-deep font-medium">
                      Mother&apos;s answer: &ldquo;{alert.softCheck.motherAnswer}&rdquo;
                    </p>
                  </div>

                  {/* Stage 2: Hard alert */}
                  {alert.hardAlert ? (
                    <div className="pl-3 border-l-2 border-risk-red space-y-1.5">
                      <div className="text-xs font-semibold text-risk-red flex items-center gap-1.5">
                        <BellRing className="w-3.5 h-3.5" />
                        Stage 2 · Hard alert ({alert.hardAlert.timestamp})
                      </div>
                      <p className="text-xs text-teal-deep flex items-center gap-1.5">
                        <PhoneCall className="w-3.5 h-3.5 text-teal-mid shrink-0" />
                        {alert.hardAlert.actionTaken}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {alert.hardAlert.safeguards.signalQualityOk && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-teal-soft text-[11px] font-medium text-teal-deep">
                            <CheckCircle2 className="w-3 h-3 text-risk-green" /> Signal quality OK
                          </span>
                        )}
                        {alert.hardAlert.safeguards.motionGatingApplied && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-teal-soft text-[11px] font-medium text-teal-deep">
                            <CheckCircle2 className="w-3 h-3 text-risk-green" /> Motion gating applied
                          </span>
                        )}
                        {alert.hardAlert.safeguards.persistenceWindowMet && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-teal-soft text-[11px] font-medium text-teal-deep">
                            <CheckCircle2 className="w-3 h-3 text-risk-green" /> Persistence window met
                          </span>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="text-xs text-risk-green font-medium">
                      Resolved at soft check — no hard alert needed.
                    </div>
                  )}

                  <div className="text-xs text-teal-muted pt-1 border-t border-sand/80 flex flex-wrap items-center justify-between gap-2">
                    <span>
                      ASHA outcome:{' '}
                      <strong className="text-teal-deep capitalize">
                        {alert.ashaOutcome.replace('_', ' ')}
                      </strong>
                    </span>
                    {alert.responseHours !== null && (
                      <span>Response time: {alert.responseHours} hrs</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Right column: Mood + ASHA visit log + Referral card */}
        <div className="lg:col-span-5 space-y-5">
          {/* Mood check-ins */}
          <section className="bg-card border border-sand rounded-xl p-5 shadow-card space-y-3">
            <h2 className="font-display text-lg font-bold text-teal-deep flex items-center gap-2">
              <Smile className="w-5 h-5 text-teal-mid" />
              Antenatal / postpartum mood check-ins
            </h2>
            <p className="text-xs text-teal-muted">
              Simple daily check-in from the mother&apos;s app (low / okay / good)
            </p>
            <div className="grid grid-cols-7 gap-1.5 pt-1">
              {mother.moodHistory.map((item) => {
                const badgeStyle =
                  item.mood === 'good'
                    ? 'bg-risk-greenBg text-risk-green border-risk-green/30'
                    : item.mood === 'okay'
                      ? 'bg-risk-yellowBg text-risk-yellowText border-risk-yellow'
                      : 'bg-risk-redBg text-risk-red border-risk-red/30';
                return (
                  <div
                    key={item.date}
                    title={item.note ?? `${item.date}: ${item.mood}`}
                    className={`rounded-lg border p-2 text-center ${badgeStyle}`}
                  >
                    <div className="text-[10px] font-medium">{item.date}</div>
                    <div className="text-xs font-bold capitalize mt-1">{item.mood}</div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ASHA visit log */}
          <section className="bg-card border border-sand rounded-xl p-5 shadow-card space-y-3">
            <h2 className="font-display text-lg font-bold text-teal-deep">
              ASHA visit log & feedback
            </h2>
            <div className="space-y-2.5">
              {mother.visitLog.map((visit) => (
                <div key={visit.id} className="rounded-xl border border-sand bg-cream/60 p-3 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-teal-deep">{visit.date}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full font-semibold ${
                        visit.outcome === 'confirmed'
                          ? 'bg-risk-redBg text-risk-red'
                          : visit.outcome === 'false_alarm'
                            ? 'bg-risk-yellowBg text-risk-yellowText'
                            : 'bg-risk-greenBg text-risk-green'
                      }`}
                    >
                      {visit.outcome === 'confirmed'
                        ? 'Confirmed concern'
                        : visit.outcome === 'false_alarm'
                          ? 'False alarm'
                          : 'Routine visit'}
                    </span>
                  </div>
                  <p className="text-teal-muted">{visit.note}</p>
                  <p className="text-[11px] text-teal-mid font-medium">{visit.ashaName}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Referral Card */}
          <section className="bg-card border border-sand rounded-xl p-5 shadow-card space-y-2.5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-teal-deep">Referral status</h2>
              <Link
                to="/referrals"
                className="text-xs font-semibold text-teal-mid hover:text-teal-deep"
              >
                Open tracker →
              </Link>
            </div>
            {motherReferral ? (
              <div className="rounded-xl border border-sand bg-cream/60 p-3.5 text-xs space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-teal-deep">{motherReferral.id}</span>
                  <span className="px-2 py-0.5 rounded bg-teal-tint/60 font-semibold text-teal-deep">
                    {getStageLabel(motherReferral.stage, language)}
                  </span>
                </div>
                <p className="text-teal-deep">{motherReferral.reason}</p>
                <p className="text-teal-muted">{motherReferral.notes}</p>
                {motherReferral.overdue && (
                  <p className="text-risk-red font-semibold inline-flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Overdue ({motherReferral.daysWaiting} days waiting)
                  </p>
                )}
              </div>
            ) : (
              <p className="text-xs text-teal-muted">
                Current stage: <strong className="text-teal-deep">{getStageLabel(mother.referralStage, language)}</strong>. No active PHC referral open.
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
