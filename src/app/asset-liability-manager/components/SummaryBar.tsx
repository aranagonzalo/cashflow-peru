'use client';

import Icon from '@/components/ui/AppIcon';

interface SummaryBarProps {
  totalAssets: number;
  totalLiabilities: number;
  totalPassiveCashflow: number;
  totalMonthlyPayments: number;
  totalNetIncome: number;
}

const formatCurrency = (n: number) =>
  `S/ ${n.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function SummaryBar({
  totalAssets,
  totalLiabilities,
  totalPassiveCashflow,
  totalMonthlyPayments,
  totalNetIncome,
}: SummaryBarProps) {
  const netWorth = totalAssets - totalLiabilities;
  const freedomPct =
    totalMonthlyPayments > 0
      ? Math.min(100, (totalPassiveCashflow / totalMonthlyPayments) * 100)
      : 0;

  const stats = [
    {
      label: 'Total Activos',
      value: formatCurrency(totalAssets),
      color: 'text-success',
      icon: 'ArrowTrendingUpIcon' as const,
    },
    {
      label: 'Total Pasivos',
      value: formatCurrency(totalLiabilities),
      color: 'text-destructive',
      icon: 'ArrowTrendingDownIcon' as const,
    },
    {
      label: 'Patrimonio Neto',
      value: formatCurrency(netWorth),
      color: netWorth >= 0 ? 'text-primary' : 'text-destructive',
      icon: 'ScaleIcon' as const,
    },
    {
      label: 'Flujo Pasivo/Mes',
      value: formatCurrency(totalPassiveCashflow),
      color: 'text-success',
      icon: 'BanknotesIcon' as const,
    },
    {
      label: 'Ingresos Netos/Mes',
      value: formatCurrency(totalNetIncome),
      color: 'text-primary',
      icon: 'WalletIcon' as const,
    },
  ];

  return (
    <div className="bg-card border border-border rounded-xl p-4 mb-6">
      <div className="flex flex-wrap gap-4 items-center justify-between">
        <div className="flex flex-wrap gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-md bg-muted flex items-center justify-center flex-shrink-0">
                <Icon name={stat.icon} size={16} variant="outline" className={stat.color} />
              </div>
              <div>
                <p className="text-xs text-text-secondary leading-none mb-0.5">{stat.label}</p>
                <p className={`font-data font-semibold text-sm ${stat.color}`}>{stat.value}</p>
              </div>
            </div>
          ))}
        </div>
        {/* Freedom gauge */}
        <div className="flex items-center gap-3 bg-muted rounded-lg px-4 py-2 min-w-[200px]">
          <Icon
            name="ChartBarIcon"
            size={18}
            variant="outline"
            className={freedomPct >= 100 ? 'text-success' : 'text-warning'}
          />
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-text-secondary font-medium">Libertad Financiera</span>
              <span
                className={`font-data text-xs font-semibold ${freedomPct >= 100 ? 'text-success' : freedomPct >= 75 ? 'text-primary' : 'text-warning'}`}
              >
                {freedomPct.toFixed(1)}%
              </span>
            </div>
            <div className="w-full h-2 bg-border rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${freedomPct >= 100 ? 'bg-success' : freedomPct >= 75 ? 'bg-primary' : 'bg-warning'}`}
                style={{ width: `${Math.min(100, freedomPct)}%` }}
                role="progressbar"
                aria-valuenow={freedomPct}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            </div>
          </div>
        </div>
      </div>
      {freedomPct >= 100 && (
        <div className="mt-3 flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-2">
          <Icon name="TrophyIcon" size={18} variant="solid" className="text-success" />
          <p className="text-sm font-semibold text-emerald-700">
            ¡Fuera de la Carrera de la Rata! Tu flujo pasivo supera tus gastos mensuales.
          </p>
        </div>
      )}
    </div>
  );
}
