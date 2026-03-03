'use client';

import Icon from '@/components/ui/AppIcon';

import CategorySelector, { MainCategory } from './CategorySelector';

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  mainCategory: MainCategory;
  subCategory: string;
  status: 'pendiente' | 'aprobado' | 'rechazado';
  source: 'pdf' | 'manual';
}

interface TransactionRowProps {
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

export default function TransactionRow({
  transaction,
  isSelected,
  onSelect,
  onApprove,
  onReject,
  onMainCategoryChange,
  onSubCategoryChange,
}: TransactionRowProps) {
  const status = STATUS_CONFIG[transaction.status];

  return (
    <tr
      className={[
        'border-b border-[var(--color-border)] transition-colors duration-150',
        isSelected ? 'bg-primary/5' : 'hover:bg-[var(--color-muted)]',
      ].join(' ')}
    >
      {/* Checkbox */}
      <td className="px-3 py-3 w-10">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onSelect(transaction.id)}
          className="w-4 h-4 rounded border-[var(--color-border)] text-primary focus:ring-[var(--color-ring)] cursor-pointer"
        />
      </td>

      {/* Date */}
      <td className="px-3 py-3 whitespace-nowrap">
        <span className="font-data text-xs text-[var(--color-text-secondary)]">
          {transaction.date}
        </span>
      </td>

      {/* Description */}
      <td className="px-3 py-3 max-w-[200px]">
        <div className="flex items-center gap-2">
          {transaction.source === 'pdf' && (
            <span className="flex-shrink-0 w-5 h-5 rounded bg-blue-100 flex items-center justify-center">
              <Icon name="DocumentTextIcon" size={11} variant="solid" className="text-blue-600" />
            </span>
          )}
          <span
            className="font-caption text-sm text-[var(--color-text-primary)] truncate"
            title={transaction.description}
          >
            {transaction.description}
          </span>
        </div>
      </td>

      {/* Amount */}
      <td className="px-3 py-3 whitespace-nowrap text-right">
        <span className="font-data text-sm font-medium text-red-600">
          S/{' '}
          {transaction.amount.toLocaleString('es-PE', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </span>
      </td>

      {/* Category */}
      <td className="px-3 py-3">
        <CategorySelector
          transactionId={transaction.id}
          mainCategory={transaction.mainCategory}
          subCategory={transaction.subCategory}
          onMainCategoryChange={onMainCategoryChange}
          onSubCategoryChange={onSubCategoryChange}
        />
      </td>

      {/* Status */}
      <td className="px-3 py-3 whitespace-nowrap">
        <span
          className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-caption font-medium ${status.bg}`}
        >
          <Icon name={status.icon as any} size={11} variant="solid" />
          {status.label}
        </span>
      </td>

      {/* Actions */}
      <td className="px-3 py-3 whitespace-nowrap">
        {transaction.status === 'pendiente' && (
          <div className="flex items-center gap-1">
            <button
              onClick={() => onApprove(transaction.id)}
              title="Aprobar transacción"
              className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 flex items-center justify-center transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)]"
            >
              <Icon name="CheckIcon" size={14} variant="outline" />
            </button>
            <button
              onClick={() => onReject(transaction.id)}
              title="Rechazar transacción"
              className="w-8 h-8 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 flex items-center justify-center transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)]"
            >
              <Icon name="XMarkIcon" size={14} variant="outline" />
            </button>
          </div>
        )}
        {transaction.status !== 'pendiente' && (
          <button
            onClick={() => onApprove(transaction.id)}
            title="Restablecer a pendiente"
            className="w-8 h-8 rounded-lg bg-[var(--color-muted)] text-[var(--color-text-secondary)] hover:bg-[var(--color-border)] flex items-center justify-center transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)]"
          >
            <Icon name="ArrowPathIcon" size={14} variant="outline" />
          </button>
        )}
      </td>
    </tr>
  );
}
