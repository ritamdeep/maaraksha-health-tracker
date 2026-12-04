import React from 'react';
import {
  Activity,
  ArrowRight,
  BatteryWarning,
  CheckCircle2,
  Cpu,
  PhoneCall,
  Radio,
  ShieldCheck,
  Smartphone,
  Watch,
  WifiOff,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export const SystemPage: React.FC = () => {
  const { snapshot, t } = useApp();
  if (!snapshot) return null;

  const offlineMothers = snapshot.mothers.filter((m) => !m.bandOnline);
  const lowBatteryMothers = snapshot.mothers.filter((m) => m.batteryPct < 20);
  const poorSignalMothers = snapshot.mothers.filter((m) => m.signalQuality === 'poor');

  const steps = [
    {
      num: '1',
      title: 'Band senses',
      desc: 'Low-cost wrist band samples resting pulse, SpO2, skin temperature, and motion.',
    },
    {
      num: '2',
      title: 'App learns her baseline',
      desc: 'BLE app establishes each mother’s own personal normal range over the first days.',
    },
    {
      num: '3',
      title: 'Soft check',
      desc: 'When readings drift calmly past baseline, the app gently asks how she feels first.',
    },
    {
      num: '4',
      title: 'Hard alert + call',
      desc: 'If drift persists (with motion gating & signal checks), the band buzzes and calls her ASHA.',
    },
    {
      num: '5',
      title: 'ASHA visits first',
      desc: 'ASHA sees a green/yellow/red visit-first list and coordinates with the PHC if needed.',
    },
  ];

  const roadmap = [
    { phase: 'Validate', detail: 'Lab & signal quality checks (pulse, SpO2, temp)', active: false },
    { phase: 'Pilot', detail: '28 mothers, 8 ASHAs in 1 PHC catchment', active: true },
    { phase: 'Tune', detail: 'Personal baseline thresholds & false-alert reduction', active: false },
    { phase: 'Extend', detail: 'Add clinically validated BP + anaemia screening', active: false },
    { phase: 'Scale', detail: 'District-wide NHM / CHC integration', active: false },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-teal-deep">
          {t.nav.system}
        </h1>
        <p className="text-sm text-teal-muted mt-0.5">
          Band & sync fleet health, how MaaRaksha works, and pilot roadmap
        </p>
      </div>

      {/* Device & Sync Health */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-4" aria-label="Device and sync health">
        <div className="bg-card border border-sand rounded-xl p-4 shadow-card">
          <div className="flex items-center justify-between text-xs text-teal-muted font-medium">
            <span>Bands online</span>
            <CheckCircle2 className="w-4 h-4 text-risk-green" />
          </div>
          <div className="font-display text-3xl font-bold text-risk-green mt-2">
            {snapshot.mothers.length - offlineMothers.length} / {snapshot.mothers.length}
          </div>
          <p className="text-xs text-teal-muted mt-1">Synced recently over BLE</p>
        </div>

        <div className="bg-card border border-sand rounded-xl p-4 shadow-card space-y-2">
          <div className="flex items-center justify-between text-xs text-teal-muted font-medium">
            <span>Bands offline (queued)</span>
            <WifiOff className="w-4 h-4 text-risk-yellowText" />
          </div>
          <div className="font-display text-3xl font-bold text-teal-deep">
            {offlineMothers.length}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {offlineMothers.map((m) => (
              <Link
                key={m.id}
                to={`/mothers/${m.id}`}
                className="px-2 py-0.5 rounded bg-risk-yellowBg text-risk-yellowText text-[11px] font-semibold hover:underline"
              >
                {m.id}
              </Link>
            ))}
          </div>
        </div>

        <div className="bg-card border border-sand rounded-xl p-4 shadow-card space-y-2">
          <div className="flex items-center justify-between text-xs text-teal-muted font-medium">
            <span>Battery low (&lt; 20%)</span>
            <BatteryWarning className="w-4 h-4 text-orange-dark" />
          </div>
          <div className="font-display text-3xl font-bold text-orange-dark">
            {lowBatteryMothers.length}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {lowBatteryMothers.map((m) => (
              <Link
                key={m.id}
                to={`/mothers/${m.id}`}
                className="px-2 py-0.5 rounded bg-cream border border-sand text-teal-deep text-[11px] font-semibold hover:underline"
              >
                {m.id} ({m.batteryPct}%)
              </Link>
            ))}
          </div>
        </div>

        <div className="bg-card border border-sand rounded-xl p-4 shadow-card space-y-2">
          <div className="flex items-center justify-between text-xs text-teal-muted font-medium">
            <span>Signal quality poor</span>
            <Radio className="w-4 h-4 text-risk-red" />
          </div>
          <div className="font-display text-3xl font-bold text-risk-red">
            {poorSignalMothers.length}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {poorSignalMothers.map((m) => (
              <Link
                key={m.id}
                to={`/mothers/${m.id}`}
                className="px-2 py-0.5 rounded bg-risk-redBg text-risk-red text-[11px] font-semibold hover:underline"
              >
                {m.id}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How MaaRaksha Works (5 Steps) */}
      <section className="bg-card border border-sand rounded-xl p-5 shadow-card space-y-4">
        <h2 className="font-display text-lg font-bold text-teal-deep">
          How MaaRaksha works (5 steps)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {steps.map((s) => (
            <div
              key={s.num}
              className="rounded-xl border border-sand bg-cream/70 p-4 flex flex-col gap-2"
            >
              <span className="w-7 h-7 rounded-full bg-teal-deep text-white font-display font-bold text-xs flex items-center justify-center">
                {s.num}
              </span>
              <h3 className="font-display font-bold text-sm text-teal-deep">{s.title}</h3>
              <p className="text-xs text-teal-muted leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4-Part System Diagram */}
      <section className="bg-card border border-sand rounded-xl p-5 shadow-card space-y-4">
        <h2 className="font-display text-lg font-bold text-teal-deep">4-part system architecture</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-stretch">
          <div className="rounded-xl border border-teal-tint bg-teal-soft/60 p-4 space-y-1.5">
            <Watch className="w-5 h-5 text-teal-deep" />
            <div className="font-display font-bold text-sm text-teal-deep">1. Low-cost Band</div>
            <p className="text-xs text-teal-muted">
              Pulse, SpO2, skin temp, motion. Gentle haptic buzz on hard alerts.
            </p>
          </div>
          <div className="rounded-xl border border-teal-tint bg-teal-soft/60 p-4 space-y-1.5">
            <Smartphone className="w-5 h-5 text-teal-deep" />
            <div className="font-display font-bold text-sm text-teal-deep">2. Mother&apos;s App</div>
            <p className="text-xs text-teal-muted">
              BLE sync, personal baseline learning, calm soft checks & mood check-ins.
            </p>
          </div>
          <div className="rounded-xl border border-teal-tint bg-teal-soft/60 p-4 space-y-1.5">
            <PhoneCall className="w-5 h-5 text-orange-dark" />
            <div className="font-display font-bold text-sm text-teal-deep">3. ASHA App</div>
            <p className="text-xs text-teal-muted">
              Offline-first green/yellow/red visit-first queue + one-tap call & visit logging.
            </p>
          </div>
          <div className="rounded-xl border border-teal-deep bg-teal-deep text-white p-4 space-y-1.5">
            <Activity className="w-5 h-5 text-orange-light" />
            <div className="font-display font-bold text-sm">4. PHC Dashboard</div>
            <p className="text-xs text-teal-tint">
              Village risk view, referral pipeline, pilot analytics & ASHA workload balance.
            </p>
          </div>
        </div>
      </section>

      {/* Roadmap Strip */}
      <section className="bg-card border border-sand rounded-xl p-5 shadow-card space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="font-display text-lg font-bold text-teal-deep flex items-center gap-2">
            <Cpu className="w-5 h-5 text-teal-mid" />
            Pilot & validation roadmap
          </h2>
          <span className="text-xs text-teal-muted inline-flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-teal-mid" />
            {t.safety.screeningDisclaimer}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {roadmap.map((r, i) => (
            <div
              key={r.phase}
              className={`rounded-xl border p-3.5 relative ${
                r.active
                  ? 'border-orange-accent bg-orange-accent/10'
                  : 'border-sand bg-cream/60'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-sm text-teal-deep">
                  {r.phase}
                </span>
                {i < roadmap.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-teal-muted hidden lg:inline" />
                )}
              </div>
              {r.active && (
                <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-orange-dark text-white text-[10px] font-bold">
                  CURRENT STAGE
                </span>
              )}
              <p className="text-xs text-teal-muted mt-1.5">{r.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
