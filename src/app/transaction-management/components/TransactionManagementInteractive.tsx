'use client';

import { useCallback, useMemo, useState } from 'react';

import PrimaryTabNavigation from '@/components/common/PrimaryTabNavigation';
import Icon from '@/components/ui/AppIcon';

import BulkActionToolbar from './BulkActionToolbar';
import { MainCategory } from './CategorySelector';
import ConfirmBulkDialog from './ConfirmBulkDialog';
import SummaryStats from './SummaryStats';
import TransactionFilters, { FilterStatus } from './TransactionFilters';
import TransactionMobileCard from './TransactionMobileCard';
import TransactionRow, { Transaction } from './TransactionRow';
import UploadZone from './UploadZone';

const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    date: '01/03/2026',
    description: 'SUPERMERCADOS WONG S.A.',
    amount: 245.8,
    mainCategory: 'Gastos',
    subCategory: 'Alimentación',
    status: 'pendiente',
    source: 'pdf',
  },
  {
    id: '2',
    date: '02/03/2026',
    description: 'GRIFO PRIMAX MIRAFLORES',
    amount: 180.0,
    mainCategory: 'Gastos',
    subCategory: 'Transporte',
    status: 'pendiente',
    source: 'pdf',
  },
  {
    id: '3',
    date: '03/03/2026',
    description: 'CLARO PERU S.A.C.',
    amount: 89.9,
    mainCategory: 'Gastos',
    subCategory: 'Servicios',
    status: 'aprobado',
    source: 'pdf',
  },
  {
    id: '4',
    date: '04/03/2026',
    description: 'NETFLIX INTERNATIONAL',
    amount: 39.9,
    mainCategory: 'Gastos',
    subCategory: 'Entretenimiento',
    status: 'aprobado',
    source: 'pdf',
  },
  {
    id: '5',
    date: '05/03/2026',
    description: 'FARMACIA INKAFARMA',
    amount: 67.5,
    mainCategory: 'Gastos',
    subCategory: 'Salud',
    status: 'pendiente',
    source: 'pdf',
  },
  {
    id: '6',
    date: '06/03/2026',
    description: 'UBER PERU S.R.L.',
    amount: 32.0,
    mainCategory: 'Gastos',
    subCategory: 'Transporte',
    status: 'rechazado',
    source: 'pdf',
  },
  {
    id: '7',
    date: '07/03/2026',
    description: 'PLAZA VEA SURCO',
    amount: 312.4,
    mainCategory: 'Gastos',
    subCategory: 'Alimentación',
    status: 'pendiente',
    source: 'pdf',
  },
  {
    id: '8',
    date: '08/03/2026',
    description: 'ENTEL PERU S.A.',
    amount: 75.0,
    mainCategory: 'Gastos',
    subCategory: 'Servicios',
    status: 'pendiente',
    source: 'pdf',
  },
  {
    id: '9',
    date: '09/03/2026',
    description: 'CINEPLANET ALCAZAR',
    amount: 55.0,
    mainCategory: 'Gastos',
    subCategory: 'Entretenimiento',
    status: 'aprobado',
    source: 'pdf',
  },
  {
    id: '10',
    date: '10/03/2026',
    description: 'SODIMAC HOMECENTER',
    amount: 420.0,
    mainCategory: 'Gastos',
    subCategory: 'Otros gastos',
    status: 'pendiente',
    source: 'pdf',
  },
  {
    id: '11',
    date: '11/03/2026',
    description: 'RESTAURANTE LA MAR',
    amount: 145.0,
    mainCategory: 'Gastos',
    subCategory: 'Alimentación',
    status: 'pendiente',
    source: 'pdf',
  },
  {
    id: '12',
    date: '12/03/2026',
    description: 'RIPLEY PERU S.A.',
    amount: 289.9,
    mainCategory: 'Gastos',
    subCategory: 'Ropa',
    status: 'rechazado',
    source: 'pdf',
  },
  {
    id: '13',
    date: '13/03/2026',
    description: 'CLINICA RICARDO PALMA',
    amount: 350.0,
    mainCategory: 'Gastos',
    subCategory: 'Salud',
    status: 'pendiente',
    source: 'pdf',
  },
  {
    id: '14',
    date: '14/03/2026',
    description: 'AMAZON WEB SERVICES',
    amount: 120.0,
    mainCategory: 'Gastos',
    subCategory: 'Servicios',
    status: 'aprobado',
    source: 'pdf',
  },
  {
    id: '15',
    date: '15/03/2026',
    description: 'TOTTUS PERU S.A.',
    amount: 198.6,
    mainCategory: 'Gastos',
    subCategory: 'Alimentación',
    status: 'pendiente',
    source: 'pdf',
  },
];

export default function TransactionManagementInteractive() {
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [activeFilter, setActiveFilter] = useState<FilterStatus>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [processingError, setProcessingError] = useState<string | null>(null);
  const [bulkDialog, setBulkDialog] = useState<{ open: boolean; action: 'aprobar' | 'rechazar' }>({
    open: false,
    action: 'aprobar',
  });
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const showSuccess = (msg: string) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const matchesFilter = activeFilter === 'todos' || t.status === activeFilter;
      const matchesSearch =
        !searchQuery || t.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [transactions, activeFilter, searchQuery]);

  const counts = useMemo(
    () => ({
      todos: transactions.length,
      pendiente: transactions.filter((t) => t.status === 'pendiente').length,
      aprobado: transactions.filter((t) => t.status === 'aprobado').length,
      rechazado: transactions.filter((t) => t.status === 'rechazado').length,
    }),
    [transactions]
  );

  const isAllSelected =
    filteredTransactions.length > 0 && filteredTransactions.every((t) => selectedIds.has(t.id));

  const handleFileSelect = useCallback((file: File) => {
    setProcessingError(null);
    setIsProcessing(true);
    setProcessingProgress(0);

    const interval = setInterval(() => {
      setProcessingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsProcessing(false);
          showSuccess(
            `PDF procesado exitosamente. Se extrajeron ${MOCK_TRANSACTIONS.length} Consumos del estado de cuenta BCP.`
          );
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  }, []);

  const handleApprove = useCallback((id: string) => {
    setTransactions((prev) => prev.map((t) => (t.id === id ? { ...t, status: 'aprobado' } : t)));
    setSelectedIds((prev) => {
      const n = new Set(prev);
      n.delete(id);
      return n;
    });
  }, []);

  const handleReject = useCallback((id: string) => {
    setTransactions((prev) => prev.map((t) => (t.id === id ? { ...t, status: 'rechazado' } : t)));
    setSelectedIds((prev) => {
      const n = new Set(prev);
      n.delete(id);
      return n;
    });
  }, []);

  const handleSelect = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  }, []);

  const handleSelectAll = useCallback(() => {
    setSelectedIds(new Set(filteredTransactions.map((t) => t.id)));
  }, [filteredTransactions]);

  const handleDeselectAll = useCallback(() => setSelectedIds(new Set()), []);

  const handleMainCategoryChange = useCallback((id: string, cat: MainCategory) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, mainCategory: cat, subCategory: '' } : t))
    );
  }, []);

  const handleSubCategoryChange = useCallback((id: string, sub: string) => {
    setTransactions((prev) => prev.map((t) => (t.id === id ? { ...t, subCategory: sub } : t)));
  }, []);

  const handleBulkApprove = () => setBulkDialog({ open: true, action: 'aprobar' });
  const handleBulkReject = () => setBulkDialog({ open: true, action: 'rechazar' });

  const handleBulkConfirm = () => {
    const action = bulkDialog.action;
    const count = selectedIds.size;
    setTransactions((prev) =>
      prev.map((t) =>
        selectedIds.has(t.id)
          ? { ...t, status: action === 'aprobar' ? 'aprobado' : 'rechazado' }
          : t
      )
    );
    setSelectedIds(new Set());
    setBulkDialog({ open: false, action: 'aprobar' });
    showSuccess(
      `${count} transacciones ${action === 'aprobar' ? 'aprobadas' : 'rechazadas'} exitosamente.`
    );
  };

  const handleConsolidate = async (month: Date) => {
    await new Promise((r) => setTimeout(r, 1000));
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <PrimaryTabNavigation
        financialFreedomPercentage={42.5}
        isConsolidated={false}
        onConsolidate={handleConsolidate}
      />

      <main className="pt-20 pb-10 px-4 lg:px-6 max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-heading font-bold text-2xl text-[var(--color-text-primary)]">
              Gestión de Transacciones
            </h1>
            <p className="font-caption text-sm text-[var(--color-text-secondary)] mt-1">
              Carga tu estado de cuenta BCP y gestiona la extracción de Consumos
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 border border-blue-200 rounded-lg font-caption text-xs text-blue-700">
              <Icon name="BuildingLibraryIcon" size={13} variant="solid" />
              BCP Compatible
            </span>
          </div>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="mb-4 flex items-center gap-3 p-4 bg-emerald-50 border border-emerald-200 rounded-xl shadow-elevation-1 animate-pulse">
            <Icon
              name="CheckCircleIcon"
              size={18}
              variant="solid"
              className="text-emerald-600 flex-shrink-0"
            />
            <p className="font-caption text-sm text-emerald-700">{successMessage}</p>
          </div>
        )}

        {/* Upload Zone */}
        <div className="mb-6">
          <UploadZone
            onFileSelect={handleFileSelect}
            isProcessing={isProcessing}
            processingProgress={processingProgress}
            processingError={processingError}
          />
        </div>

        {/* Summary Stats */}
        <div className="mb-6">
          <SummaryStats transactions={transactions} />
        </div>

        {/* Transaction Table Section */}
        <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl shadow-elevation-1 overflow-hidden">
          {/* Table Header */}
          <div className="p-4 border-b border-[var(--color-border)]">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Icon name="TableCellsIcon" size={16} variant="outline" className="text-primary" />
              </div>
              <div>
                <h2 className="font-heading font-semibold text-base text-[var(--color-text-primary)]">
                  Consumos Extraídos
                </h2>
                <p className="font-caption text-xs text-[var(--color-text-secondary)]">
                  Abonos filtrados automáticamente &bull; Solo se muestran Consumos (gastos)
                </p>
              </div>
            </div>

            <TransactionFilters
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              counts={counts}
            />
          </div>

          {/* Bulk Toolbar */}
          <div className="px-4 py-3 border-b border-[var(--color-border)] bg-[var(--color-muted)]">
            <BulkActionToolbar
              selectedCount={selectedIds.size}
              totalCount={filteredTransactions.length}
              onSelectAll={handleSelectAll}
              onDeselectAll={handleDeselectAll}
              onBulkApprove={handleBulkApprove}
              onBulkReject={handleBulkReject}
              isAllSelected={isAllSelected}
            />
          </div>

          {/* Desktop Table */}
          {filteredTransactions.length > 0 ? (
            <>
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-[var(--color-muted)] border-b border-[var(--color-border)]">
                      <th className="px-3 py-3 w-10"></th>
                      <th className="px-3 py-3 text-left font-caption text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wide whitespace-nowrap">
                        Fecha
                      </th>
                      <th className="px-3 py-3 text-left font-caption text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wide">
                        Descripción
                      </th>
                      <th className="px-3 py-3 text-right font-caption text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wide whitespace-nowrap">
                        Monto (S/)
                      </th>
                      <th className="px-3 py-3 text-left font-caption text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wide">
                        Categoría
                      </th>
                      <th className="px-3 py-3 text-left font-caption text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wide">
                        Estado
                      </th>
                      <th className="px-3 py-3 text-left font-caption text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wide">
                        Acciones
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTransactions.map((transaction) => (
                      <TransactionRow
                        key={transaction.id}
                        transaction={transaction}
                        isSelected={selectedIds.has(transaction.id)}
                        onSelect={handleSelect}
                        onApprove={handleApprove}
                        onReject={handleReject}
                        onMainCategoryChange={handleMainCategoryChange}
                        onSubCategoryChange={handleSubCategoryChange}
                      />
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="lg:hidden p-4 space-y-3">
                {filteredTransactions.map((transaction) => (
                  <TransactionMobileCard
                    key={transaction.id}
                    transaction={transaction}
                    isSelected={selectedIds.has(transaction.id)}
                    onSelect={handleSelect}
                    onApprove={handleApprove}
                    onReject={handleReject}
                    onMainCategoryChange={handleMainCategoryChange}
                    onSubCategoryChange={handleSubCategoryChange}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 px-4">
              <div className="w-16 h-16 rounded-full bg-[var(--color-muted)] flex items-center justify-center mb-4">
                <Icon
                  name="DocumentMagnifyingGlassIcon"
                  size={28}
                  variant="outline"
                  className="text-[var(--color-text-secondary)]"
                />
              </div>
              <p className="font-heading font-semibold text-base text-[var(--color-text-primary)] mb-1">
                {searchQuery ? 'Sin resultados' : 'No hay transacciones'}
              </p>
              <p className="font-caption text-sm text-[var(--color-text-secondary)] text-center max-w-xs">
                {searchQuery
                  ? `No se encontraron transacciones con "${searchQuery}". Intenta con otro término.`
                  : 'Carga un estado de cuenta BCP en PDF para comenzar a extraer Consumos automáticamente.'}
              </p>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="mt-4 h-9 px-4 rounded-lg bg-primary text-white font-caption text-sm hover:opacity-90 transition-all active:scale-95"
                >
                  Limpiar búsqueda
                </button>
              )}
            </div>
          )}

          {/* Table Footer */}
          {filteredTransactions.length > 0 && (
            <div className="px-4 py-3 border-t border-[var(--color-border)] bg-[var(--color-muted)] flex items-center justify-between">
              <span className="font-caption text-xs text-[var(--color-text-secondary)]">
                Mostrando {filteredTransactions.length} de {transactions.length} transacciones
              </span>
              <span className="font-data text-xs font-medium text-[var(--color-text-primary)]">
                Total filtrado: S/{' '}
                {filteredTransactions
                  .reduce((s, t) => s + t.amount, 0)
                  .toLocaleString('es-PE', { minimumFractionDigits: 2 })}
              </span>
            </div>
          )}
        </div>

        {/* Info Banner */}
        <div className="mt-4 flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-xl">
          <Icon
            name="InformationCircleIcon"
            size={18}
            variant="solid"
            className="text-blue-600 flex-shrink-0 mt-0.5"
          />
          <div>
            <p className="font-caption text-sm font-medium text-blue-800 mb-0.5">
              Filtrado automático de Abonos
            </p>
            <p className="font-caption text-xs text-blue-700">
              El sistema extrae automáticamente solo los <strong>Consumos</strong> (gastos) de tu
              estado de cuenta BCP, filtrando los <strong>Abonos</strong> (ingresos) para mantener
              la precisión de tus datos financieros.
            </p>
          </div>
        </div>
      </main>

      <ConfirmBulkDialog
        isOpen={bulkDialog.open}
        action={bulkDialog.action}
        count={selectedIds.size}
        onConfirm={handleBulkConfirm}
        onCancel={() => setBulkDialog({ open: false, action: 'aprobar' })}
      />
    </div>
  );
}
