'use client';

import Icon from '@/components/ui/AppIcon';

import type { Liability } from './LiabilityFormModal';

interface LiabilitiesPanelProps {
  liabilities: Liability[];
  onAdd: () => void;
  onEdit: (liability: Liability) => void;
  onDelete: (liability: Liability) => void;
}

const LIABILITY_TYPE_LABELS: Record<Liability['type'], string> = {
  hipoteca: 'Hipoteca',
  prestamo_personal: 'Préstamo',
  tarjeta_credito: 'T. Crédito',
};

const LIABILITY_TYPE_COLORS: Record<Liability['type'], string> = {
  hipoteca: 'bg-orange-100 text-orange-700',
  prestamo_personal: 'bg-red-100 text-red-700',
  tarjeta_credito: 'bg-pink-100 text-pink-700',
};

const formatCurrency = (n: number) =>
  `S/ ${n.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function LiabilitiesPanel({
  liabilities,
  onAdd,
  onEdit,
  onDelete,
}: LiabilitiesPanelProps) {
  const totalBalance = liabilities.reduce((s, l) => s + l.totalBalance, 0);
  const totalMonthlyPayment = liabilities.reduce((s, l) => s + l.monthlyPayment, 0);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-heading font-semibold text-lg text-text-primary flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-destructive inline-block" />
            Pasivos
          </h2>
          <p className="text-xs text-text-secondary mt-0.5">Hipotecas, préstamos y tarjetas</p>
        </div>
        <button
          onClick={onAdd}
          className="flex items-center gap-2 h-9 px-4 rounded-md bg-destructive text-destructive-foreground text-sm font-medium hover:opacity-90 transition-standard btn-press"
        >
          <Icon name="PlusIcon" size={16} variant="outline" />
          <span className="hidden sm:inline">Agregar</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
          <p className="text-xs text-red-600 font-medium mb-1">Saldo Total</p>
          <p className="font-data font-semibold text-red-700 text-base">
            {formatCurrency(totalBalance)}
          </p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
          <p className="text-xs text-red-600 font-medium mb-1">Pago Mensual</p>
          <p className="font-data font-semibold text-red-700 text-base">
            {formatCurrency(totalMonthlyPayment)}
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto rounded-lg border border-border">
        {liabilities.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center px-4">
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-3">
              <Icon
                name="CreditCardIcon"
                size={24}
                variant="outline"
                className="text-text-secondary"
              />
            </div>
            <p className="text-sm font-medium text-text-primary mb-1">Sin pasivos registrados</p>
            <p className="text-xs text-text-secondary">
              Registra tus deudas para calcular el impacto en tu libertad financiera
            </p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-muted sticky top-0">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-text-secondary uppercase tracking-wide">
                  Nombre
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-text-secondary uppercase tracking-wide hidden md:table-cell">
                  Tipo
                </th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-text-secondary uppercase tracking-wide hidden lg:table-cell">
                  Saldo
                </th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-text-secondary uppercase tracking-wide hidden md:table-cell">
                  TEA
                </th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-text-secondary uppercase tracking-wide">
                  Pago/Mes
                </th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-text-secondary uppercase tracking-wide">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {liabilities.map((liability) => (
                <tr key={liability.id} className="hover:bg-muted/50 transition-standard">
                  <td className="px-4 py-3">
                    <span className="font-medium text-text-primary">{liability.name}</span>
                    <span
                      className={`ml-2 inline-block px-2 py-0.5 rounded-full text-xs font-medium md:hidden ${LIABILITY_TYPE_COLORS[liability.type]}`}
                    >
                      {LIABILITY_TYPE_LABELS[liability.type]}
                    </span>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${LIABILITY_TYPE_COLORS[liability.type]}`}
                    >
                      {LIABILITY_TYPE_LABELS[liability.type]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-data text-text-primary hidden lg:table-cell">
                    {formatCurrency(liability.totalBalance)}
                  </td>
                  <td className="px-4 py-3 text-right font-data text-text-secondary hidden md:table-cell">
                    {liability.teaPercentage.toFixed(2)}%
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="font-data font-medium text-destructive">
                      {formatCurrency(liability.monthlyPayment)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        onClick={() => onEdit(liability)}
                        className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-blue-100 text-text-secondary hover:text-blue-600 transition-standard"
                        aria-label={`Editar ${liability.name}`}
                      >
                        <Icon name="PencilSquareIcon" size={15} variant="outline" />
                      </button>
                      <button
                        onClick={() => onDelete(liability)}
                        className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-red-100 text-text-secondary hover:text-destructive transition-standard"
                        aria-label={`Eliminar ${liability.name}`}
                      >
                        <Icon name="TrashIcon" size={15} variant="outline" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
