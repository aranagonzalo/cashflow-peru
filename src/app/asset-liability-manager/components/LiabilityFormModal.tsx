'use client';

import { useEffect, useState } from 'react';

import Icon from '@/components/ui/AppIcon';

export interface Liability {
  id: string;
  name: string;
  type: 'hipoteca' | 'prestamo_personal' | 'tarjeta_credito';
  totalBalance: number;
  teaPercentage: number;
  monthlyPayment: number;
}

interface LiabilityFormModalProps {
  isOpen: boolean;
  liability: Liability | null;
  onClose: () => void;
  onSave: (liability: Omit<Liability, 'id'> & { id?: string }) => void;
}

const LIABILITY_TYPES = [
  { value: 'hipoteca', label: 'Hipoteca' },
  { value: 'prestamo_personal', label: 'Préstamo Personal' },
  { value: 'tarjeta_credito', label: 'Tarjeta de Crédito' },
];

const calcMonthlyPayment = (balance: number, tea: number): number => {
  if (!balance || !tea) return 0;
  const im = Math.pow(1 + tea / 100, 1 / 12) - 1;
  return balance * im;
};

const formatPEN = (value: string) => value.replace(/[^0-9.]/g, '');

export default function LiabilityFormModal({
  isOpen,
  liability,
  onClose,
  onSave,
}: LiabilityFormModalProps) {
  const [form, setForm] = useState({
    name: '',
    type: 'hipoteca' as Liability['type'],
    totalBalance: '',
    teaPercentage: '',
    monthlyPayment: '',
  });
  const [autoCalc, setAutoCalc] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (liability) {
      setForm({
        name: liability.name,
        type: liability.type,
        totalBalance: liability.totalBalance.toString(),
        teaPercentage: liability.teaPercentage.toString(),
        monthlyPayment: liability.monthlyPayment.toString(),
      });
    } else {
      setForm({
        name: '',
        type: 'hipoteca',
        totalBalance: '',
        teaPercentage: '',
        monthlyPayment: '',
      });
    }
    setErrors({});
    setAutoCalc(true);
  }, [liability, isOpen]);

  useEffect(() => {
    if (autoCalc && form.totalBalance && form.teaPercentage) {
      const calc = calcMonthlyPayment(Number(form.totalBalance), Number(form.teaPercentage));
      setForm((p) => ({ ...p, monthlyPayment: calc.toFixed(2) }));
    }
  }, [form.totalBalance, form.teaPercentage, autoCalc]);

  if (!isOpen) return null;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'El nombre es requerido';
    if (!form.totalBalance || isNaN(Number(form.totalBalance)) || Number(form.totalBalance) < 0)
      e.totalBalance = 'Ingrese un saldo válido';
    if (!form.teaPercentage || isNaN(Number(form.teaPercentage)) || Number(form.teaPercentage) < 0)
      e.teaPercentage = 'Ingrese una TEA válida';
    if (
      !form.monthlyPayment ||
      isNaN(Number(form.monthlyPayment)) ||
      Number(form.monthlyPayment) < 0
    )
      e.monthlyPayment = 'Ingrese un pago mensual válido';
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
      id: liability?.id,
      name: form.name.trim(),
      type: form.type,
      totalBalance: Number(form.totalBalance),
      teaPercentage: Number(form.teaPercentage),
      monthlyPayment: Number(form.monthlyPayment),
    });
  };

  const im =
    form.totalBalance && form.teaPercentage
      ? (Math.pow(1 + Number(form.teaPercentage) / 100, 1 / 12) - 1) * 100
      : null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="liability-modal-title"
    >
      <div className="absolute inset-0 bg-black opacity-50" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-md bg-card border border-border rounded-xl shadow-elevation-5 p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h2
            id="liability-modal-title"
            className="font-heading font-semibold text-lg text-text-primary"
          >
            {liability ? 'Editar Pasivo' : 'Nuevo Pasivo'}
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
              Nombre del Pasivo
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="Ej: Hipoteca BCP"
              className="w-full h-11 px-3 rounded-md border border-border bg-background text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            {errors.name && <p className="text-xs text-error mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Tipo de Pasivo
            </label>
            <select
              value={form.type}
              onChange={(e) =>
                setForm((p) => ({ ...p, type: e.target.value as Liability['type'] }))
              }
              className="w-full h-11 px-3 rounded-md border border-border bg-background text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {LIABILITY_TYPES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Saldo Total (S/)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary text-sm font-medium">
                S/
              </span>
              <input
                type="text"
                value={form.totalBalance}
                onChange={(e) =>
                  setForm((p) => ({ ...p, totalBalance: formatPEN(e.target.value) }))
                }
                placeholder="0.00"
                className="w-full h-11 pl-9 pr-3 rounded-md border border-border bg-background text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            {errors.totalBalance && (
              <p className="text-xs text-error mt-1">{errors.totalBalance}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">TEA (%)</label>
            <div className="relative">
              <input
                type="text"
                value={form.teaPercentage}
                onChange={(e) =>
                  setForm((p) => ({ ...p, teaPercentage: formatPEN(e.target.value) }))
                }
                placeholder="Ej: 12.5"
                className="w-full h-11 px-3 pr-8 rounded-md border border-border bg-background text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary text-sm">
                %
              </span>
            </div>
            {im !== null && (
              <p className="text-xs text-text-secondary mt-1">
                Tasa mensual (im): <span className="font-data text-primary">{im.toFixed(4)}%</span>
              </p>
            )}
            {errors.teaPercentage && (
              <p className="text-xs text-error mt-1">{errors.teaPercentage}</p>
            )}
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-sm font-medium text-text-secondary">
                Pago Mensual (S/)
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoCalc}
                  onChange={(e) => setAutoCalc(e.target.checked)}
                  className="w-3.5 h-3.5 accent-primary"
                />
                <span className="text-xs text-text-secondary">Auto-calcular</span>
              </label>
            </div>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary text-sm font-medium">
                S/
              </span>
              <input
                type="text"
                value={form.monthlyPayment}
                onChange={(e) => {
                  setAutoCalc(false);
                  setForm((p) => ({ ...p, monthlyPayment: formatPEN(e.target.value) }));
                }}
                placeholder="0.00"
                className={`w-full h-11 pl-9 pr-3 rounded-md border border-border text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-ring ${autoCalc ? 'bg-muted' : 'bg-background'}`}
                readOnly={autoCalc}
              />
            </div>
            {errors.monthlyPayment && (
              <p className="text-xs text-error mt-1">{errors.monthlyPayment}</p>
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
              className="flex-1 h-11 rounded-md bg-destructive text-destructive-foreground text-sm font-medium hover:opacity-90 transition-standard"
            >
              {liability ? 'Guardar Cambios' : 'Agregar Pasivo'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
