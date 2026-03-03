'use client';

import Icon from '@/components/ui/AppIcon';

import type { Asset } from './AssetFormModal';

interface AssetsPanelProps {
  assets: Asset[];
  onAdd: () => void;
  onEdit: (asset: Asset) => void;
  onDelete: (asset: Asset) => void;
}

const ASSET_TYPE_LABELS: Record<Asset['type'], string> = {
  negocio: 'Negocio',
  inmueble: 'Inmueble',
  acciones: 'Acciones',
};

const ASSET_TYPE_COLORS: Record<Asset['type'], string> = {
  negocio: 'bg-blue-100 text-blue-700',
  inmueble: 'bg-emerald-100 text-emerald-700',
  acciones: 'bg-purple-100 text-purple-700',
};

const formatCurrency = (n: number) =>
  `S/ ${n.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function AssetsPanel({ assets, onAdd, onEdit, onDelete }: AssetsPanelProps) {
  const totalValue = assets.reduce((s, a) => s + a.currentValue, 0);
  const totalCashflow = assets.reduce((s, a) => s + a.monthlyCashflow, 0);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-heading font-semibold text-lg text-text-primary flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-primary inline-block" />
            Activos
          </h2>
          <p className="text-xs text-text-secondary mt-0.5">Negocios, inmuebles y acciones</p>
        </div>
        <button
          onClick={onAdd}
          className="flex items-center gap-2 h-9 px-4 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-standard btn-press"
        >
          <Icon name="PlusIcon" size={16} variant="outline" />
          <span className="hidden sm:inline">Agregar</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
          <p className="text-xs text-emerald-600 font-medium mb-1">Valor Total</p>
          <p className="font-data font-semibold text-emerald-700 text-base">
            {formatCurrency(totalValue)}
          </p>
        </div>
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
          <p className="text-xs text-emerald-600 font-medium mb-1">Flujo Mensual</p>
          <p className="font-data font-semibold text-emerald-700 text-base">
            {formatCurrency(totalCashflow)}
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto rounded-lg border border-border">
        {assets.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center px-4">
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-3">
              <Icon
                name="BuildingOfficeIcon"
                size={24}
                variant="outline"
                className="text-text-secondary"
              />
            </div>
            <p className="text-sm font-medium text-text-primary mb-1">Sin activos registrados</p>
            <p className="text-xs text-text-secondary">
              Agrega tu primer activo para comenzar a trackear tu flujo pasivo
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
                  Valor Actual
                </th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-text-secondary uppercase tracking-wide">
                  Flujo Mensual
                </th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-text-secondary uppercase tracking-wide">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {assets.map((asset) => (
                <tr key={asset.id} className="hover:bg-muted/50 transition-standard">
                  <td className="px-4 py-3">
                    <span className="font-medium text-text-primary">{asset.name}</span>
                    <span
                      className={`ml-2 inline-block px-2 py-0.5 rounded-full text-xs font-medium md:hidden ${ASSET_TYPE_COLORS[asset.type]}`}
                    >
                      {ASSET_TYPE_LABELS[asset.type]}
                    </span>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${ASSET_TYPE_COLORS[asset.type]}`}
                    >
                      {ASSET_TYPE_LABELS[asset.type]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-data text-text-primary hidden lg:table-cell">
                    {formatCurrency(asset.currentValue)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span
                      className={`font-data font-medium ${asset.monthlyCashflow >= 0 ? 'text-success' : 'text-destructive'}`}
                    >
                      {formatCurrency(asset.monthlyCashflow)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        onClick={() => onEdit(asset)}
                        className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-blue-100 text-text-secondary hover:text-blue-600 transition-standard"
                        aria-label={`Editar ${asset.name}`}
                      >
                        <Icon name="PencilSquareIcon" size={15} variant="outline" />
                      </button>
                      <button
                        onClick={() => onDelete(asset)}
                        className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-red-100 text-text-secondary hover:text-destructive transition-standard"
                        aria-label={`Eliminar ${asset.name}`}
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
