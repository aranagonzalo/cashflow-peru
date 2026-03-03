'use client';

import Icon from '@/components/ui/AppIcon';

interface FreedomGaugeProps {
  passiveIncome: number;
  totalExpenses: number;
}

const formatPEN = (value: number) =>
  new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'PEN',
    minimumFractionDigits: 2,
  }).format(value);

export default function FreedomGauge({ passiveIncome, totalExpenses }: FreedomGaugeProps) {
  const percentage = totalExpenses > 0 ? Math.min((passiveIncome / totalExpenses) * 100, 100) : 0;
  const isFree = passiveIncome >= totalExpenses;

  const getBarColor = () => {
    if (percentage >= 100) return 'bg-emerald-500';
    if (percentage >= 75) return 'bg-primary';
    if (percentage >= 50) return 'bg-warning';
    return 'bg-red-400';
  };

  const getTextColor = () => {
    if (percentage >= 100) return 'text-emerald-500';
    if (percentage >= 75) return 'text-primary';
    if (percentage >= 50) return 'text-warning';
    return 'text-red-400';
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-elevation-2">
      {isFree && (
        <div className="flex items-center gap-3 mb-4 p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
          <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
            <Icon name="TrophyIcon" size={20} variant="solid" className="text-white" />
          </div>
          <div>
            <p className="font-heading font-bold text-emerald-700 text-base">
              ¡Fuera de la Carrera de la Rata!
            </p>
            <p className="font-body text-sm text-emerald-600">
              Tu ingreso pasivo supera tus gastos totales. ¡Libertad financiera alcanzada!
            </p>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="font-heading font-semibold text-text-primary text-lg">
            Indicador de Libertad Financiera
          </h2>
          <p className="font-body text-sm text-text-secondary">
            Ingreso Pasivo / Gastos Totales × 100
          </p>
        </div>
        <span className={`font-data font-bold text-3xl ${getTextColor()}`}>
          {percentage.toFixed(1)}%
        </span>
      </div>

      <div className="w-full h-5 bg-muted rounded-full overflow-hidden mb-4">
        <div
          className={`h-full rounded-full transition-all duration-700 ${getBarColor()}`}
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Libertad financiera: ${percentage.toFixed(1)}%`}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <Icon
              name="ArrowTrendingUpIcon"
              size={14}
              variant="outline"
              className="text-emerald-600"
            />
            <span className="font-caption text-xs text-emerald-600 font-medium uppercase tracking-wide">
              Ingreso Pasivo
            </span>
          </div>
          <p className="font-data font-bold text-emerald-700 text-lg">{formatPEN(passiveIncome)}</p>
        </div>
        <div className="bg-red-50 border border-red-100 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <Icon
              name="ArrowTrendingDownIcon"
              size={14}
              variant="outline"
              className="text-red-500"
            />
            <span className="font-caption text-xs text-red-500 font-medium uppercase tracking-wide">
              Gastos Totales
            </span>
          </div>
          <p className="font-data font-bold text-red-600 text-lg">{formatPEN(totalExpenses)}</p>
        </div>
      </div>
    </div>
  );
}
