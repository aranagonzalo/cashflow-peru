'use client';

import Icon from '@/components/ui/AppIcon';

interface DeleteConfirmDialogProps {
  isOpen: boolean;
  itemName: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function DeleteConfirmDialog({
  isOpen,
  itemName,
  onConfirm,
  onCancel,
}: DeleteConfirmDialogProps) {
  if (!isOpen) return null;
  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-dialog-title"
    >
      <div className="absolute inset-0 bg-black opacity-50" onClick={onCancel} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-sm bg-card border border-border rounded-xl shadow-elevation-5 p-6">
        <div className="flex items-start gap-4 mb-5">
          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
            <Icon name="TrashIcon" size={18} variant="solid" className="text-destructive" />
          </div>
          <div>
            <h2
              id="delete-dialog-title"
              className="font-heading font-semibold text-base text-text-primary mb-1"
            >
              Eliminar Registro
            </h2>
            <p className="text-sm text-text-secondary">
              ¿Estás seguro de eliminar{' '}
              <span className="font-medium text-text-primary">&quot;{itemName}&quot;</span>? Esta
              acción no se puede deshacer.
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 h-10 rounded-md border border-border bg-card text-text-primary text-sm font-medium hover:bg-muted transition-standard"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 h-10 rounded-md bg-destructive text-destructive-foreground text-sm font-medium hover:opacity-90 transition-standard"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}
