import { Language, Mother, ReferralItem, ReferralStage, RiskStatus } from '../types';
import { i18n } from './i18n';

export const RISK_COLORS: Record<
  RiskStatus,
  {
    hex: string;
    bgHex: string;
    badgeClass: string;
    dotClass: string;
    borderClass: string;
  }
> = {
  red: {
    hex: '#C82828',
    bgHex: '#FDECEC',
    badgeClass: 'bg-risk-redBg text-risk-red border border-risk-red/30',
    dotClass: 'bg-risk-red',
    borderClass: 'border-risk-red/40',
  },
  yellow: {
    hex: '#F2C14E',
    bgHex: '#FEF7E0',
    badgeClass: 'bg-risk-yellowBg text-risk-yellowText border border-risk-yellow',
    dotClass: 'bg-risk-yellow',
    borderClass: 'border-risk-yellow',
  },
  green: {
    hex: '#1B7A58',
    bgHex: '#E6F4EE',
    badgeClass: 'bg-risk-greenBg text-risk-green border border-risk-green/30',
    dotClass: 'bg-risk-green',
    borderClass: 'border-risk-green/30',
  },
};

export function getRiskLabel(status: RiskStatus, lang: Language): string {
  return i18n[lang].risk[status];
}

export function getRiskWeight(status: RiskStatus): number {
  if (status === 'red') return 3;
  if (status === 'yellow') return 2;
  return 1;
}

export function getHighestRisk(statuses: RiskStatus[]): RiskStatus {
  if (statuses.includes('red')) return 'red';
  if (statuses.includes('yellow')) return 'yellow';
  return 'green';
}

export function getStageLabel(stage: ReferralStage | 'none', lang: Language): string {
  if (stage === 'none') return lang === 'hi' ? 'कोई नहीं' : 'None';
  return i18n[lang].stages[stage];
}

export function formatMinutesAgo(minutes: number | null): string {
  if (minutes === null) return 'No recent alert';
  if (minutes < 60) return `${minutes}m ago`;
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hrs < 24) return mins > 0 ? `${hrs}h ${mins}m ago` : `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

function escapeCsvCell(value: string | number): string {
  const str = String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function triggerCsvDownload(filename: string, csvContent: string): void {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportMothersCsv(mothers: Mother[]): void {
  const headers = [
    'Mother ID',
    'Village',
    'Weeks Pregnant',
    'Status',
    'Plain Reason',
    'Last Alert',
    'Last ASHA Visit',
    'Assigned ASHA',
    'Referral Stage',
  ];
  const rows = mothers.map((m) => [
    m.id,
    m.villageName,
    m.gestationalWeeks,
    m.status.toUpperCase(),
    m.plainReason,
    m.lastAlertAt ?? 'None',
    m.lastAshaVisit,
    m.assignedAshaName,
    m.referralStage,
  ]);
  const csv = [headers, ...rows]
    .map((row) => row.map(escapeCsvCell).join(','))
    .join('\n');
  triggerCsvDownload('maaraksha-mothers-demo.csv', csv);
}

export function exportReferralsCsv(referrals: ReferralItem[]): void {
  const headers = [
    'Referral ID',
    'Mother ID',
    'Village',
    'Reason',
    'Referred By',
    'Date',
    'Days Waiting',
    'Overdue',
    'Stage',
    'Notes',
  ];
  const rows = referrals.map((r) => [
    r.id,
    r.motherId,
    r.villageName,
    r.reason,
    r.referredByAshaName,
    r.createdDate,
    r.daysWaiting,
    r.overdue ? 'Yes' : 'No',
    r.stage,
    r.notes,
  ]);
  const csv = [headers, ...rows]
    .map((row) => row.map(escapeCsvCell).join(','))
    .join('\n');
  triggerCsvDownload('maaraksha-referrals-demo.csv', csv);
}
