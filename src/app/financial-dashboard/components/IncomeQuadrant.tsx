'use client';

import Link from 'next/link';

import Icon from '@/components/ui/AppIcon';

interface IncomeItem {
  id: number;
  label: string;
  amount: number;
  type: 'recurring' | 'variable' | 'passive';
  category: string;
}

interface IncomeQuadrantProps {
  items: IncomeItem[];
  totalIncome: number;
  totalPassive: number;
  readOnly: boolean;
}

const formatPEN = (value: number) =>
  new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'PEN',
    minimumFractionDigits: 2,
  }).format(value);

const typeLabels: Record<string, string> = {
  recurring: 'Recurrente',
  variable: 'Variable',
  passive: 'Pasivo',
};

const typeBadgeColors: Record<string, string> = {
  recurring: 'bg-emerald-100 text-emerald-700',
  variable: 'bg-blue-100 text-blue-700',
  passive: 'bg-teal-100 text-teal-700',
};

export default function IncomeQuadrant({
  items,
  totalIncome,
  totalPassive,
  readOnly,
}: IncomeQuadrantProps) {
  return (
    <div className="bg-card border border-border rounded-xl shadow-elevation-1 flex flex-col h-full">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-emerald-100 flex items-center justify-center">
            <Icon name="BanknotesIcon" size={16} variant="solid" className="text-emerald-600" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-text-primary text-base">Ingresos</h3>
            <p className="font-caption text-xs text-text-secondary">Sueldo, bonos y pasivos</p>
          </div>
        </div>
        <div className="text-right">
          <p className="font-data font-bold text-emerald-600 text-lg">{formatPEN(totalIncome)}</p>
          <p className="font-caption text-xs text-text-secondary">Total mensual</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-3 space-y-2 max-h-52">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between py-2 border-b border-border last:border-0"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-caption font-medium flex-shrink-0 ${typeBadgeColors[item.type]}`}
              >
                {typeLabels[item.type]}
              </span>
              <span className="font-body text-sm text-text-primary truncate">{item.label}</span>
            </div>
            <span className="font-data text-sm font-medium text-emerald-600 flex-shrink-0 ml-2">
              {formatPEN(item.amount)}
            </span>
          </div>
        ))}
      </div>

      <div className="px-5 py-3 border-t border-border bg-emerald-50 rounded-b-xl">
        <div className="flex items-center justify-between mb-3">
          <span className="font-caption text-xs text-emerald-700 font-medium">
            Ingreso Pasivo Total
          </span>
          <span className="font-data text-sm font-bold text-emerald-700">
            {formatPEN(totalPassive)}
          </span>
        </div>
        {!readOnly && (
          <Link
            href="/transaction-management"
            className="flex items-center justify-center gap-2 w-full h-9 rounded-md bg-emerald-600 text-white font-caption font-medium text-sm hover:bg-emerald-700 transition-colors"
          >
            <Icon name="PlusIcon" size={14} variant="outline" />
            Gestionar Ingresos
          </Link>
        )}
      </div>
    </div>
  );
}
