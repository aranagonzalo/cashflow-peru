'use client';

import Icon from '@/components/ui/AppIcon';

interface ConfirmBulkDialogProps {
  isOpen: boolean;
  action: 'aprobar' | 'rechazar';
  count: number;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmBulkDialog({
  isOpen,
  action,
  count,
  onConfirm,
  onCancel,
}: ConfirmBulkDialogProps) {
  if (!isOpen) return null;

  const isApprove = action === 'aprobar';

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="absolute inset-0 bg-black/40" onClick={onCancel} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-sm bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl shadow-elevation-5 p-6">
        <div className="flex items-start gap-4 mb-5">
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${isApprove ? 'bg-emerald-100' : 'bg-red-100'}`}
          >
            <Icon
              name={isApprove ? 'CheckCircleIcon' : 'XCircleIcon'}
              size={20}
              variant="solid"
              className={isApprove ? 'text-emerald-600' : 'text-red-600'}
            />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-base text-[var(--color-text-primary)] mb-1">
              {isApprove ? 'Aprobar' : 'Rechazar'} {count} transacciones
            </h3>
            <p className="font-caption text-sm text-[var(--color-text-secondary)]">
              ¿Estás seguro de que deseas {action} las {count} transacciones seleccionadas? Esta
              acción puede revertirse individualmente.
            </p>
          </div>
        </div>
        <div className="flex gap-3 justify-end">
          <button
            onClick={onCancel}
            className="h-9 px-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-text-primary)] font-caption text-sm hover:bg-[var(--color-muted)] transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)]"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            className={[
              'h-9 px-4 rounded-lg text-white font-caption text-sm font-medium transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)]',
              isApprove ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-red-600 hover:bg-red-700',
            ].join(' ')}
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
}
