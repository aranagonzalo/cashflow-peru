'use client';

import Link from 'next/link';

import Icon from '@/components/ui/AppIcon';

interface ExpenseItem {
  id: number;
  label: string;
  amount: number;
  category: string;
}

interface ExpensesQuadrantProps {
  items: ExpenseItem[];
  totalExpenses: number;
  readOnly: boolean;
}

const formatPEN = (value: number) =>
  new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'PEN',
    minimumFractionDigits: 2,
  }).format(value);

const categoryColors: Record<string, string> = {
  Alimentación: 'bg-orange-100 text-orange-700',
  Transporte: 'bg-blue-100 text-blue-700',
  Servicios: 'bg-purple-100 text-purple-700',
  Entretenimiento: 'bg-pink-100 text-pink-700',
  Salud: 'bg-red-100 text-red-700',
  Educación: 'bg-indigo-100 text-indigo-700',
  Otros: 'bg-gray-100 text-gray-600',
};

export default function ExpensesQuadrant({
  items,
  totalExpenses,
  readOnly,
}: ExpensesQuadrantProps) {
  return (
    <div className="bg-card border border-border rounded-xl shadow-elevation-1 flex flex-col h-full">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-red-100 flex items-center justify-center">
            <Icon name="ShoppingCartIcon" size={16} variant="solid" className="text-red-500" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-text-primary text-base">Gastos</h3>
            <p className="font-caption text-xs text-text-secondary">Consumos y egresos</p>
          </div>
        </div>
        <div className="text-right">
          <p className="font-data font-bold text-red-500 text-lg">{formatPEN(totalExpenses)}</p>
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
                className={`px-2 py-0.5 rounded-full text-xs font-caption font-medium flex-shrink-0 ${categoryColors[item.category] ?? 'bg-gray-100 text-gray-600'}`}
              >
                {item.category}
              </span>
              <span className="font-body text-sm text-text-primary truncate">{item.label}</span>
            </div>
            <span className="font-data text-sm font-medium text-red-500 flex-shrink-0 ml-2">
              {formatPEN(item.amount)}
            </span>
          </div>
        ))}
      </div>

      <div className="px-5 py-3 border-t border-border bg-red-50 rounded-b-xl">
        <div className="flex items-center justify-between mb-3">
          <span className="font-caption text-xs text-red-600 font-medium">
            Promedio por categoría
          </span>
          <span className="font-data text-sm font-bold text-red-600">
            {items.length > 0 ? formatPEN(totalExpenses / items.length) : formatPEN(0)}
          </span>
        </div>
        {!readOnly && (
          <Link
            href="/transaction-management"
            className="flex items-center justify-center gap-2 w-full h-9 rounded-md bg-red-500 text-white font-caption font-medium text-sm hover:bg-red-600 transition-colors"
          >
            <Icon name="DocumentArrowUpIcon" size={14} variant="outline" />
            Cargar Estado BCP
          </Link>
        )}
      </div>
    </div>
  );
}
