'use client';

import Icon from '@/components/ui/AppIcon';

interface BulkActionToolbarProps {
  selectedCount: number;
  totalCount: number;
  onSelectAll: () => void;
  onDeselectAll: () => void;
  onBulkApprove: () => void;
  onBulkReject: () => void;
  isAllSelected: boolean;
}

export default function BulkActionToolbar({
  selectedCount,
  totalCount,
  onSelectAll,
  onDeselectAll,
  onBulkApprove,
  onBulkReject,
  isAllSelected,
}: BulkActionToolbarProps) {
  if (totalCount === 0) return null;

  return (
    <div className="flex items-center gap-3 p-3 bg-[var(--color-muted)] rounded-lg border border-[var(--color-border)]">
      <label className="flex items-center gap-2 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={isAllSelected}
          onChange={isAllSelected ? onDeselectAll : onSelectAll}
          className="w-4 h-4 rounded border-[var(--color-border)] text-primary focus:ring-[var(--color-ring)] cursor-pointer"
        />
        <span className="font-caption text-sm text-[var(--color-text-secondary)]">
          {selectedCount > 0 ? (
            <span className="text-[var(--color-text-primary)] font-medium">
              {selectedCount} seleccionados
            </span>
          ) : (
            `Seleccionar todos (${totalCount})`
          )}
        </span>
      </label>

      {selectedCount > 0 && (
        <div className="flex items-center gap-2 ml-auto">
          <button
            onClick={onBulkApprove}
            className="flex items-center gap-1.5 h-8 px-3 rounded-lg bg-emerald-600 text-white font-caption text-xs font-medium hover:bg-emerald-700 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)]"
          >
            <Icon name="CheckIcon" size={14} variant="outline" />
            Aprobar ({selectedCount})
          </button>
          <button
            onClick={onBulkReject}
            className="flex items-center gap-1.5 h-8 px-3 rounded-lg bg-red-600 text-white font-caption text-xs font-medium hover:bg-red-700 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)]"
          >
            <Icon name="XMarkIcon" size={14} variant="outline" />
            Rechazar ({selectedCount})
          </button>
        </div>
      )}
    </div>
  );
}
