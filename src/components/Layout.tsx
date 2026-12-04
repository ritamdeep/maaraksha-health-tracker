import React, { useState } from 'react';
import {
  Activity,
  BarChart3,
  BellRing,
  CheckCircle2,
  Download,
  GitPullRequestArrow,
  Info,
  LayoutDashboard,
  MapPin,
  Menu,
  Printer,
  RotateCcw,
  Users,
  UserCheck,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { exportMothersCsv } from '../lib/risk';
import { LogoMark } from './LogoMark';
import { PrintVisitListModal } from './PrintVisitListModal';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    snapshot,
    language,
    toggleLanguage,
    t,
    demoTriggered,
    triggerDemoMode,
    resetDemo,
    toast,
    dismissToast,
    setPrintModalOpen,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [simulatedOffline, setSimulatedOffline] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { to: '/', label: t.nav.overview, icon: LayoutDashboard },
    { to: '/map', label: t.nav.map, icon: MapPin },
    { to: '/mothers', label: t.nav.mothers, icon: Users },
    { to: '/referrals', label: t.nav.referrals, icon: GitPullRequestArrow },
    { to: '/analytics', label: t.nav.analytics, icon: BarChart3 },
    { to: '/asha-team', label: t.nav.ashaTeam, icon: UserCheck },
    { to: '/system', label: t.nav.system, icon: Activity },
  ];

  const redCount = snapshot?.mothers.filter((m) => m.status === 'red').length ?? 0;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-cream text-teal-deep">
      {/* Mobile / tablet backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-teal-deep/40 lg:hidden no-print"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`no-print fixed lg:sticky top-0 left-0 z-40 h-screen w-64 shrink-0 bg-teal-deep text-card flex flex-col justify-between transition-transform duration-200 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
        aria-label="Primary navigation"
      >
        <div>
          <div className="flex items-center justify-between px-5 py-5 border-b border-teal-dark">
            <NavLink
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 focus:outline-none"
            >
              <LogoMark className="w-9 h-9 shrink-0" />
              <div>
                <div className="font-display font-bold text-lg leading-tight text-card">
                  MaaRaksha
                </div>
                <div className="text-[11px] text-teal-tint/90">PHC Dashboard</div>
              </div>
            </NavLink>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-teal-tint hover:bg-teal-dark"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="px-4 py-3 border-b border-teal-dark/80 bg-teal-dark/40">
            <p className="text-xs font-medium text-teal-tint">{t.phcSubtitle}</p>
            <p className="text-[11px] text-teal-tint/75 mt-1 leading-snug">{t.tagline}</p>
          </div>

          <nav className="px-3 py-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-teal-mid text-white shadow-sm'
                        : 'text-teal-tint hover:bg-teal-dark hover:text-white'
                    }`
                  }
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </span>
                  {item.to === '/mothers' && redCount > 0 && (
                    <span
                      className="px-2 py-0.5 text-[11px] font-bold rounded-full bg-risk-red text-white"
                      aria-label={`${redCount} visit-first mothers`}
                    >
                      {redCount}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-teal-dark space-y-2.5">
          <div className="rounded-xl bg-teal-dark/80 p-3 text-xs text-teal-tint leading-relaxed">
            <span className="font-semibold text-white block mb-0.5">Screening safety</span>
            {t.safety.screeningDisclaimer}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="no-print sticky top-0 z-20 bg-card/95 backdrop-blur border-b border-sand px-4 sm:px-6 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-lg border border-sand bg-cream text-teal-deep hover:bg-teal-tint/40"
                aria-label="Open navigation menu"
              >
                <Menu className="w-5 h-5" />
              </button>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-teal-tint/60 text-teal-deep border border-teal-mid/20">
                    <Info className="w-3.5 h-3.5 text-teal-mid" aria-hidden="true" />
                    {t.demoBadge}
                  </span>
                  {snapshot && (
                    <button
                      type="button"
                      onClick={() => setSimulatedOffline((v) => !v)}
                      title="Toggle simulated offline/online sync preview"
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border transition-colors ${
                        simulatedOffline
                          ? 'bg-risk-yellowBg text-risk-yellowText border-risk-yellow'
                          : 'bg-risk-greenBg text-risk-green border-risk-green/30'
                      }`}
                    >
                      {simulatedOffline ? (
                        <WifiOff className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Wifi className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {simulatedOffline ? t.offlineLabel : t.onlineLabel} ·{' '}
                        {snapshot.syncSummary.syncedLastHour} ASHA phones synced in last hour,{' '}
                        {snapshot.syncSummary.pendingPhones} pending
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={toggleLanguage}
                className="px-3 py-1.5 rounded-lg border border-sand bg-cream text-xs font-semibold text-teal-deep hover:bg-teal-tint/40 transition-colors"
                aria-label="Switch language between English and Hindi"
              >
                {language === 'en' ? 'EN / हिन्दी' : 'हिन्दी / EN'}
              </button>

              {snapshot && (
                <>
                  <button
                    type="button"
                    onClick={() => exportMothersCsv(snapshot.mothers)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-sand bg-cream text-xs font-semibold text-teal-deep hover:bg-teal-tint/40 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">{t.exportCsv}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPrintModalOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-sand bg-cream text-xs font-semibold text-teal-deep hover:bg-teal-tint/40 transition-colors"
                  >
                    <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">{t.printVisitList}</span>
                  </button>
                </>
              )}

              {!demoTriggered ? (
                <button
                  type="button"
                  onClick={triggerDemoMode}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-orange-dark hover:bg-orange-accent text-white text-xs font-semibold shadow-sm transition-colors"
                >
                  <BellRing className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.demoModeBtn}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={resetDemo}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-risk-red text-white text-xs font-semibold shadow-sm hover:opacity-95 transition-opacity"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.resetDemoBtn}</span>
                </button>
              )}
            </div>
          </div>
        </header>

        {/* Live Toast Notification */}
        {toast && (
          <div className="no-print px-4 sm:px-6 pt-4">
            <div
              role="status"
              aria-live="polite"
              className={`rounded-xl border p-3.5 shadow-soft flex flex-wrap items-center justify-between gap-3 ${
                toast.tone === 'alert'
                  ? 'bg-risk-redBg border-risk-red/40 text-teal-deep'
                  : toast.tone === 'success'
                    ? 'bg-risk-greenBg border-risk-green/30 text-teal-deep'
                    : 'bg-teal-soft border-teal-mid/30 text-teal-deep'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {toast.tone === 'alert' ? (
                  <BellRing className="w-5 h-5 text-risk-red shrink-0 mt-0.5 animate-pulse-alert" />
                ) : (
                  <CheckCircle2 className="w-5 h-5 text-risk-green shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="text-sm font-bold text-teal-deep">{toast.title}</p>
                  <p className="text-xs text-teal-muted">{toast.message}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {toast.motherId && (
                  <button
                    type="button"
                    onClick={() => navigate(`/mothers/${toast.motherId}`)}
                    className="px-3 py-1 rounded-lg bg-risk-red text-white text-xs font-semibold hover:opacity-90"
                  >
                    {t.sections.viewMother}
                  </button>
                )}
                <button
                  type="button"
                  onClick={dismissToast}
                  className="p-1 rounded-lg text-teal-muted hover:text-teal-deep"
                  aria-label="Dismiss notification"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-6 max-w-[1440px] w-full mx-auto">{children}</main>

        {/* Footer */}
        <footer className="no-print border-t border-sand bg-card/80 px-4 sm:px-6 py-4 text-xs text-teal-muted flex flex-wrap items-center justify-between gap-2">
          <div className="font-medium text-teal-deep">{t.safety.footerOrg}</div>
          <div className="flex flex-wrap items-center gap-3">
            <span>{t.safety.footerConsent}</span>
            <span aria-hidden="true">·</span>
            <span>{t.safety.screeningDisclaimer}</span>
          </div>
        </footer>
      </div>

      <PrintVisitListModal />
    </div>
  );
};
