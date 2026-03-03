'use client';

import Icon from '@/components/ui/AppIcon';

export type FilterStatus = 'todos' | 'pendiente' | 'aprobado' | 'rechazado';

interface TransactionFiltersProps {
  activeFilter: FilterStatus;
  onFilterChange: (filter: FilterStatus) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  counts: { todos: number; pendiente: number; aprobado: number; rechazado: number };
}

const FILTERS: { key: FilterStatus; label: string; color: string }[] = [
  { key: 'todos', label: 'Todos', color: 'text-[var(--color-text-primary)]' },
  { key: 'pendiente', label: 'Pendientes', color: 'text-[var(--color-warning)]' },
  { key: 'aprobado', label: 'Aprobados', color: 'text-[var(--color-success)]' },
  { key: 'rechazado', label: 'Rechazados', color: 'text-[var(--color-error)]' },
];

export default function TransactionFilters({
  activeFilter,
  onFilterChange,
  searchQuery,
  onSearchChange,
  counts,
}: TransactionFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
      <div className="flex items-center gap-1 flex-wrap">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => onFilterChange(f.key)}
            className={[
              'flex items-center gap-1.5 h-9 px-3 rounded-lg font-caption text-sm font-medium transition-all duration-[250ms]',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)]',
              activeFilter === f.key
                ? 'bg-primary text-white shadow-elevation-1'
                : 'bg-[var(--color-muted)] text-[var(--color-text-secondary)] hover:bg-[var(--color-border)] hover:text-[var(--color-text-primary)]',
            ].join(' ')}
          >
            <span>{f.label}</span>
            <span
              className={[
                'inline-flex items-center justify-center w-5 h-5 rounded-full text-xs font-data',
                activeFilter === f.key
                  ? 'bg-white/20 text-white'
                  : 'bg-[var(--color-border)] text-[var(--color-text-secondary)]',
              ].join(' ')}
            >
              {counts[f.key]}
            </span>
          </button>
        ))}
      </div>

      <div className="relative w-full sm:w-64">
        <Icon
          name="MagnifyingGlassIcon"
          size={16}
          variant="outline"
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-secondary)]"
        />
        <input
          type="text"
          placeholder="Buscar descripción..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full h-9 pl-9 pr-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] font-caption text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)] transition-all"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
          >
            <Icon name="XMarkIcon" size={14} variant="outline" />
          </button>
        )}
      </div>
    </div>
  );
}
