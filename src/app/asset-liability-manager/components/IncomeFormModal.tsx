'use client';

import { useEffect, useState } from 'react';

import Icon from '@/components/ui/AppIcon';

export interface IncomeEntry {
  id: string;
  type: 'fijo' | 'variable';
  label: string;
  grossAmount?: number;
  netAmount: number;
  description?: string;
}

interface IncomeFormModalProps {
  isOpen: boolean;
  income: IncomeEntry | null;
  onClose: () => void;
  onSave: (income: Omit<IncomeEntry, 'id'> & { id?: string }) => void;
}

const formatPEN = (value: string) => value.replace(/[^0-9.]/g, '');

export default function IncomeFormModal({ isOpen, income, onClose, onSave }: IncomeFormModalProps) {
  const [form, setForm] = useState({
    type: 'fijo' as IncomeEntry['type'],
    label: '',
    grossAmount: '',
    netAmount: '',
    description: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (income) {
      setForm({
        type: income.type,
        label: income.label,
        grossAmount: income.grossAmount?.toString() ?? '',
        netAmount: income.netAmount.toString(),
        description: income.description ?? '',
      });
    } else {
      setForm({ type: 'fijo', label: '', grossAmount: '', netAmount: '', description: '' });
    }
    setErrors({});
  }, [income, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.label.trim()) e.label = 'El nombre es requerido';
    if (form.type === 'fijo' && (!form.grossAmount || isNaN(Number(form.grossAmount))))
      e.grossAmount = 'Ingrese el sueldo bruto';
    if (!form.netAmount || isNaN(Number(form.netAmount)) || Number(form.netAmount) < 0)
      e.netAmount = 'Ingrese un monto neto válido';
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onSave({
      id: income?.id,
      type: form.type,
      label: form.label.trim(),
      grossAmount: form.grossAmount ? Number(form.grossAmount) : undefined,
      netAmount: Number(form.netAmount),
      description: form.description.trim() || undefined,
    });
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="income-modal-title"
    >
      <div className="absolute inset-0 bg-black opacity-50" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-md bg-card border border-border rounded-xl shadow-elevation-5 p-6">
        <div className="flex items-center justify-between mb-5">
          <h2
            id="income-modal-title"
            className="font-heading font-semibold text-lg text-text-primary"
          >
            {income ? 'Editar Ingreso' : 'Nuevo Ingreso'}
          </h2>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-md hover:bg-muted transition-standard"
            aria-label="Cerrar"
          >
            <Icon name="XMarkIcon" size={18} variant="outline" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Tipo de Ingreso
            </label>
            <div className="flex gap-2">
              {(['fijo', 'variable'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, type: t }))}
                  className={`flex-1 h-10 rounded-md text-sm font-medium border transition-standard ${form.type === t ? 'bg-primary text-primary-foreground border-primary' : 'bg-card text-text-secondary border-border hover:bg-muted'}`}
                >
                  {t === 'fijo' ? 'Fijo (Sueldo)' : 'Variable'}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              {form.type === 'fijo' ? 'Nombre / Empresa' : 'Descripción del Ingreso'}
            </label>
            <input
              type="text"
              value={form.label}
              onChange={(e) => setForm((p) => ({ ...p, label: e.target.value }))}
              placeholder={
                form.type === 'fijo' ? 'Ej: Empresa ABC S.A.C.' : 'Ej: Bono de desempeño'
              }
              className="w-full h-11 px-3 rounded-md border border-border bg-background text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            {errors.label && <p className="text-xs text-error mt-1">{errors.label}</p>}
          </div>
          {form.type === 'fijo' && (
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">
                Sueldo Bruto (S/)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary text-sm font-medium">
                  S/
                </span>
                <input
                  type="text"
                  value={form.grossAmount}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, grossAmount: formatPEN(e.target.value) }))
                  }
                  placeholder="0.00"
                  className="w-full h-11 pl-9 pr-3 rounded-md border border-border bg-background text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              {errors.grossAmount && (
                <p className="text-xs text-error mt-1">{errors.grossAmount}</p>
              )}
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              {form.type === 'fijo' ? 'Sueldo Neto (S/)' : 'Monto (S/)'}
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary text-sm font-medium">
                S/
              </span>
              <input
                type="text"
                value={form.netAmount}
                onChange={(e) => setForm((p) => ({ ...p, netAmount: formatPEN(e.target.value) }))}
                placeholder="0.00"
                className="w-full h-11 pl-9 pr-3 rounded-md border border-border bg-background text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            {errors.netAmount && <p className="text-xs text-error mt-1">{errors.netAmount}</p>}
          </div>
          {form.type === 'variable' && (
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">
                Notas (opcional)
              </label>
              <input
                type="text"
                value={form.description}
                onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                placeholder="Ej: Trabajo extra - Proyecto X"
                className="w-full h-11 px-3 rounded-md border border-border bg-background text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          )}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-11 rounded-md border border-border bg-card text-text-primary text-sm font-medium hover:bg-muted transition-standard"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 h-11 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-standard"
            >
              {income ? 'Guardar Cambios' : 'Agregar Ingreso'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
