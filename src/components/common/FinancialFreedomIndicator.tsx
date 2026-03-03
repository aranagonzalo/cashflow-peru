'use client';

import Icon from '@/components/ui/AppIcon';

interface FinancialFreedomIndicatorProps {
  percentage: number; // 0-100
  compact?: boolean;
}

const getStatusColor = (pct: number) => {
  if (pct >= 100) return 'text-success';
  if (pct >= 75) return 'text-primary';
  if (pct >= 50) return 'text-warning';
  return 'text-text-secondary';
};

const getBarColor = (pct: number) => {
  if (pct >= 100) return 'bg-success';
  if (pct >= 75) return 'bg-primary';
  if (pct >= 50) return 'bg-warning';
  return 'bg-muted-foreground';
};

const FinancialFreedomIndicator = ({
  percentage,
  compact = false,
}: FinancialFreedomIndicatorProps) => {
  const clamped = Math.min(100, Math.max(0, percentage));
  const statusColor = getStatusColor(clamped);
  const barColor = getBarColor(clamped);

  if (compact) {
    return (
      <div
        className="flex items-center gap-2"
        title={`Libertad Financiera: ${clamped.toFixed(1)}%`}
        aria-label={`Indicador de libertad financiera: ${clamped.toFixed(1)}%`}
      >
        <Icon name="ChartBarIcon" size={16} variant="outline" className={statusColor} />
        <div className="flex flex-col gap-0.5">
          <span className={`font-data text-xs font-medium ${statusColor}`}>
            {clamped.toFixed(1)}%
          </span>
          <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-[250ms] cubic-bezier(0.34,1.56,0.64,1) ${barColor}`}
              style={{ width: `${clamped}%` }}
              role="progressbar"
              aria-valuenow={clamped}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex items-center gap-3 px-3 py-2 rounded-md bg-muted border border-border"
      aria-label={`Indicador de libertad financiera: ${clamped.toFixed(1)}%`}
    >
      <Icon name="ChartBarIcon" size={18} variant="outline" className={statusColor} />
      <div className="flex flex-col gap-1 min-w-[120px]">
        <div className="flex items-center justify-between">
          <span className="font-caption text-xs text-text-secondary">Libertad Financiera</span>
          <span className={`font-data text-xs font-medium ${statusColor}`}>
            {clamped.toFixed(1)}%
          </span>
        </div>
        <div className="w-full h-1.5 bg-border rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-[250ms] ${barColor}`}
            style={{ width: `${clamped}%` }}
            role="progressbar"
            aria-valuenow={clamped}
            aria-valuemin={0}
            aria-valuemax={100}
          />
        </div>
      </div>
    </div>
  );
};

export default FinancialFreedomIndicator;
