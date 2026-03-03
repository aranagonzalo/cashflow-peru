'use client';

import Icon from '@/components/ui/AppIcon';

import CategorySelector, { MainCategory } from './CategorySelector';
import { Transaction } from './TransactionRow';

interface TransactionMobileCardProps {
  transaction: Transaction;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onMainCategoryChange: (id: string, cat: MainCategory) => void;
  onSubCategoryChange: (id: string, sub: string) => void;
}

const STATUS_CONFIG = {
  pendiente: { label: 'Pendiente', bg: 'bg-amber-100 text-amber-700', icon: 'ClockIcon' },
  aprobado: { label: 'Aprobado', bg: 'bg-emerald-100 text-emerald-700', icon: 'CheckCircleIcon' },
  rechazado: { label: 'Rechazado', bg: 'bg-red-100 text-red-700', icon: 'XCircleIcon' },
};

export default function TransactionMobileCard({
  transaction,
  isSelected,
  onSelect,
  onApprove,
  onReject,
  onMainCategoryChange,
  onSubCategoryChange,
}: TransactionMobileCardProps) {
  const status = STATUS_CONFIG[transaction.status];

  return (
    <div
      className={[
        'bg-[var(--color-card)] border rounded-xl p-4 transition-all duration-150',
        isSelected ? 'border-primary bg-primary/5' : 'border-[var(--color-border)]',
      ].join(' ')}
    >
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onSelect(transaction.id)}
          className="w-4 h-4 mt-0.5 rounded border-[var(--color-border)] text-primary focus:ring-[var(--color-ring)] cursor-pointer flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="min-w-0">
              <p className="font-caption text-sm font-medium text-[var(--color-text-primary)] truncate">
                {transaction.description}
              </p>
              <p className="font-data text-xs text-[var(--color-text-secondary)] mt-0.5">
                {transaction.date}
              </p>
            </div>
            <div className="flex-shrink-0 text-right">
              <p className="font-data text-sm font-semibold text-red-600">
                S/ {transaction.amount.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
              </p>
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-caption font-medium mt-1 ${status.bg}`}
              >
                <Icon name={status.icon as any} size={10} variant="solid" />
                {status.label}
              </span>
            </div>
          </div>

          <div className="mb-3">
            <CategorySelector
              transactionId={transaction.id}
              mainCategory={transaction.mainCategory}
              subCategory={transaction.subCategory}
              onMainCategoryChange={onMainCategoryChange}
              onSubCategoryChange={onSubCategoryChange}
              compact={true}
            />
          </div>

          {transaction.status === 'pendiente' && (
            <div className="flex gap-2">
              <button
                onClick={() => onApprove(transaction.id)}
                className="flex-1 flex items-center justify-center gap-1.5 h-8 rounded-lg bg-emerald-600 text-white font-caption text-xs font-medium hover:bg-emerald-700 transition-all active:scale-95"
              >
                <Icon name="CheckIcon" size={13} variant="outline" />
                Aprobar
              </button>
              <button
                onClick={() => onReject(transaction.id)}
                className="flex-1 flex items-center justify-center gap-1.5 h-8 rounded-lg bg-red-600 text-white font-caption text-xs font-medium hover:bg-red-700 transition-all active:scale-95"
              >
                <Icon name="XMarkIcon" size={13} variant="outline" />
                Rechazar
              </button>
            </div>
          )}
          {transaction.status !== 'pendiente' && (
            <button
              onClick={() => onApprove(transaction.id)}
              className="flex items-center justify-center gap-1.5 h-8 px-3 rounded-lg bg-[var(--color-muted)] text-[var(--color-text-secondary)] font-caption text-xs hover:bg-[var(--color-border)] transition-all active:scale-95"
            >
              <Icon name="ArrowPathIcon" size={13} variant="outline" />
              Restablecer
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
