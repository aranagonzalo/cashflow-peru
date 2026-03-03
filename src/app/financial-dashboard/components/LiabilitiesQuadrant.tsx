'use client';

import Link from 'next/link';

import Icon from '@/components/ui/AppIcon';

interface LiabilityItem {
  id: number;
  label: string;
  totalBalance: number;
  tea: number;
  monthlyPayment: number;
  type: 'mortgage' | 'personal_loan' | 'credit_card';
}

interface LiabilitiesQuadrantProps {
  items: LiabilityItem[];
  totalBalance: number;
  totalMonthlyPayment: number;
  readOnly: boolean;
}

const formatPEN = (value: number) =>
  new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'PEN',
    minimumFractionDigits: 2,
  }).format(value);

const typeLabels: Record<string, string> = {
  mortgage: 'Hipoteca',
  personal_loan: 'Préstamo',
  credit_card: 'Tarjeta',
};

const typeBadgeColors: Record<string, string> = {
  mortgage: 'bg-red-100 text-red-700',
  personal_loan: 'bg-orange-100 text-orange-700',
  credit_card: 'bg-rose-100 text-rose-700',
};

export default function LiabilitiesQuadrant({
  items,
  totalBalance,
  totalMonthlyPayment,
  readOnly,
}: LiabilitiesQuadrantProps) {
  const calcMonthlyInterestRate = (tea: number) => {
    return ((Math.pow(1 + tea / 100, 1 / 12) - 1) * 100).toFixed(2);
  };

  return (
    <div className="bg-card border border-border rounded-xl shadow-elevation-1 flex flex-col h-full">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-red-100 flex items-center justify-center">
            <Icon name="CreditCardIcon" size={16} variant="solid" className="text-red-600" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-text-primary text-base">Pasivos</h3>
            <p className="font-caption text-xs text-text-secondary">Deudas y obligaciones</p>
          </div>
        </div>
        <div className="text-right">
          <p className="font-data font-bold text-red-600 text-lg">{formatPEN(totalBalance)}</p>
          <p className="font-caption text-xs text-text-secondary">Saldo total</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-3 space-y-2 max-h-52">
        {items.map((item) => (
          <div key={item.id} className="py-2 border-b border-border last:border-0">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-caption font-medium flex-shrink-0 ${typeBadgeColors[item.type]}`}
                >
                  {typeLabels[item.type]}
                </span>
                <span className="font-body text-sm text-text-primary truncate">{item.label}</span>
              </div>
              <span className="font-data text-sm font-medium text-red-600 flex-shrink-0 ml-2">
                {formatPEN(item.totalBalance)}
              </span>
            </div>
            <div className="flex items-center gap-3 pl-1">
              <span className="font-caption text-xs text-text-secondary">
                TEA: <span className="font-data text-red-500">{item.tea}%</span>
              </span>
              <span className="font-caption text-xs text-text-secondary">
                im:{' '}
                <span className="font-data text-red-500">{calcMonthlyInterestRate(item.tea)}%</span>
              </span>
              <span className="font-caption text-xs text-text-secondary ml-auto">
                Cuota:{' '}
                <span className="font-data text-red-500">{formatPEN(item.monthlyPayment)}</span>
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="px-5 py-3 border-t border-border bg-red-50 rounded-b-xl">
        <div className="flex items-center justify-between mb-3">
          <span className="font-caption text-xs text-red-700 font-medium">Cuota Mensual Total</span>
          <span className="font-data text-sm font-bold text-red-700">
            {formatPEN(totalMonthlyPayment)}
          </span>
        </div>
        {!readOnly && (
          <Link
            href="/asset-liability-manager"
            className="flex items-center justify-center gap-2 w-full h-9 rounded-md bg-red-600 text-white font-caption font-medium text-sm hover:bg-red-700 transition-colors"
          >
            <Icon name="PlusIcon" size={14} variant="outline" />
            Gestionar Pasivos
          </Link>
        )}
      </div>
    </div>
  );
}
