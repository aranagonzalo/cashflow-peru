'use client';

import Link from 'next/link';

import Icon from '@/components/ui/AppIcon';

interface AssetItem {
  id: number;
  label: string;
  value: number;
  monthlyCashflow: number;
  type: 'business' | 'real_estate' | 'stocks';
}

interface AssetsQuadrantProps {
  items: AssetItem[];
  totalValue: number;
  totalCashflow: number;
  readOnly: boolean;
}

const formatPEN = (value: number) =>
  new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'PEN',
    minimumFractionDigits: 2,
  }).format(value);

const typeIcons: Record<string, string> = {
  business: 'BuildingOfficeIcon',
  real_estate: 'HomeIcon',
  stocks: 'ChartBarIcon',
};

const typeLabels: Record<string, string> = {
  business: 'Negocio',
  real_estate: 'Inmueble',
  stocks: 'Acciones',
};

export default function AssetsQuadrant({
  items,
  totalValue,
  totalCashflow,
  readOnly,
}: AssetsQuadrantProps) {
  return (
    <div className="bg-card border border-border rounded-xl shadow-elevation-1 flex flex-col h-full">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-teal-100 flex items-center justify-center">
            <Icon name="BuildingLibraryIcon" size={16} variant="solid" className="text-teal-600" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-text-primary text-base">Activos</h3>
            <p className="font-caption text-xs text-text-secondary">
              Negocios, inmuebles, acciones
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="font-data font-bold text-teal-600 text-lg">{formatPEN(totalValue)}</p>
          <p className="font-caption text-xs text-text-secondary">Valor total</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-3 space-y-2 max-h-52">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between py-2 border-b border-border last:border-0"
          >
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 rounded bg-teal-50 flex items-center justify-center flex-shrink-0">
                <Icon
                  name={typeIcons[item.type] as any}
                  size={12}
                  variant="outline"
                  className="text-teal-600"
                />
              </div>
              <div className="min-w-0">
                <p className="font-body text-sm text-text-primary truncate">{item.label}</p>
                <p className="font-caption text-xs text-text-secondary">{typeLabels[item.type]}</p>
              </div>
            </div>
            <div className="text-right flex-shrink-0 ml-2">
              <p className="font-data text-xs font-medium text-teal-600">
                +{formatPEN(item.monthlyCashflow)}/mes
              </p>
              <p className="font-data text-xs text-text-secondary">{formatPEN(item.value)}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="px-5 py-3 border-t border-border bg-teal-50 rounded-b-xl">
        <div className="flex items-center justify-between mb-3">
          <span className="font-caption text-xs text-teal-700 font-medium">
            Cashflow Mensual Total
          </span>
          <span className="font-data text-sm font-bold text-teal-700">
            {formatPEN(totalCashflow)}
          </span>
        </div>
        {!readOnly && (
          <Link
            href="/asset-liability-manager"
            className="flex items-center justify-center gap-2 w-full h-9 rounded-md bg-teal-600 text-white font-caption font-medium text-sm hover:bg-teal-700 transition-colors"
          >
            <Icon name="PlusIcon" size={14} variant="outline" />
            Gestionar Activos
          </Link>
        )}
      </div>
    </div>
  );
}
