'use client';

import { useState } from 'react';

import Icon from '@/components/ui/AppIcon';

interface ConsolidationControlsProps {
  currentMonth: Date;
  isCurrentMonth: boolean;
  isConsolidated: boolean;
  onConsolidate: (month: Date) => Promise<void>;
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

const ConsolidationControls = ({
  currentMonth,
  isCurrentMonth,
  isConsolidated,
  onConsolidate,
}: ConsolidationControlsProps) => {
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  if (!isCurrentMonth || isConsolidated) return null;

  const monthLabel = `${MONTHS_ES[currentMonth.getMonth()]} ${currentMonth.getFullYear()}`;

  const handleConfirm = async () => {
    setIsLoading(true);
    try {
      await onConsolidate(currentMonth);
    } finally {
      setIsLoading(false);
      setShowConfirm(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setShowConfirm(true)}
        aria-label={`Consolidar mes de ${monthLabel}`}
        className={[
          'flex items-center gap-2 h-11 px-4 rounded-md',
          'bg-secondary text-secondary-foreground font-caption font-medium text-sm',
          'border border-secondary transition-all duration-[250ms] ease-standard',
          'hover:opacity-90 hover:-translate-y-px active:scale-[0.97]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          'whitespace-nowrap',
        ].join(' ')}
      >
        <Icon name="ArchiveBoxIcon" size={16} variant="outline" />
        <span className="hidden sm:inline">Consolidar Mes</span>
      </button>

      {showConfirm && (
        <div
          className="fixed inset-0 z-[200] flex items-start justify-center pt-[8vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="consolidation-dialog-title"
        >
          {/* Solid backdrop */}
          <div
            className="absolute inset-0 bg-background opacity-80"
            onClick={() => setShowConfirm(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-md bg-card border border-border rounded-lg shadow-elevation-5 p-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="flex-shrink-0 w-10 h-10 rounded-md bg-warning flex items-center justify-center">
                <Icon
                  name="ExclamationTriangleIcon"
                  size={20}
                  variant="solid"
                  className="text-warning-foreground"
                />
              </div>
              <div>
                <h2
                  id="consolidation-dialog-title"
                  className="font-heading font-semibold text-heading-3 text-text-primary mb-1"
                >
                  Consolidar {monthLabel}
                </h2>
                <p className="font-body text-sm text-text-secondary">
                  Esta acción creará un snapshot permanente del mes actual. Los datos consolidados
                  no podrán ser modificados.
                </p>
              </div>
            </div>

            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowConfirm(false)}
                disabled={isLoading}
                className={[
                  'h-11 px-6 rounded-md border border-border bg-card text-text-primary',
                  'font-caption font-medium text-sm transition-all duration-[250ms]',
                  'hover:bg-muted active:scale-[0.97]',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                  isLoading ? 'opacity-50 cursor-not-allowed' : '',
                ].join(' ')}
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirm}
                disabled={isLoading}
                className={[
                  'h-11 px-6 rounded-md bg-primary text-primary-foreground',
                  'font-caption font-medium text-sm transition-all duration-[250ms]',
                  'hover:opacity-90 hover:-translate-y-px active:scale-[0.97]',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                  'flex items-center gap-2',
                  isLoading ? 'opacity-70 cursor-not-allowed' : '',
                ].join(' ')}
              >
                {isLoading && (
                  <svg
                    className="animate-spin w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                )}
                {isLoading ? 'Consolidando...' : 'Confirmar'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ConsolidationControls;
