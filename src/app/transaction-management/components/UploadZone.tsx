'use client';

import { useCallback, useRef, useState } from 'react';

import Icon from '@/components/ui/AppIcon';

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  isProcessing: boolean;
  processingProgress: number;
  processingError: string | null;
}

export default function UploadZone({
  onFileSelect,
  isProcessing,
  processingProgress,
  processingError,
}: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file && file.type === 'application/pdf') {
        onFileSelect(file);
      }
    },
    [onFileSelect]
  );

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onFileSelect(file);
  };

  return (
    <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl p-6 shadow-elevation-1">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon name="DocumentArrowUpIcon" size={20} variant="outline" className="text-primary" />
        </div>
        <div>
          <h2 className="font-heading font-semibold text-base text-[var(--color-text-primary)]">
            Cargar Estado de Cuenta BCP
          </h2>
          <p className="font-caption text-xs text-[var(--color-text-secondary)]">
            Sube tu estado de cuenta en PDF para extraer transacciones automáticamente
          </p>
        </div>
      </div>

      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => !isProcessing && inputRef.current?.click()}
        className={[
          'relative border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-[250ms]',
          isDragging
            ? 'border-primary bg-primary/5 scale-[1.01]'
            : 'border-[var(--color-border)] hover:border-primary/50 hover:bg-[var(--color-muted)]',
          isProcessing ? 'cursor-not-allowed opacity-70' : '',
        ].join(' ')}
        role="button"
        aria-label="Zona de carga de archivo PDF"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click();
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf"
          className="hidden"
          onChange={handleFileChange}
          disabled={isProcessing}
        />

        {isProcessing ? (
          <div className="flex flex-col items-center gap-4 w-full max-w-xs">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
              <svg className="animate-spin w-7 h-7 text-primary" viewBox="0 0 24 24" fill="none">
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
            </div>
            <div className="w-full">
              <div className="flex justify-between mb-1">
                <span className="font-caption text-xs text-[var(--color-text-secondary)]">
                  Procesando PDF...
                </span>
                <span className="font-data text-xs text-primary">{processingProgress}%</span>
              </div>
              <div className="w-full h-2 bg-[var(--color-muted)] rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-300"
                  style={{ width: `${processingProgress}%` }}
                />
              </div>
            </div>
            <p className="font-caption text-xs text-[var(--color-text-secondary)] text-center">
              Extrayendo Consumos y filtrando Abonos...
            </p>
          </div>
        ) : (
          <>
            <div className="w-14 h-14 rounded-full bg-[var(--color-muted)] flex items-center justify-center">
              <Icon
                name="CloudArrowUpIcon"
                size={28}
                variant="outline"
                className="text-[var(--color-text-secondary)]"
              />
            </div>
            <div className="text-center">
              <p className="font-heading font-semibold text-sm text-[var(--color-text-primary)]">
                Arrastra tu estado de cuenta aquí
              </p>
              <p className="font-caption text-xs text-[var(--color-text-secondary)] mt-1">
                o <span className="text-primary font-medium">haz clic para seleccionar</span>
              </p>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-[var(--color-muted)] rounded text-xs font-caption text-[var(--color-text-secondary)]">
                <Icon name="DocumentTextIcon" size={12} variant="outline" />
                Solo archivos PDF
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-[var(--color-muted)] rounded text-xs font-caption text-[var(--color-text-secondary)]">
                <Icon name="BuildingLibraryIcon" size={12} variant="outline" />
                BCP compatible
              </span>
            </div>
          </>
        )}
      </div>

      {processingError && (
        <div className="mt-3 flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
          <Icon
            name="ExclamationCircleIcon"
            size={16}
            variant="solid"
            className="text-[var(--color-error)] flex-shrink-0 mt-0.5"
          />
          <p className="font-caption text-xs text-[var(--color-error)]">{processingError}</p>
        </div>
      )}
    </div>
  );
}
