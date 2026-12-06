import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  fetchDashboardSnapshot,
  resetDemoSnapshot,
  triggerDemoLiveAlert,
  updateReferralStage,
} from '../lib/api';
import { i18n } from '../lib/i18n';
import { DashboardSnapshot, Language, ReferralStage } from '../types';

export interface ToastMessage {
  id: number;
  title: string;
  message: string;
  tone: 'alert' | 'success' | 'info';
  motherId?: string;
}

interface AppContextValue {
  snapshot: DashboardSnapshot | null;
  loading: boolean;
  language: Language;
  t: (typeof i18n)['en'];
  demoTriggered: boolean;
  demoMotherId: string | null;
  toast: ToastMessage | null;
  printModalOpen: boolean;
  setPrintModalOpen: (open: boolean) => void;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  triggerDemoMode: () => Promise<void>;
  resetDemo: () => Promise<void>;
  moveReferral: (referralId: string, stage: ReferralStage, note?: string) => Promise<void>;
  showToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [snapshot, setSnapshot] = useState<DashboardSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState<Language>('en');
  const [demoTriggered, setDemoTriggered] = useState(false);
  const [demoMotherId, setDemoMotherId] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [printModalOpen, setPrintModalOpen] = useState(false);

  useEffect(() => {
    fetchDashboardSnapshot().then((data) => {
      setSnapshot(data);
      setLoading(false);
    });
  }, []);

  const showToast = useCallback((next: Omit<ToastMessage, 'id'>) => {
    setToast({ ...next, id: Date.now() });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === 'en' ? 'hi' : 'en'));
  }, []);

  const triggerDemoMode = useCallback(async () => {
    const res = await triggerDemoLiveAlert();
    setSnapshot(res.snapshot);
    setDemoTriggered(true);
    setDemoMotherId(res.triggeredMotherId);
    showToast({
      title: `Hard Alert · ${res.triggeredMotherId} (Jamonia)`,
      message:
        'Resting pulse jumped +19 bpm above her baseline and SpO2 dipped to 93.2%. Call placed to ASHA Rekha (demo).',
      tone: 'alert',
      motherId: res.triggeredMotherId,
    });
  }, [showToast]);

  const resetDemo = useCallback(async () => {
    const fresh = await resetDemoSnapshot();
    setSnapshot(fresh);
    setDemoTriggered(false);
    setDemoMotherId(null);
    showToast({
      title: 'Demo reset',
      message: 'Restored initial seeded snapshot for Demo PHC.',
      tone: 'info',
    });
  }, [showToast]);

  const moveReferral = useCallback(
    async (referralId: string, stage: ReferralStage, note?: string) => {
      const updatedReferrals = await updateReferralStage(referralId, stage, note);
      setSnapshot((prev) => (prev ? { ...prev, referrals: updatedReferrals } : prev));
      showToast({
        title: 'Referral updated',
        message: `Moved ${referralId} to "${i18n[language].stages[stage]}".`,
        tone: 'success',
      });
    },
    [language, showToast]
  );

  return (
    <AppContext.Provider
      value={{
        snapshot,
        loading,
        language,
        t: i18n[language],
        demoTriggered,
        demoMotherId,
        toast,
        printModalOpen,
        setPrintModalOpen,
        setLanguage,
        toggleLanguage,
        triggerDemoMode,
        resetDemo,
        moveReferral,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
