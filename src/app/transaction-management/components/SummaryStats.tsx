'use client';

import Icon from '@/components/ui/AppIcon';

import { Transaction } from './TransactionRow';

interface SummaryStatsProps {
  transactions: Transaction[];
}

export default function SummaryStats({ transactions }: SummaryStatsProps) {
  const approved = transactions.filter((t) => t.status === 'aprobado');
  const pending = transactions.filter((t) => t.status === 'pendiente');
  const rejected = transactions.filter((t) => t.status === 'rechazado');
  const totalApprovedAmount = approved.reduce((sum, t) => sum + t.amount, 0);
  const totalPendingAmount = pending.reduce((sum, t) => sum + t.amount, 0);

  const stats = [
    {
      label: 'Total Aprobado',
      value: `S/ ${totalApprovedAmount.toLocaleString('es-PE', { minimumFractionDigits: 2 })}`,
      count: `${approved.length} transacciones`,
      icon: 'CheckCircleIcon',
      iconBg: 'bg-emerald-100',
      iconColor: 'text-emerald-600',
      valuColor: 'text-emerald-600',
    },
    {
      label: 'Pendiente de Revisión',
      value: `S/ ${totalPendingAmount.toLocaleString('es-PE', { minimumFractionDigits: 2 })}`,
      count: `${pending.length} transacciones`,
      icon: 'ClockIcon',
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-600',
      valuColor: 'text-amber-600',
    },
    {
      label: 'Rechazadas',
      value: `${rejected.length}`,
      count: 'transacciones',
      icon: 'XCircleIcon',
      iconBg: 'bg-red-100',
      iconColor: 'text-red-600',
      valuColor: 'text-red-600',
    },
    {
      label: 'Total Extraídas',
      value: `${transactions.length}`,
      count: 'del PDF BCP',
      icon: 'DocumentTextIcon',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      valuColor: 'text-[var(--color-text-primary)]',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl p-4 shadow-elevation-1"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${stat.iconBg}`}>
              <Icon name={stat.icon as any} size={16} variant="solid" className={stat.iconColor} />
            </div>
            <span className="font-caption text-xs text-[var(--color-text-secondary)]">
              {stat.label}
            </span>
          </div>
          <p className={`font-data text-lg font-semibold ${stat.valuColor}`}>{stat.value}</p>
          <p className="font-caption text-xs text-[var(--color-text-secondary)] mt-0.5">
            {stat.count}
          </p>
        </div>
      ))}
    </div>
  );
}
