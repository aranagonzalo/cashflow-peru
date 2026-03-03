'use client';

import { useEffect, useState } from 'react';

import Icon from '@/components/ui/AppIcon';

export interface Asset {
  id: string;
  name: string;
  type: 'negocio' | 'inmueble' | 'acciones';
  currentValue: number;
  monthlyCashflow: number;
}

interface AssetFormModalProps {
  isOpen: boolean;
  asset: Asset | null;
  onClose: () => void;
  onSave: (asset: Omit<Asset, 'id'> & { id?: string }) => void;
}

const ASSET_TYPES = [
  { value: 'negocio', label: 'Negocio' },
  { value: 'inmueble', label: 'Inmueble' },
  { value: 'acciones', label: 'Acciones' },
];

const formatPEN = (value: string) => {
  const num = value.replace(/[^0-9.]/g, '');
  return num;
};

export default function AssetFormModal({ isOpen, asset, onClose, onSave }: AssetFormModalProps) {
  const [form, setForm] = useState({
    name: '',
    type: 'negocio' as Asset['type'],
    currentValue: '',
    monthlyCashflow: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (asset) {
      setForm({
        name: asset.name,
        type: asset.type,
        currentValue: asset.currentValue.toString(),
        monthlyCashflow: asset.monthlyCashflow.toString(),
      });
    } else {
      setForm({ name: '', type: 'negocio', currentValue: '', monthlyCashflow: '' });
    }
    setErrors({});
  }, [asset, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'El nombre es requerido';
    if (!form.currentValue || isNaN(Number(form.currentValue)) || Number(form.currentValue) < 0)
      e.currentValue = 'Ingrese un valor válido';
    if (!form.monthlyCashflow || isNaN(Number(form.monthlyCashflow)))
      e.monthlyCashflow = 'Ingrese un flujo mensual válido';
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
      id: asset?.id,
      name: form.name.trim(),
      type: form.type,
      currentValue: Number(form.currentValue),
      monthlyCashflow: Number(form.monthlyCashflow),
    });
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="asset-modal-title"
    >
      <div className="absolute inset-0 bg-black opacity-50" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-md bg-card border border-border rounded-xl shadow-elevation-5 p-6">
        <div className="flex items-center justify-between mb-5">
          <h2
            id="asset-modal-title"
            className="font-heading font-semibold text-lg text-text-primary"
          >
            {asset ? 'Editar Activo' : 'Nuevo Activo'}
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
              Nombre del Activo
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="Ej: Departamento Miraflores"
              className="w-full h-11 px-3 rounded-md border border-border bg-background text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            {errors.name && <p className="text-xs text-error mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Tipo de Activo
            </label>
            <select
              value={form.type}
              onChange={(e) => setForm((p) => ({ ...p, type: e.target.value as Asset['type'] }))}
              className="w-full h-11 px-3 rounded-md border border-border bg-background text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {ASSET_TYPES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Valor Actual (S/)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary text-sm font-medium">
                S/
              </span>
              <input
                type="text"
                value={form.currentValue}
                onChange={(e) =>
                  setForm((p) => ({ ...p, currentValue: formatPEN(e.target.value) }))
                }
                placeholder="0.00"
                className="w-full h-11 pl-9 pr-3 rounded-md border border-border bg-background text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            {errors.currentValue && (
              <p className="text-xs text-error mt-1">{errors.currentValue}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Flujo Mensual (S/)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary text-sm font-medium">
                S/
              </span>
              <input
                type="text"
                value={form.monthlyCashflow}
                onChange={(e) =>
                  setForm((p) => ({ ...p, monthlyCashflow: formatPEN(e.target.value) }))
                }
                placeholder="0.00"
                className="w-full h-11 pl-9 pr-3 rounded-md border border-border bg-background text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            {errors.monthlyCashflow && (
              <p className="text-xs text-error mt-1">{errors.monthlyCashflow}</p>
            )}
          </div>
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
              {asset ? 'Guardar Cambios' : 'Agregar Activo'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
