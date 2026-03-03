'use client';

import Icon from '@/components/ui/AppIcon';

interface TimeNavigationControlsProps {
  currentMonth: Date;
  onMonthChange: (date: Date) => void;
  minDate?: Date;
  maxDate?: Date;
  compact?: boolean;
}

const MONTHS_ES = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];

const MONTHS_ES_SHORT = [
  'Ene',
  'Feb',
  'Mar',
  'Abr',
  'May',
  'Jun',
  'Jul',
  'Ago',
  'Sep',
  'Oct',
  'Nov',
  'Dic',
];

const TimeNavigationControls = ({
  currentMonth,
  onMonthChange,
  minDate,
  maxDate,
  compact = false,
}: TimeNavigationControlsProps) => {
  const now = new Date();
  const isCurrentMonth =
    currentMonth.getMonth() === now.getMonth() && currentMonth.getFullYear() === now.getFullYear();

  const canGoPrev = minDate ? currentMonth > minDate : true;

  const canGoNext = maxDate ? currentMonth < maxDate : !isCurrentMonth;

  const handlePrev = () => {
    if (!canGoPrev) return;
    const prev = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1);
    onMonthChange(prev);
  };

  const handleNext = () => {
    if (!canGoNext) return;
    const next = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1);
    onMonthChange(next);
  };

  const monthLabel = compact
    ? `${MONTHS_ES_SHORT[currentMonth.getMonth()]} ${String(currentMonth.getFullYear()).slice(2)}`
    : `${MONTHS_ES[currentMonth.getMonth()]} ${currentMonth.getFullYear()}`;

  return (
    <div className="flex items-center gap-1" role="group" aria-label="Navegación temporal por mes">
      <button
        onClick={handlePrev}
        disabled={!canGoPrev}
        aria-label="Mes anterior"
        className={[
          'flex items-center justify-center w-11 h-11 rounded-md border border-border',
          'bg-card text-foreground transition-all duration-[250ms] ease-standard',
          'hover:bg-muted hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          'active:scale-95',
          !canGoPrev ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer',
        ].join(' ')}
      >
        <Icon name="ChevronLeftIcon" size={18} variant="outline" />
      </button>

      <div
        className={[
          'flex items-center justify-center h-11 px-3 rounded-md border border-border bg-card',
          'font-caption font-medium text-text-primary select-none',
          compact ? 'min-w-[72px] text-sm' : 'min-w-[148px] text-sm',
        ].join(' ')}
        aria-live="polite"
        aria-atomic="true"
      >
        {isCurrentMonth && (
          <span className="w-2 h-2 rounded-full bg-primary mr-2 flex-shrink-0" aria-hidden="true" />
        )}
        <span>{monthLabel}</span>
      </div>

      <button
        onClick={handleNext}
        disabled={!canGoNext}
        aria-label="Mes siguiente"
        className={[
          'flex items-center justify-center w-11 h-11 rounded-md border border-border',
          'bg-card text-foreground transition-all duration-[250ms] ease-standard',
          'hover:bg-muted hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          'active:scale-95',
          !canGoNext ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer',
        ].join(' ')}
      >
        <Icon name="ChevronRightIcon" size={18} variant="outline" />
      </button>
    </div>
  );
};

export default TimeNavigationControls;
