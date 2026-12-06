export type RiskStatus = 'green' | 'yellow' | 'red';

export type Language = 'en' | 'hi';

export type ReferralStage =
  | 'flagged'
  | 'referred_to_phc'
  | 'seen_at_phc'
  | 'referred_higher'
  | 'closed';

export type MoodLevel = 'good' | 'okay' | 'low';

export type SignalQuality = 'good' | 'fair' | 'poor';

export interface Village {
  id: string;
  name: string;
  block: string;
  lat: number;
  lng: number;
  ashaIds: string[];
  lastAshaVisit: string;
  alertsLast7Days: number;
}

export interface AshaWorker {
  id: string;
  name: string;
  villageIds: string[];
  visitsThisWeek: number;
  avgResponseHours: number;
  phoneSynced: boolean;
  lastSyncedMinutesAgo: number;
  lastSyncedLabel: string;
}

export interface VitalPoint {
  day: string; // e.g., "Nov 21"
  isoDate: string;
  pulse: number;
  spo2: number;
  skinTemp: number;
  hasAlert?: boolean;
  alertType?: 'soft' | 'hard';
}

export interface PersonalBaseline {
  pulseMin: number;
  pulseMax: number;
  pulseCenter: number;
  spo2Min: number;
  spo2Max: number;
  spo2Center: number;
  tempMin: number;
  tempMax: number;
  tempCenter: number;
}

export interface MoodCheckIn {
  date: string;
  mood: MoodLevel;
  note?: string;
}

export interface AshaVisitEntry {
  id: string;
  date: string;
  ashaName: string;
  outcome: 'confirmed' | 'false_alarm' | 'routine_visit';
  note: string;
}

export interface Mother {
  id: string; // MR-0001
  villageId: string;
  villageName: string;
  gestationalWeeks: number;
  status: RiskStatus;
  plainReason: string;
  lastAlertAt: string | null;
  lastAlertMinutesAgo: number | null;
  lastAshaVisit: string;
  assignedAshaId: string;
  assignedAshaName: string;
  referralStage: ReferralStage | 'none';
  bandOnline: boolean;
  batteryPct: number;
  signalQuality: SignalQuality;
  lastBandSyncLabel: string;
  baseline: PersonalBaseline;
  vitals14d: VitalPoint[];
  moodHistory: MoodCheckIn[];
  visitLog: AshaVisitEntry[];
}

export interface AlertSafeguards {
  signalQualityOk: boolean;
  motionGatingApplied: boolean;
  persistenceWindowMet: boolean;
}

export interface AlertRecord {
  id: string;
  motherId: string;
  villageId: string;
  villageName: string;
  ashaId: string;
  ashaName: string;
  createdAt: string;
  hoursAgo: number;
  timeOfDayBucket: 'Night (10p–6a)' | 'Morning (6a–12p)' | 'Afternoon (12p–6p)' | 'Evening (6p–10p)';
  dayLabel: string;
  severity: 'yellow' | 'red';
  plainReason: string;
  softCheck: {
    timestamp: string;
    question: string;
    motherAnswer: string;
    resolvedAtSoftCheck: boolean;
  };
  hardAlert?: {
    timestamp: string;
    actionTaken: string;
    safeguards: AlertSafeguards;
  };
  ashaOutcome: 'confirmed' | 'false_alarm' | 'pending';
  responseHours: number | null;
}

export interface ReferralItem {
  id: string;
  motherId: string;
  villageId: string;
  villageName: string;
  reason: string;
  referredByAshaId: string;
  referredByAshaName: string;
  createdDate: string;
  daysWaiting: number;
  overdue: boolean;
  stage: ReferralStage;
  notes: string;
}

export interface FeedbackQuote {
  id: string;
  role: 'Mother' | 'ASHA' | 'ANM';
  speaker: string;
  quote: string;
}

export interface AnalyticsSummary {
  falseAlertsWeekly: Array<{
    week: string;
    falseAlertsPerMother: number;
    target: number;
  }>;
  precisionTrend: Array<{
    week: string;
    confirmationRatePct: number;
  }>;
  responseTimeHistogram: Array<{
    bucket: string;
    count: number;
  }>;
  alertsTrend7d: Array<{
    day: string;
    red: number;
    yellow: number;
    softResolved: number;
  }>;
  feedbackScores: Array<{
    metric: string;
    scoreOutOf5: number;
    respondentGroup: string;
  }>;
  quotes: FeedbackQuote[];
}

export interface DashboardSnapshot {
  phcName: string;
  district: string;
  state: string;
  villages: Village[];
  ashas: AshaWorker[];
  mothers: Mother[];
  alerts: AlertRecord[];
  referrals: ReferralItem[];
  analytics: AnalyticsSummary;
  syncSummary: {
    syncedLastHour: number;
    pendingPhones: number;
    lastUpdatedLabel: string;
    isOnline: boolean;
  };
}
