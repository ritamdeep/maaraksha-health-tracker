import { buildInitialSnapshot } from '../data/mockData';
import {
  AlertRecord,
  DashboardSnapshot,
  Mother,
  ReferralItem,
  ReferralStage,
} from '../types';

/**
 * Data access layer for MaaRaksha PHC Dashboard.
 * Currently backed by deterministic local mock data so the app deploys
 * as a static site on Netlify. Swap each async function below with a
 * `fetch(`${API_BASE}/...`)` call to connect to the FastAPI backend later.
 */

let memorySnapshot: DashboardSnapshot | null = null;

function getSnapshotSync(): DashboardSnapshot {
  if (!memorySnapshot) {
    memorySnapshot = buildInitialSnapshot();
  }
  return memorySnapshot;
}

export async function fetchDashboardSnapshot(): Promise<DashboardSnapshot> {
  return structuredClone(getSnapshotSync());
}

export async function fetchMotherById(id: string): Promise<Mother | undefined> {
  const snap = getSnapshotSync();
  const found = snap.mothers.find((m) => m.id === id);
  return found ? structuredClone(found) : undefined;
}

export async function fetchAlertsForMother(motherId: string): Promise<AlertRecord[]> {
  const snap = getSnapshotSync();
  return structuredClone(snap.alerts.filter((a) => a.motherId === motherId));
}

export async function updateReferralStage(
  referralId: string,
  newStage: ReferralStage,
  note?: string
): Promise<ReferralItem[]> {
  const snap = getSnapshotSync();
  snap.referrals = snap.referrals.map((ref) => {
    if (ref.id !== referralId) return ref;
    const isClosed = newStage === 'closed' || newStage === 'seen_at_phc';
    return {
      ...ref,
      stage: newStage,
      overdue: isClosed ? false : ref.overdue,
      notes: note !== undefined ? note : ref.notes,
    };
  });
  return structuredClone(snap.referrals);
}

export async function triggerDemoLiveAlert(): Promise<{
  snapshot: DashboardSnapshot;
  triggeredMotherId: string;
}> {
  const snap = getSnapshotSync();
  const targetId = 'MR-0003';

  snap.mothers = snap.mothers.map((m) => {
    if (m.id !== targetId) return m;
    const latestVital = m.vitals14d[m.vitals14d.length - 1];
    const updatedVitals = [
      ...m.vitals14d.slice(0, -1),
      {
        ...latestVital,
        pulse: m.baseline.pulseCenter + 19,
        spo2: 93.2,
        skinTemp: Number((m.baseline.tempCenter + 0.7).toFixed(1)),
        hasAlert: true,
        alertType: 'hard' as const,
      },
    ];
    return {
      ...m,
      status: 'red',
      plainReason:
        'Live demo alert: Resting pulse jumped +19 bpm above her personal baseline and SpO2 dipped to 93.2%',
      lastAlertAt: 'Just now',
      lastAlertMinutesAgo: 1,
      referralStage: 'flagged',
      vitals14d: updatedVitals,
    };
  });

  const existingDemoAlert = snap.alerts.some((a) => a.id === 'AL-DEMO-LIVE');
  if (!existingDemoAlert) {
    const targetMother = snap.mothers.find((m) => m.id === targetId)!;
    snap.alerts = [
      {
        id: 'AL-DEMO-LIVE',
        motherId: targetId,
        villageId: targetMother.villageId,
        villageName: targetMother.villageName,
        ashaId: targetMother.assignedAshaId,
        ashaName: targetMother.assignedAshaName,
        createdAt: 'Just now',
        hoursAgo: 0.02,
        timeOfDayBucket: 'Evening (6p–10p)',
        dayLabel: 'Dec 04',
        severity: 'red',
        plainReason:
          'Resting pulse +19 bpm above personal baseline and SpO2 dipped to 93.2%',
        softCheck: {
          timestamp: '2 mins ago',
          question: 'Your pulse is much higher than your resting baseline. How are you feeling?',
          motherAnswer: 'Feeling light-headed and short of breath',
          resolvedAtSoftCheck: false,
        },
        hardAlert: {
          timestamp: 'Just now',
          actionTaken: `Band buzzed · One-tap call placed to ${targetMother.assignedAshaName}`,
          safeguards: {
            signalQualityOk: true,
            motionGatingApplied: true,
            persistenceWindowMet: true,
          },
        },
        ashaOutcome: 'pending',
        responseHours: null,
      },
      ...snap.alerts,
    ];

    snap.villages = snap.villages.map((v) =>
      v.id === targetMother.villageId
        ? { ...v, alertsLast7Days: v.alertsLast7Days + 1 }
        : v
    );
  }

  snap.syncSummary = {
    ...snap.syncSummary,
    lastUpdatedLabel: 'Just now',
  };

  return {
    snapshot: structuredClone(snap),
    triggeredMotherId: targetId,
  };
}

export async function resetDemoSnapshot(): Promise<DashboardSnapshot> {
  memorySnapshot = buildInitialSnapshot();
  return structuredClone(memorySnapshot);
}
