'use client';

import Icon from '@/components/ui/AppIcon';

import type { IncomeEntry } from './IncomeFormModal';

interface IncomePanelProps {
  incomes: IncomeEntry[];
  onAdd: () => void;
  onEdit: (income: IncomeEntry) => void;
  onDelete: (income: IncomeEntry) => void;
}

const formatCurrency = (n: number) =>
  `S/ ${n.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function IncomePanel({ incomes, onAdd, onEdit, onDelete }: IncomePanelProps) {
  const fixedIncomes = incomes.filter((i) => i.type === 'fijo');
  const variableIncomes = incomes.filter((i) => i.type === 'variable');
  const totalNet = incomes.reduce((s, i) => s + i.netAmount, 0);

  return (
    <div className="bg-card border border-border rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-heading font-semibold text-base text-text-primary flex items-center gap-2">
            <Icon name="BanknotesIcon" size={18} variant="outline" className="text-primary" />
            Ingresos Recurrentes
          </h2>
          <p className="text-xs text-text-secondary mt-0.5">Sueldo fijo e ingresos variables</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-xs text-text-secondary">Total Neto/Mes</p>
            <p className="font-data font-semibold text-primary text-sm">
              {formatCurrency(totalNet)}
            </p>
          </div>
          <button
            onClick={onAdd}
            className="flex items-center gap-2 h-9 px-4 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-standard btn-press"
          >
            <Icon name="PlusIcon" size={16} variant="outline" />
            <span className="hidden sm:inline">Agregar</span>
          </button>
        </div>
      </div>

      {incomes.length === 0 ? (
        <div className="flex items-center gap-3 py-4 text-center justify-center">
          <Icon name="InboxIcon" size={20} variant="outline" className="text-text-secondary" />
          <p className="text-sm text-text-secondary">Sin ingresos registrados</p>
        </div>
      ) : (
        <div className="space-y-4">
          {fixedIncomes.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-text-secondary uppercase tracking-wide mb-2">
                Sueldo Fijo
              </p>
              <div className="space-y-2">
                {fixedIncomes.map((income) => (
                  <div
                    key={income.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted border border-border"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-text-primary truncate">
                        {income.label}
                      </p>
                      {income.grossAmount && (
                        <p className="text-xs text-text-secondary">
                          Bruto:{' '}
                          <span className="font-data">{formatCurrency(income.grossAmount)}</span>
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-3 ml-3">
                      <div className="text-right">
                        <p className="text-xs text-text-secondary">Neto</p>
                        <p className="font-data font-semibold text-success text-sm">
                          {formatCurrency(income.netAmount)}
                        </p>
                      </div>
                      <div className="flex gap-1">
                        <button
                          onClick={() => onEdit(income)}
                          className="w-7 h-7 flex items-center justify-center rounded hover:bg-blue-100 text-text-secondary hover:text-blue-600 transition-standard"
                          aria-label={`Editar ${income.label}`}
                        >
                          <Icon name="PencilSquareIcon" size={14} variant="outline" />
                        </button>
                        <button
                          onClick={() => onDelete(income)}
                          className="w-7 h-7 flex items-center justify-center rounded hover:bg-red-100 text-text-secondary hover:text-destructive transition-standard"
                          aria-label={`Eliminar ${income.label}`}
                        >
                          <Icon name="TrashIcon" size={14} variant="outline" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {variableIncomes.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-text-secondary uppercase tracking-wide mb-2">
                Ingresos Variables
              </p>
              <div className="space-y-2">
                {variableIncomes.map((income) => (
                  <div
                    key={income.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted border border-border"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-text-primary truncate">
                        {income.label}
                      </p>
                      {income.description && (
                        <p className="text-xs text-text-secondary truncate">{income.description}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-3 ml-3">
                      <p className="font-data font-semibold text-success text-sm">
                        {formatCurrency(income.netAmount)}
                      </p>
                      <div className="flex gap-1">
                        <button
                          onClick={() => onEdit(income)}
                          className="w-7 h-7 flex items-center justify-center rounded hover:bg-blue-100 text-text-secondary hover:text-blue-600 transition-standard"
                          aria-label={`Editar ${income.label}`}
                        >
                          <Icon name="PencilSquareIcon" size={14} variant="outline" />
                        </button>
                        <button
                          onClick={() => onDelete(income)}
                          className="w-7 h-7 flex items-center justify-center rounded hover:bg-red-100 text-text-secondary hover:text-destructive transition-standard"
                          aria-label={`Eliminar ${income.label}`}
                        >
                          <Icon name="TrashIcon" size={14} variant="outline" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
