'use client';

import Icon from '@/components/ui/AppIcon';

interface SummaryMetricsProps {
  totalIncome: number;
  totalExpenses: number;
  totalPassiveIncome: number;
  totalAssetValue: number;
  totalLiabilityBalance: number;
  netCashflow: number;
}

const formatPEN = (value: number) =>
  new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'PEN',
    minimumFractionDigits: 2,
  }).format(value);

interface MetricCardProps {
  label: string;
  value: number;
  icon: string;
  colorClass: string;
  bgClass: string;
  prefix?: string;
}

function MetricCard({ label, value, icon, colorClass, bgClass, prefix }: MetricCardProps) {
  return (
    <div className={`rounded-xl border border-border p-4 flex items-center gap-3 ${bgClass}`}>
      <div
        className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${colorClass} bg-opacity-20`}
      >
        <Icon name={icon as any} size={18} variant="solid" className={colorClass} />
      </div>
      <div className="min-w-0">
        <p className="font-caption text-xs text-text-secondary font-medium truncate">{label}</p>
        <p className={`font-data font-bold text-base ${colorClass}`}>
          {prefix}
          {formatPEN(value)}
        </p>
      </div>
    </div>
  );
}

export default function SummaryMetrics({
  totalIncome,
  totalExpenses,
  totalPassiveIncome,
  totalAssetValue,
  totalLiabilityBalance,
  netCashflow,
}: SummaryMetricsProps) {
  const isPositiveCashflow = netCashflow >= 0;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      <MetricCard
        label="Ingresos Totales"
        value={totalIncome}
        icon="BanknotesIcon"
        colorClass="text-emerald-600"
        bgClass="bg-card"
      />
      <MetricCard
        label="Gastos Totales"
        value={totalExpenses}
        icon="ShoppingCartIcon"
        colorClass="text-red-500"
        bgClass="bg-card"
      />
      <MetricCard
        label="Ingreso Pasivo"
        value={totalPassiveIncome}
        icon="ArrowTrendingUpIcon"
        colorClass="text-teal-600"
        bgClass="bg-card"
      />
      <MetricCard
        label="Valor Activos"
        value={totalAssetValue}
        icon="BuildingLibraryIcon"
        colorClass="text-blue-600"
        bgClass="bg-card"
      />
      <MetricCard
        label="Saldo Pasivos"
        value={totalLiabilityBalance}
        icon="CreditCardIcon"
        colorClass="text-rose-600"
        bgClass="bg-card"
      />
      <div
        className={`rounded-xl border p-4 flex items-center gap-3 ${isPositiveCashflow ? 'border-emerald-200 bg-emerald-50' : 'border-red-200 bg-red-50'}`}
      >
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${isPositiveCashflow ? 'bg-emerald-100' : 'bg-red-100'}`}
        >
          <Icon
            name={isPositiveCashflow ? 'ArrowUpCircleIcon' : 'ArrowDownCircleIcon'}
            size={18}
            variant="solid"
            className={isPositiveCashflow ? 'text-emerald-600' : 'text-red-500'}
          />
        </div>
        <div className="min-w-0">
          <p className="font-caption text-xs text-text-secondary font-medium">Flujo Neto</p>
          <p
            className={`font-data font-bold text-base ${isPositiveCashflow ? 'text-emerald-600' : 'text-red-500'}`}
          >
            {isPositiveCashflow ? '+' : ''}
            {formatPEN(netCashflow)}
          </p>
        </div>
      </div>
    </div>
  );
}
