import React from 'react';
import { AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getRiskLabel, RISK_COLORS } from '../lib/risk';
import { RiskStatus } from '../types';

interface RiskBadgeProps {
  status: RiskStatus;
  pulse?: boolean;
  size?: 'sm' | 'md';
}

export const RiskBadge: React.FC<RiskBadgeProps> = ({
  status,
  pulse = false,
  size = 'sm',
}) => {
  const { language } = useApp();
  const label = getRiskLabel(status, language);
  const styles = RISK_COLORS[status];

  const Icon =
    status === 'red' ? AlertTriangle : status === 'yellow' ? Clock : CheckCircle2;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-semibold ${styles.badgeClass} ${
        size === 'md' ? 'px-3 py-1 text-sm' : 'px-2.5 py-0.5 text-xs'
      } ${pulse && status === 'red' ? 'animate-pulse-alert' : ''}`}
      aria-label={`Risk status: ${label}`}
    >
      <Icon className={size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5'} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
};
