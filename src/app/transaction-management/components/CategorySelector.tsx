'use client';

export type MainCategory = 'Gastos' | 'Ingresos' | 'Activos' | 'Pasivos';

export const CATEGORIES: Record<MainCategory, string[]> = {
  Gastos: [
    'Alimentación',
    'Transporte',
    'Servicios',
    'Salud',
    'Educación',
    'Entretenimiento',
    'Ropa',
    'Otros gastos',
  ],
  Ingresos: ['Sueldo', 'Bono', 'Trabajo extra', 'Otros ingresos'],
  Activos: ['Negocio', 'Inmueble', 'Acciones', 'Otros activos'],
  Pasivos: ['Hipoteca', 'Préstamo personal', 'Tarjeta de crédito', 'Otros pasivos'],
};

const CATEGORY_COLORS: Record<MainCategory, string> = {
  Gastos: 'text-red-600',
  Ingresos: 'text-emerald-600',
  Activos: 'text-blue-600',
  Pasivos: 'text-orange-600',
};

interface CategorySelectorProps {
  transactionId: string;
  mainCategory: MainCategory;
  subCategory: string;
  onMainCategoryChange: (id: string, cat: MainCategory) => void;
  onSubCategoryChange: (id: string, sub: string) => void;
  compact?: boolean;
}

export default function CategorySelector({
  transactionId,
  mainCategory,
  subCategory,
  onMainCategoryChange,
  onSubCategoryChange,
  compact = false,
}: CategorySelectorProps) {
  return (
    <div className={`flex ${compact ? 'flex-col gap-1' : 'items-center gap-2'}`}>
      <select
        value={mainCategory}
        onChange={(e) => onMainCategoryChange(transactionId, e.target.value as MainCategory)}
        className={[
          'border border-[var(--color-border)] rounded-lg bg-[var(--color-card)] font-caption font-medium',
          'focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)] transition-all cursor-pointer',
          CATEGORY_COLORS[mainCategory],
          compact ? 'h-7 px-2 text-xs w-full' : 'h-8 px-2 text-xs',
        ].join(' ')}
      >
        {(Object.keys(CATEGORIES) as MainCategory[]).map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
      <select
        value={subCategory}
        onChange={(e) => onSubCategoryChange(transactionId, e.target.value)}
        className={[
          'border border-[var(--color-border)] rounded-lg bg-[var(--color-card)] font-caption text-[var(--color-text-secondary)]',
          'focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)] transition-all cursor-pointer',
          compact ? 'h-7 px-2 text-xs w-full' : 'h-8 px-2 text-xs',
        ].join(' ')}
      >
        {CATEGORIES[mainCategory].map((sub) => (
          <option key={sub} value={sub}>
            {sub}
          </option>
        ))}
      </select>
    </div>
  );
}
