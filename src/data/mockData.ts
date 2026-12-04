import {
  AlertRecord,
  AnalyticsSummary,
  AshaVisitEntry,
  AshaWorker,
  DashboardSnapshot,
  MoodCheckIn,
  MoodLevel,
  Mother,
  PersonalBaseline,
  ReferralItem,
  RiskStatus,
  SignalQuality,
  Village,
  VitalPoint,
} from '../types';

function createRng(seed: number) {
  let a = seed >>> 0;
  return function next(): number {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const DAY_LABELS_14 = [
  'Nov 21',
  'Nov 22',
  'Nov 23',
  'Nov 24',
  'Nov 25',
  'Nov 26',
  'Nov 27',
  'Nov 28',
  'Nov 29',
  'Nov 30',
  'Dec 01',
  'Dec 02',
  'Dec 03',
  'Dec 04',
];

const ISO_DATES_14 = [
  '2026-11-21',
  '2026-11-22',
  '2026-11-23',
  '2026-11-24',
  '2026-11-25',
  '2026-11-26',
  '2026-11-27',
  '2026-11-28',
  '2026-11-29',
  '2026-11-30',
  '2026-12-01',
  '2026-12-02',
  '2026-12-03',
  '2026-12-04',
];

const VILLAGES_BASE: Village[] = [
  {
    id: 'V1',
    name: 'Bilkisganj (Demo)',
    block: 'Sehore Block',
    lat: 23.184,
    lng: 77.203,
    ashaIds: ['A1', 'A8'],
    lastAshaVisit: 'Dec 04, 2026',
    alertsLast7Days: 6,
  },
  {
    id: 'V2',
    name: 'Kothri (Demo)',
    block: 'Sehore Block',
    lat: 23.229,
    lng: 77.068,
    ashaIds: ['A2'],
    lastAshaVisit: 'Dec 03, 2026',
    alertsLast7Days: 4,
  },
  {
    id: 'V3',
    name: 'Jamonia (Demo)',
    block: 'Sehore Block',
    lat: 23.262,
    lng: 77.152,
    ashaIds: ['A3'],
    lastAshaVisit: 'Dec 04, 2026',
    alertsLast7Days: 3,
  },
  {
    id: 'V4',
    name: 'Shyampur (Demo)',
    block: 'Sehore Block',
    lat: 23.271,
    lng: 77.246,
    ashaIds: ['A4'],
    lastAshaVisit: 'Dec 04, 2026',
    alertsLast7Days: 5,
  },
  {
    id: 'V5',
    name: 'Barkheda (Demo)',
    block: 'Sehore Block',
    lat: 23.149,
    lng: 77.118,
    ashaIds: ['A5', 'A8'],
    lastAshaVisit: 'Dec 02, 2026',
    alertsLast7Days: 2,
  },
  {
    id: 'V6',
    name: 'Ichhawar Link (Demo)',
    block: 'Sehore Block',
    lat: 23.138,
    lng: 77.044,
    ashaIds: ['A6', 'A8'],
    lastAshaVisit: 'Dec 01, 2026',
    alertsLast7Days: 3,
  },
  {
    id: 'V7',
    name: 'Amlaha (Demo)',
    block: 'Sehore Block',
    lat: 23.208,
    lng: 77.145,
    ashaIds: ['A7'],
    lastAshaVisit: 'Dec 04, 2026',
    alertsLast7Days: 2,
  },
];

const ASHAS_BASE: AshaWorker[] = [
  {
    id: 'A1',
    name: 'ASHA Sunita (demo)',
    villageIds: ['V1'],
    visitsThisWeek: 6,
    avgResponseHours: 1.4,
    phoneSynced: true,
    lastSyncedMinutesAgo: 12,
    lastSyncedLabel: '12m ago',
  },
  {
    id: 'A2',
    name: 'ASHA Kavita (demo)',
    villageIds: ['V2'],
    visitsThisWeek: 5,
    avgResponseHours: 1.9,
    phoneSynced: true,
    lastSyncedMinutesAgo: 28,
    lastSyncedLabel: '28m ago',
  },
  {
    id: 'A3',
    name: 'ASHA Rekha (demo)',
    villageIds: ['V3'],
    visitsThisWeek: 4,
    avgResponseHours: 2.2,
    phoneSynced: true,
    lastSyncedMinutesAgo: 45,
    lastSyncedLabel: '45m ago',
  },
  {
    id: 'A4',
    name: 'ASHA Meena (demo)',
    villageIds: ['V4'],
    visitsThisWeek: 5,
    avgResponseHours: 1.6,
    phoneSynced: true,
    lastSyncedMinutesAgo: 18,
    lastSyncedLabel: '18m ago',
  },
  {
    id: 'A5',
    name: 'ASHA Pooja (demo)',
    villageIds: ['V5'],
    visitsThisWeek: 4,
    avgResponseHours: 2.7,
    phoneSynced: false,
    lastSyncedMinutesAgo: 95,
    lastSyncedLabel: '1h 35m ago (queued)',
  },
  {
    id: 'A6',
    name: 'ASHA Savita (demo)',
    villageIds: ['V6'],
    visitsThisWeek: 3,
    avgResponseHours: 3.1,
    phoneSynced: false,
    lastSyncedMinutesAgo: 140,
    lastSyncedLabel: '2h 20m ago (queued)',
  },
  {
    id: 'A7',
    name: 'ASHA Anita (demo)',
    villageIds: ['V7'],
    visitsThisWeek: 4,
    avgResponseHours: 1.5,
    phoneSynced: true,
    lastSyncedMinutesAgo: 9,
    lastSyncedLabel: '9m ago',
  },
  {
    id: 'A8',
    name: 'ASHA Geeta (demo)',
    villageIds: ['V1', 'V5', 'V6'],
    visitsThisWeek: 4,
    avgResponseHours: 2.0,
    phoneSynced: true,
    lastSyncedMinutesAgo: 34,
    lastSyncedLabel: '34m ago',
  },
];

interface MotherSeedSpec {
  id: string;
  villageId: string;
  ashaId: string;
  weeks: number;
  status: RiskStatus;
  reason: string;
  lastAlertAt: string | null;
  lastAlertMinutesAgo: number | null;
  lastAshaVisit: string;
  referralStage: Mother['referralStage'];
  driftType?: 'pulse_spo2' | 'temp_pulse' | 'spo2_dip' | 'mild_pulse' | 'mild_temp';
  bandOnline?: boolean;
  batteryPct?: number;
  signalQuality?: SignalQuality;
}

const MOTHER_SPECS: MotherSeedSpec[] = [
  // 3 Red (Visit first)
  {
    id: 'MR-0007',
    villageId: 'V1',
    ashaId: 'A1',
    weeks: 33,
    status: 'red',
    reason: 'Resting pulse stayed 16 bpm above her normal for 3 days and SpO2 dipped twice last night',
    lastAlertAt: 'Dec 04, 21:45',
    lastAlertMinutesAgo: 35,
    lastAshaVisit: 'Dec 02, 2026',
    referralStage: 'referred_to_phc',
    driftType: 'pulse_spo2',
    bandOnline: true,
    batteryPct: 74,
    signalQuality: 'good',
  },
  {
    id: 'MR-0014',
    villageId: 'V4',
    ashaId: 'A4',
    weeks: 29,
    status: 'red',
    reason: 'Skin temperature stayed 0.8 °C above her baseline with raised resting pulse since yesterday',
    lastAlertAt: 'Dec 04, 20:10',
    lastAlertMinutesAgo: 130,
    lastAshaVisit: 'Dec 01, 2026',
    referralStage: 'flagged',
    driftType: 'temp_pulse',
    bandOnline: true,
    batteryPct: 62,
    signalQuality: 'good',
  },
  {
    id: 'MR-0022',
    villageId: 'V2',
    ashaId: 'A2',
    weeks: 36,
    status: 'red',
    reason: 'Repeated night-time SpO2 dips below her personal range and mother reported breathlessness in soft check',
    lastAlertAt: 'Dec 04, 18:50',
    lastAlertMinutesAgo: 210,
    lastAshaVisit: 'Nov 30, 2026',
    referralStage: 'flagged',
    driftType: 'spo2_dip',
    bandOnline: true,
    batteryPct: 16,
    signalQuality: 'fair',
  },

  // 6 Yellow (Check soon)
  {
    id: 'MR-0002',
    villageId: 'V1',
    ashaId: 'A1',
    weeks: 27,
    status: 'yellow',
    reason: 'Resting pulse drifted +9 bpm above her baseline over 48 hours; soft check reported mild tiredness',
    lastAlertAt: 'Dec 04, 14:20',
    lastAlertMinutesAgo: 480,
    lastAshaVisit: 'Dec 02, 2026',
    referralStage: 'none',
    driftType: 'mild_pulse',
    bandOnline: true,
    batteryPct: 58,
    signalQuality: 'good',
  },
  {
    id: 'MR-0009',
    villageId: 'V3',
    ashaId: 'A3',
    weeks: 31,
    status: 'yellow',
    reason: 'Skin temperature rose +0.5 °C above her usual range; scheduled for check soon',
    lastAlertAt: 'Dec 04, 11:05',
    lastAlertMinutesAgo: 675,
    lastAshaVisit: 'Dec 01, 2026',
    referralStage: 'seen_at_phc',
    driftType: 'mild_temp',
    bandOnline: true,
    batteryPct: 81,
    signalQuality: 'good',
  },
  {
    id: 'MR-0012',
    villageId: 'V4',
    ashaId: 'A4',
    weeks: 24,
    status: 'yellow',
    reason: 'Resting pulse elevated during rest for 2 consecutive nights; awaiting ASHA home follow-up',
    lastAlertAt: 'Dec 03, 22:15',
    lastAlertMinutesAgo: 1445,
    lastAshaVisit: 'Nov 29, 2026',
    referralStage: 'referred_to_phc',
    driftType: 'mild_pulse',
    bandOnline: false,
    batteryPct: 14,
    signalQuality: 'fair',
  },
  {
    id: 'MR-0018',
    villageId: 'V5',
    ashaId: 'A5',
    weeks: 35,
    status: 'yellow',
    reason: 'Single night SpO2 dip to 94% with lower mood check-in; check soon advised',
    lastAlertAt: 'Dec 03, 19:30',
    lastAlertMinutesAgo: 1610,
    lastAshaVisit: 'Nov 28, 2026',
    referralStage: 'none',
    driftType: 'mild_pulse',
    bandOnline: false,
    batteryPct: 47,
    signalQuality: 'poor',
  },
  {
    id: 'MR-0025',
    villageId: 'V6',
    ashaId: 'A6',
    weeks: 22,
    status: 'yellow',
    reason: 'Warm skin trend +0.5 °C above her baseline for 2 days; mother answered feeling okay',
    lastAlertAt: 'Dec 03, 16:40',
    lastAlertMinutesAgo: 1780,
    lastAshaVisit: 'Nov 30, 2026',
    referralStage: 'none',
    driftType: 'mild_temp',
    bandOnline: true,
    batteryPct: 68,
    signalQuality: 'good',
  },
  {
    id: 'MR-0027',
    villageId: 'V7',
    ashaId: 'A7',
    weeks: 30,
    status: 'yellow',
    reason: 'Resting pulse trending slightly above personal range; ASHA visit scheduled tomorrow morning',
    lastAlertAt: 'Dec 03, 09:10',
    lastAlertMinutesAgo: 2230,
    lastAshaVisit: 'Dec 01, 2026',
    referralStage: 'none',
    driftType: 'mild_pulse',
    bandOnline: true,
    batteryPct: 79,
    signalQuality: 'good',
  },

  // 19 Green (Routine)
  {
    id: 'MR-0001',
    villageId: 'V1',
    ashaId: 'A1',
    weeks: 21,
    status: 'green',
    reason: 'All vitals steady within her personal baseline; routine follow-up on track',
    lastAlertAt: null,
    lastAlertMinutesAgo: null,
    lastAshaVisit: 'Dec 03, 2026',
    referralStage: 'none',
    bandOnline: true,
    batteryPct: 88,
    signalQuality: 'good',
  },
  {
    id: 'MR-0003',
    villageId: 'V3',
    ashaId: 'A3',
    weeks: 34,
    status: 'green',
    reason: 'Readings within her normal personal range over the last 7 days',
    lastAlertAt: 'Nov 26, 15:20',
    lastAlertMinutesAgo: null,
    lastAshaVisit: 'Dec 02, 2026',
    referralStage: 'none',
    bandOnline: true,
    batteryPct: 76,
    signalQuality: 'good',
  },
  {
    id: 'MR-0004',
    villageId: 'V1',
    ashaId: 'A1',
    weeks: 18,
    status: 'green',
    reason: 'Resting pulse, SpO2, and temperature are steady within her baseline',
    lastAlertAt: null,
    lastAlertMinutesAgo: null,
    lastAshaVisit: 'Dec 01, 2026',
    referralStage: 'none',
    bandOnline: true,
    batteryPct: 91,
    signalQuality: 'good',
  },
  {
    id: 'MR-0005',
    villageId: 'V1',
    ashaId: 'A8',
    weeks: 28,
    status: 'green',
    reason: 'Routine readings; soft check last week resolved without escalation',
    lastAlertAt: 'Nov 28, 10:15',
    lastAlertMinutesAgo: null,
    lastAshaVisit: 'Dec 03, 2026',
    referralStage: 'closed',
    bandOnline: true,
    batteryPct: 67,
    signalQuality: 'good',
  },
  {
    id: 'MR-0006',
    villageId: 'V2',
    ashaId: 'A2',
    weeks: 16,
    status: 'green',
    reason: 'All readings comfortably inside her personal baseline',
    lastAlertAt: null,
    lastAlertMinutesAgo: null,
    lastAshaVisit: 'Dec 02, 2026',
    referralStage: 'none',
    bandOnline: true,
    batteryPct: 84,
    signalQuality: 'good',
  },
  {
    id: 'MR-0008',
    villageId: 'V2',
    ashaId: 'A2',
    weeks: 25,
    status: 'green',
    reason: 'Steady readings and good mood check-ins over the past week',
    lastAlertAt: null,
    lastAlertMinutesAgo: null,
    lastAshaVisit: 'Dec 01, 2026',
    referralStage: 'none',
    bandOnline: true,
    batteryPct: 54,
    signalQuality: 'good',
  },
  {
    id: 'MR-0010',
    villageId: 'V2',
    ashaId: 'A2',
    weeks: 32,
    status: 'green',
    reason: 'All vitals within personal range; seen at PHC last week and stable',
    lastAlertAt: 'Nov 25, 08:40',
    lastAlertMinutesAgo: null,
    lastAshaVisit: 'Dec 03, 2026',
    referralStage: 'closed',
    bandOnline: true,
    batteryPct: 72,
    signalQuality: 'good',
  },
  {
    id: 'MR-0011',
    villageId: 'V3',
    ashaId: 'A3',
    weeks: 20,
    status: 'green',
    reason: 'All vitals normal relative to her own baseline',
    lastAlertAt: null,
    lastAlertMinutesAgo: null,
    lastAshaVisit: 'Dec 02, 2026',
    referralStage: 'none',
    bandOnline: false,
    batteryPct: 43,
    signalQuality: 'fair',
  },
  {
    id: 'MR-0013',
    villageId: 'V3',
    ashaId: 'A3',
    weeks: 26,
    status: 'green',
    reason: 'Quiet resting pulse and steady oxygen saturation all week',
    lastAlertAt: null,
    lastAlertMinutesAgo: null,
    lastAshaVisit: 'Dec 04, 2026',
    referralStage: 'none',
    bandOnline: true,
    batteryPct: 90,
    signalQuality: 'good',
  },
  {
    id: 'MR-0015',
    villageId: 'V4',
    ashaId: 'A4',
    weeks: 19,
    status: 'green',
    reason: 'Within her baseline; routine antenatal check-in completed',
    lastAlertAt: null,
    lastAlertMinutesAgo: null,
    lastAshaVisit: 'Dec 02, 2026',
    referralStage: 'none',
    bandOnline: true,
    batteryPct: 66,
    signalQuality: 'good',
  },
  {
    id: 'MR-0016',
    villageId: 'V4',
    ashaId: 'A4',
    weeks: 37,
    status: 'green',
    reason: 'Term pregnancy vitals remain stable within personal range',
    lastAlertAt: 'Nov 27, 17:30',
    lastAlertMinutesAgo: null,
    lastAshaVisit: 'Dec 04, 2026',
    referralStage: 'referred_higher',
    bandOnline: true,
    batteryPct: 78,
    signalQuality: 'good',
  },
  {
    id: 'MR-0017',
    villageId: 'V5',
    ashaId: 'A5',
    weeks: 23,
    status: 'green',
    reason: 'Stable pulse and temperature; routine care continues',
    lastAlertAt: null,
    lastAlertMinutesAgo: null,
    lastAshaVisit: 'Dec 01, 2026',
    referralStage: 'none',
    bandOnline: true,
    batteryPct: 18,
    signalQuality: 'good',
  },
  {
    id: 'MR-0019',
    villageId: 'V5',
    ashaId: 'A5',
    weeks: 29,
    status: 'green',
    reason: 'All vitals within personal range; phone sync pending when back in network',
    lastAlertAt: null,
    lastAlertMinutesAgo: null,
    lastAshaVisit: 'Nov 30, 2026',
    referralStage: 'none',
    bandOnline: false,
    batteryPct: 52,
    signalQuality: 'poor',
  },
  {
    id: 'MR-0020',
    villageId: 'V5',
    ashaId: 'A8',
    weeks: 17,
    status: 'green',
    reason: 'All readings steady within baseline',
    lastAlertAt: null,
    lastAlertMinutesAgo: null,
    lastAshaVisit: 'Dec 02, 2026',
    referralStage: 'none',
    bandOnline: true,
    batteryPct: 85,
    signalQuality: 'good',
  },
  {
    id: 'MR-0021',
    villageId: 'V6',
    ashaId: 'A6',
    weeks: 28,
    status: 'green',
    reason: 'No drift detected; routine follow-up scheduled',
    lastAlertAt: null,
    lastAlertMinutesAgo: null,
    lastAshaVisit: 'Nov 29, 2026',
    referralStage: 'none',
    bandOnline: true,
    batteryPct: 63,
    signalQuality: 'good',
  },
  {
    id: 'MR-0023',
    villageId: 'V6',
    ashaId: 'A6',
    weeks: 31,
    status: 'green',
    reason: 'Vitals match personal baseline; false alarm on Nov 26 after walking cleared',
    lastAlertAt: 'Nov 26, 12:10',
    lastAlertMinutesAgo: null,
    lastAshaVisit: 'Dec 01, 2026',
    referralStage: 'none',
    bandOnline: true,
    batteryPct: 71,
    signalQuality: 'good',
  },
  {
    id: 'MR-0024',
    villageId: 'V6',
    ashaId: 'A8',
    weeks: 22,
    status: 'green',
    reason: 'Steady readings and positive mood check-ins',
    lastAlertAt: null,
    lastAlertMinutesAgo: null,
    lastAshaVisit: 'Dec 03, 2026',
    referralStage: 'none',
    bandOnline: true,
    batteryPct: 89,
    signalQuality: 'good',
  },
  {
    id: 'MR-0026',
    villageId: 'V7',
    ashaId: 'A7',
    weeks: 25,
    status: 'green',
    reason: 'All readings within her normal baseline range',
    lastAlertAt: null,
    lastAlertMinutesAgo: null,
    lastAshaVisit: 'Dec 04, 2026',
    referralStage: 'none',
    bandOnline: true,
    batteryPct: 77,
    signalQuality: 'good',
  },
  {
    id: 'MR-0028',
    villageId: 'V7',
    ashaId: 'A7',
    weeks: 20,
    status: 'green',
    reason: 'Routine readings; wearing band consistently at night',
    lastAlertAt: null,
    lastAlertMinutesAgo: null,
    lastAshaVisit: 'Dec 03, 2026',
    referralStage: 'none',
    bandOnline: true,
    batteryPct: 82,
    signalQuality: 'good',
  },
];

function generateBaseline(rng: () => number): PersonalBaseline {
  const pulseCenter = Math.round(70 + rng() * 12);
  const spo2Center = Number((97.4 + rng() * 1.1).toFixed(1));
  const tempCenter = Number((36.4 + rng() * 0.4).toFixed(1));
  return {
    pulseMin: pulseCenter - 6,
    pulseMax: pulseCenter + 6,
    pulseCenter,
    spo2Min: Number((spo2Center - 1.5).toFixed(1)),
    spo2Max: 99.5,
    spo2Center,
    tempMin: Number((tempCenter - 0.3).toFixed(1)),
    tempMax: Number((tempCenter + 0.3).toFixed(1)),
    tempCenter,
  };
}

function generateVitals14d(
  rng: () => number,
  baseline: PersonalBaseline,
  spec: MotherSeedSpec
): VitalPoint[] {
  return DAY_LABELS_14.map((day, idx) => {
    let pulseOffset = (rng() - 0.5) * 6;
    let spo2Offset = (rng() - 0.5) * 1.1;
    let tempOffset = (rng() - 0.5) * 0.3;
    let hasAlert = false;
    let alertType: 'soft' | 'hard' | undefined;

    const isLast3 = idx >= 11;
    const isLast2 = idx >= 12;

    if (spec.driftType === 'pulse_spo2' && isLast3) {
      pulseOffset = 12 + (idx - 10) * 2.5 + rng() * 2;
      spo2Offset = -2.6 - (idx - 11) * 0.6;
      hasAlert = idx >= 12;
      alertType = idx === 13 ? 'hard' : 'soft';
    } else if (spec.driftType === 'temp_pulse' && isLast2) {
      tempOffset = 0.75 + (idx - 12) * 0.15;
      pulseOffset = 11 + rng() * 3;
      hasAlert = true;
      alertType = idx === 13 ? 'hard' : 'soft';
    } else if (spec.driftType === 'spo2_dip' && isLast3) {
      spo2Offset = -3.4 - (idx - 11) * 0.5;
      pulseOffset = 8 + rng() * 3;
      hasAlert = idx >= 12;
      alertType = idx === 13 ? 'hard' : 'soft';
    } else if (spec.driftType === 'mild_pulse' && isLast2) {
      pulseOffset = 8.5 + rng() * 2;
      hasAlert = idx === 13;
      alertType = 'soft';
    } else if (spec.driftType === 'mild_temp' && isLast2) {
      tempOffset = 0.5 + rng() * 0.1;
      hasAlert = idx === 13;
      alertType = 'soft';
    }

    const pulse = Math.min(108, Math.max(58, Math.round(baseline.pulseCenter + pulseOffset)));
    const spo2 = Math.min(100, Math.max(91.5, Number((baseline.spo2Center + spo2Offset).toFixed(1))));
    const skinTemp = Math.min(
      38.2,
      Math.max(35.5, Number((baseline.tempCenter + tempOffset).toFixed(1)))
    );

    return {
      day,
      isoDate: ISO_DATES_14[idx],
      pulse,
      spo2,
      skinTemp,
      hasAlert,
      alertType,
    };
  });
}

function generateMoodHistory(rng: () => number, status: RiskStatus): MoodCheckIn[] {
  const dates = ['Nov 28', 'Nov 29', 'Nov 30', 'Dec 01', 'Dec 02', 'Dec 03', 'Dec 04'];
  return dates.map((date, i) => {
    let mood: MoodLevel = 'good';
    if (status === 'red' && i >= 5) {
      mood = i === 6 ? 'low' : 'okay';
    } else if (status === 'yellow' && i === 6) {
      mood = 'okay';
    } else if (rng() > 0.72) {
      mood = 'okay';
    }
    const note =
      mood === 'low'
        ? 'Reported tiredness & mild dizziness in app check-in'
        : mood === 'okay'
          ? 'Sleeping lightly; asked for follow-up'
          : undefined;
    return { date, mood, note };
  });
}

function generateVisitLog(spec: MotherSeedSpec, ashaName: string): AshaVisitEntry[] {
  const entries: AshaVisitEntry[] = [
    {
      id: `${spec.id}-V1`,
      date: spec.lastAshaVisit,
      ashaName,
      outcome:
        spec.status === 'red'
          ? 'confirmed'
          : spec.status === 'yellow'
            ? 'routine_visit'
            : 'routine_visit',
      note:
        spec.status === 'red'
          ? 'Checked mother at home; advised PHC visit and coordinated transport.'
          : spec.status === 'yellow'
            ? 'Home check scheduled; resting hydration and nutrition reviewed.'
            : 'Routine antenatal visit; band fit and charging cable checked.',
    },
  ];
  if (spec.id === 'MR-0023') {
    entries.push({
      id: 'MR-0023-V2',
      date: 'Nov 26, 2026',
      ashaName,
      outcome: 'false_alarm',
      note: 'Mother had just returned from fetching water; vitals settled after 15 mins rest.',
    });
  }
  return entries;
}

export function buildInitialSnapshot(): DashboardSnapshot {
  const rng = createRng(20270314);
  const villageMap = new Map(VILLAGES_BASE.map((v) => [v.id, v]));
  const ashaMap = new Map(ASHAS_BASE.map((a) => [a.id, a]));

  const mothers: Mother[] = MOTHER_SPECS.map((spec) => {
    const village = villageMap.get(spec.villageId)!;
    const asha = ashaMap.get(spec.ashaId)!;
    const baseline = generateBaseline(rng);
    const vitals14d = generateVitals14d(rng, baseline, spec);
    return {
      id: spec.id,
      villageId: spec.villageId,
      villageName: village.name,
      gestationalWeeks: spec.weeks,
      status: spec.status,
      plainReason: spec.reason,
      lastAlertAt: spec.lastAlertAt,
      lastAlertMinutesAgo: spec.lastAlertMinutesAgo,
      lastAshaVisit: spec.lastAshaVisit,
      assignedAshaId: spec.ashaId,
      assignedAshaName: asha.name,
      referralStage: spec.referralStage,
      bandOnline: spec.bandOnline ?? true,
      batteryPct: spec.batteryPct ?? Math.round(55 + rng() * 40),
      signalQuality: spec.signalQuality ?? 'good',
      lastBandSyncLabel: (spec.bandOnline ?? true) ? 'Synced < 30m' : 'Queued on phone (offline)',
      baseline,
      vitals14d,
      moodHistory: generateMoodHistory(rng, spec.status),
      visitLog: generateVisitLog(spec, asha.name),
    };
  });

  const alerts: AlertRecord[] = [
    {
      id: 'AL-130',
      motherId: 'MR-0007',
      villageId: 'V1',
      villageName: 'Bilkisganj (Demo)',
      ashaId: 'A1',
      ashaName: 'ASHA Sunita (demo)',
      createdAt: 'Dec 04, 21:45',
      hoursAgo: 0.6,
      timeOfDayBucket: 'Evening (6p–10p)',
      dayLabel: 'Dec 04',
      severity: 'red',
      plainReason: 'Resting pulse +16 bpm above baseline for 3 days + 2 night SpO2 dips',
      softCheck: {
        timestamp: 'Dec 04, 21:15',
        question: 'Your pulse has been higher than your usual resting level. How are you feeling?',
        motherAnswer: 'Feeling dizzy when standing up and short of breath',
        resolvedAtSoftCheck: false,
      },
      hardAlert: {
        timestamp: 'Dec 04, 21:45',
        actionTaken: 'Band buzzed gently · One-tap call placed to ASHA Sunita (demo)',
        safeguards: {
          signalQualityOk: true,
          motionGatingApplied: true,
          persistenceWindowMet: true,
        },
      },
      ashaOutcome: 'confirmed',
      responseHours: 0.8,
    },
    {
      id: 'AL-129',
      motherId: 'MR-0014',
      villageId: 'V4',
      villageName: 'Shyampur (Demo)',
      ashaId: 'A4',
      ashaName: 'ASHA Meena (demo)',
      createdAt: 'Dec 04, 20:10',
      hoursAgo: 2.2,
      timeOfDayBucket: 'Evening (6p–10p)',
      dayLabel: 'Dec 04',
      severity: 'red',
      plainReason: 'Skin temperature +0.8 °C above baseline with elevated resting pulse',
      softCheck: {
        timestamp: 'Dec 04, 19:35',
        question: 'Your skin temperature looks warmer than usual. Do you feel feverish or unwell?',
        motherAnswer: 'Feeling warm and weak since afternoon',
        resolvedAtSoftCheck: false,
      },
      hardAlert: {
        timestamp: 'Dec 04, 20:10',
        actionTaken: 'Band buzzed gently · Call placed to ASHA Meena (demo)',
        safeguards: {
          signalQualityOk: true,
          motionGatingApplied: true,
          persistenceWindowMet: true,
        },
      },
      ashaOutcome: 'pending',
      responseHours: null,
    },
    {
      id: 'AL-128',
      motherId: 'MR-0022',
      villageId: 'V2',
      villageName: 'Kothri (Demo)',
      ashaId: 'A2',
      ashaName: 'ASHA Kavita (demo)',
      createdAt: 'Dec 04, 18:50',
      hoursAgo: 3.5,
      timeOfDayBucket: 'Evening (6p–10p)',
      dayLabel: 'Dec 04',
      severity: 'red',
      plainReason: 'Night SpO2 dipped below personal range twice with breathlessness reported',
      softCheck: {
        timestamp: 'Dec 04, 18:20',
        question: 'Your oxygen reading dipped at rest. Are you feeling comfortable?',
        motherAnswer: 'Mild breathlessness while lying down',
        resolvedAtSoftCheck: false,
      },
      hardAlert: {
        timestamp: 'Dec 04, 18:50',
        actionTaken: 'Band buzzed gently · Call placed to ASHA Kavita (demo)',
        safeguards: {
          signalQualityOk: true,
          motionGatingApplied: true,
          persistenceWindowMet: true,
        },
      },
      ashaOutcome: 'confirmed',
      responseHours: 1.4,
    },
    {
      id: 'AL-127',
      motherId: 'MR-0002',
      villageId: 'V1',
      villageName: 'Bilkisganj (Demo)',
      ashaId: 'A1',
      ashaName: 'ASHA Sunita (demo)',
      createdAt: 'Dec 04, 14:20',
      hoursAgo: 8.0,
      timeOfDayBucket: 'Afternoon (12p–6p)',
      dayLabel: 'Dec 04',
      severity: 'yellow',
      plainReason: 'Resting pulse drifted +9 bpm above her baseline over 48 hours',
      softCheck: {
        timestamp: 'Dec 04, 14:20',
        question: 'Your resting pulse is slightly higher than your usual. How are you feeling today?',
        motherAnswer: 'A little tired after household work, resting now',
        resolvedAtSoftCheck: true,
      },
      ashaOutcome: 'confirmed',
      responseHours: 1.6,
    },
    {
      id: 'AL-126',
      motherId: 'MR-0009',
      villageId: 'V3',
      villageName: 'Jamonia (Demo)',
      ashaId: 'A3',
      ashaName: 'ASHA Rekha (demo)',
      createdAt: 'Dec 04, 11:05',
      hoursAgo: 11.2,
      timeOfDayBucket: 'Morning (6a–12p)',
      dayLabel: 'Dec 04',
      severity: 'yellow',
      plainReason: 'Skin temperature +0.5 °C above personal baseline',
      softCheck: {
        timestamp: 'Dec 04, 11:05',
        question: 'Your temperature is slightly above your normal. Are you feeling okay?',
        motherAnswer: 'Mild headache since morning',
        resolvedAtSoftCheck: true,
      },
      ashaOutcome: 'confirmed',
      responseHours: 2.1,
    },
  ];

  // Generate 25 additional realistic historical alerts (total 30 alerts)
  const buckets: AlertRecord['timeOfDayBucket'][] = [
    'Night (10p–6a)',
    'Morning (6a–12p)',
    'Afternoon (12p–6p)',
    'Evening (6p–10p)',
  ];
  const histDays = ['Nov 28', 'Nov 29', 'Nov 30', 'Dec 01', 'Dec 02', 'Dec 03'];
  for (let i = 0; i < 25; i++) {
    const mother = mothers[(i * 3 + 1) % mothers.length];
    const isHard = i % 3 === 0;
    const isFalseAlarm = i % 6 === 2;
    const dayLabel = histDays[i % histDays.length];
    const bucket = buckets[(i + 1) % buckets.length];
    const respHrs = Number((0.9 + (i % 6) * 0.45).toFixed(1));
    alerts.push({
      id: `AL-${125 - i}`,
      motherId: mother.id,
      villageId: mother.villageId,
      villageName: mother.villageName,
      ashaId: mother.assignedAshaId,
      ashaName: mother.assignedAshaName,
      createdAt: `${dayLabel}, ${10 + (i % 10)}:15`,
      hoursAgo: 24 + i * 5,
      timeOfDayBucket: bucket,
      dayLabel,
      severity: isHard ? 'red' : 'yellow',
      plainReason: isFalseAlarm
        ? 'Brief pulse rise during daytime chores (cleared on rest)'
        : 'Temporary drift from personal baseline checked with mother',
      softCheck: {
        timestamp: `${dayLabel}, ${9 + (i % 10)}:50`,
        question: 'Your readings drifted slightly from your usual range. How do you feel?',
        motherAnswer: isFalseAlarm ? 'Was walking back from handpump; feeling fine now' : 'Feeling a bit fatigued',
        resolvedAtSoftCheck: !isHard,
      },
      hardAlert: isHard
        ? {
            timestamp: `${dayLabel}, ${10 + (i % 10)}:15`,
            actionTaken: `Band buzzed · Call placed to ${mother.assignedAshaName}`,
            safeguards: {
              signalQualityOk: true,
              motionGatingApplied: true,
              persistenceWindowMet: true,
            },
          }
        : undefined,
      ashaOutcome: isFalseAlarm ? 'false_alarm' : 'confirmed',
      responseHours: respHrs,
    });
  }

  const referrals: ReferralItem[] = [
    {
      id: 'REF-01',
      motherId: 'MR-0014',
      villageId: 'V4',
      villageName: 'Shyampur (Demo)',
      reason: 'Persistent +0.8 °C skin temperature drift & raised resting pulse',
      referredByAshaId: 'A4',
      referredByAshaName: 'ASHA Meena (demo)',
      createdDate: 'Nov 30, 2026',
      daysWaiting: 4,
      overdue: true,
      stage: 'flagged',
      notes: 'Family arranging transport for PHC morning OPD.',
    },
    {
      id: 'REF-02',
      motherId: 'MR-0022',
      villageId: 'V2',
      villageName: 'Kothri (Demo)',
      reason: 'Repeated night SpO2 dips and breathlessness at 36 weeks',
      referredByAshaId: 'A2',
      referredByAshaName: 'ASHA Kavita (demo)',
      createdDate: 'Dec 03, 2026',
      daysWaiting: 1,
      overdue: false,
      stage: 'flagged',
      notes: 'ASHA visited; priority transport requested.',
    },
    {
      id: 'REF-03',
      motherId: 'MR-0007',
      villageId: 'V1',
      villageName: 'Bilkisganj (Demo)',
      reason: '3-day elevated resting pulse + night SpO2 dips + dizziness',
      referredByAshaId: 'A1',
      referredByAshaName: 'ASHA Sunita (demo)',
      createdDate: 'Dec 02, 2026',
      daysWaiting: 2,
      overdue: false,
      stage: 'referred_to_phc',
      notes: 'PHC ANM notified for morning antenatal evaluation.',
    },
    {
      id: 'REF-04',
      motherId: 'MR-0012',
      villageId: 'V4',
      villageName: 'Shyampur (Demo)',
      reason: 'Two nights of elevated resting pulse at 24 weeks',
      referredByAshaId: 'A4',
      referredByAshaName: 'ASHA Meena (demo)',
      createdDate: 'Nov 29, 2026',
      daysWaiting: 5,
      overdue: true,
      stage: 'referred_to_phc',
      notes: 'Overdue for PHC check — follow up with family today.',
    },
    {
      id: 'REF-05',
      motherId: 'MR-0009',
      villageId: 'V3',
      villageName: 'Jamonia (Demo)',
      reason: 'Warm skin trend +0.5 °C and mild headache',
      referredByAshaId: 'A3',
      referredByAshaName: 'ASHA Rekha (demo)',
      createdDate: 'Dec 03, 2026',
      daysWaiting: 1,
      overdue: false,
      stage: 'seen_at_phc',
      notes: 'Seen by PHC Medical Officer; hydration & rest advised, repeat check in 48h.',
    },
    {
      id: 'REF-06',
      motherId: 'MR-0016',
      villageId: 'V4',
      villageName: 'Shyampur (Demo)',
      reason: 'Term pregnancy (37w) referred for planned CHC delivery check',
      referredByAshaId: 'A4',
      referredByAshaName: 'ASHA Meena (demo)',
      createdDate: 'Nov 27, 2026',
      daysWaiting: 2,
      overdue: false,
      stage: 'referred_higher',
      notes: 'Referred to Sehore CHC maternity wing; vitals stable.',
    },
    {
      id: 'REF-07',
      motherId: 'MR-0010',
      villageId: 'V2',
      villageName: 'Kothri (Demo)',
      reason: 'Resolved night pulse spike; checked at PHC',
      referredByAshaId: 'A2',
      referredByAshaName: 'ASHA Kavita (demo)',
      createdDate: 'Nov 25, 2026',
      daysWaiting: 0,
      overdue: false,
      stage: 'closed',
      notes: 'Cleared by ANM; mother back on routine monitoring.',
    },
    {
      id: 'REF-08',
      motherId: 'MR-0005',
      villageId: 'V1',
      villageName: 'Bilkisganj (Demo)',
      reason: 'Mild fever check resolved after PHC visit',
      referredByAshaId: 'A8',
      referredByAshaName: 'ASHA Geeta (demo)',
      createdDate: 'Nov 28, 2026',
      daysWaiting: 0,
      overdue: false,
      stage: 'closed',
      notes: 'Completed check; returned to routine baseline.',
    },
  ];

  const analytics: AnalyticsSummary = {
    falseAlertsWeekly: [
      { week: 'Wk 1', falseAlertsPerMother: 0.92, target: 0.5 },
      { week: 'Wk 2', falseAlertsPerMother: 0.74, target: 0.5 },
      { week: 'Wk 3', falseAlertsPerMother: 0.58, target: 0.5 },
      { week: 'Wk 4', falseAlertsPerMother: 0.44, target: 0.5 },
      { week: 'Wk 5', falseAlertsPerMother: 0.36, target: 0.5 },
      { week: 'Wk 6', falseAlertsPerMother: 0.31, target: 0.5 },
    ],
    precisionTrend: [
      { week: 'Wk 1', confirmationRatePct: 62 },
      { week: 'Wk 2', confirmationRatePct: 69 },
      { week: 'Wk 3', confirmationRatePct: 74 },
      { week: 'Wk 4', confirmationRatePct: 79 },
      { week: 'Wk 5', confirmationRatePct: 82 },
      { week: 'Wk 6', confirmationRatePct: 84 },
    ],
    responseTimeHistogram: [
      { bucket: '< 1h', count: 8 },
      { bucket: '1–2h', count: 12 },
      { bucket: '2–4h', count: 7 },
      { bucket: '4–8h', count: 2 },
      { bucket: '> 8h', count: 1 },
    ],
    alertsTrend7d: [
      { day: 'Nov 28', red: 1, yellow: 3, softResolved: 4 },
      { day: 'Nov 29', red: 2, yellow: 2, softResolved: 5 },
      { day: 'Nov 30', red: 1, yellow: 4, softResolved: 3 },
      { day: 'Dec 01', red: 2, yellow: 3, softResolved: 4 },
      { day: 'Dec 02', red: 1, yellow: 3, softResolved: 6 },
      { day: 'Dec 03', red: 2, yellow: 4, softResolved: 5 },
      { day: 'Dec 04', red: 3, yellow: 2, softResolved: 4 },
    ],
    feedbackScores: [
      { metric: 'Band comfort & ease of wear', scoreOutOf5: 4.5, respondentGroup: 'Mothers (n=28)' },
      { metric: 'Soft check clarity & calm tone', scoreOutOf5: 4.7, respondentGroup: 'Mothers (n=28)' },
      { metric: 'Trust in visit-first priority', scoreOutOf5: 4.6, respondentGroup: 'ASHAs (n=8)' },
      { metric: 'Manageable daily workload', scoreOutOf5: 4.3, respondentGroup: 'ASHAs (n=8)' },
    ],
    quotes: [
      {
        id: 'Q1',
        role: 'ASHA',
        speaker: 'ASHA Sunita (demo) · Bilkisganj',
        quote:
          'Earlier I visited houses by distance. Now I open the list in the morning and know which mother needs me first.',
      },
      {
        id: 'Q2',
        role: 'Mother',
        speaker: 'Mother MR-0007 (demo) · 33 weeks',
        quote:
          'The soft check asks gently before alerting anyone. When I felt dizzy at night, Sunita didi called within the hour.',
      },
      {
        id: 'Q3',
        role: 'ANM',
        speaker: 'PHC ANM (demo) · Demo PHC, Sehore',
        quote:
          'Seeing the plain reason—not just a number—helps us triage referrals faster without adding extra register paperwork.',
      },
    ],
  };

  return {
    phcName: 'Demo PHC',
    district: 'Sehore',
    state: 'Madhya Pradesh',
    villages: VILLAGES_BASE,
    ashas: ASHAS_BASE,
    mothers,
    alerts,
    referrals,
    analytics,
    syncSummary: {
      syncedLastHour: 6,
      pendingPhones: 2,
      lastUpdatedLabel: '4 mins ago',
      isOnline: true,
    },
  };
}
