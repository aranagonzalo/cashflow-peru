'use client';

import { useCallback, useState } from 'react';

import PrimaryTabNavigation from '@/components/common/PrimaryTabNavigation';

import AssetFormModal from './AssetFormModal';
import AssetsPanel from './AssetsPanel';
import DeleteConfirmDialog from './DeleteConfirmDialog';
import IncomeFormModal from './IncomeFormModal';
import IncomePanel from './IncomePanel';
import LiabilitiesPanel from './LiabilitiesPanel';
import LiabilityFormModal from './LiabilityFormModal';
import PerformanceChart from './PerformanceChart';
import SummaryBar from './SummaryBar';

import type { Asset } from './AssetFormModal';
import type { Liability } from './LiabilityFormModal';
import type { IncomeEntry } from './IncomeFormModal';

const INITIAL_ASSETS: Asset[] = [
  {
    id: 'a1',
    name: 'Departamento Miraflores',
    type: 'inmueble',
    currentValue: 120000,
    monthlyCashflow: 800,
  },
  {
    id: 'a2',
    name: 'Tienda Online Ropa',
    type: 'negocio',
    currentValue: 15000,
    monthlyCashflow: 1200,
  },
  {
    id: 'a3',
    name: 'Acciones BVL - Alicorp',
    type: 'acciones',
    currentValue: 8500,
    monthlyCashflow: 85,
  },
];

const INITIAL_LIABILITIES: Liability[] = [
  {
    id: 'l1',
    name: 'Hipoteca BCP - Dpto. SJL',
    type: 'hipoteca',
    totalBalance: 95000,
    teaPercentage: 8.5,
    monthlyPayment: 650,
  },
  {
    id: 'l2',
    name: 'Préstamo Personal Scotiabank',
    type: 'prestamo_personal',
    totalBalance: 12000,
    teaPercentage: 24.0,
    monthlyPayment: 380,
  },
  {
    id: 'l3',
    name: 'Tarjeta Visa BCP',
    type: 'tarjeta_credito',
    totalBalance: 3500,
    teaPercentage: 45.0,
    monthlyPayment: 120,
  },
];

const INITIAL_INCOMES: IncomeEntry[] = [
  { id: 'i1', type: 'fijo', label: 'Empresa Tech SAC', grossAmount: 5500, netAmount: 4620 },
  {
    id: 'i2',
    type: 'variable',
    label: 'Consultoría Freelance',
    netAmount: 800,
    description: 'Proyecto diseño web',
  },
];

type ActiveTab = 'activos' | 'pasivos';

type DeleteTarget =
  | { kind: 'asset'; item: Asset }
  | { kind: 'liability'; item: Liability }
  | { kind: 'income'; item: IncomeEntry }
  | null;

let idCounter = 100;
const genId = () => `gen_${++idCounter}`;

export default function AssetLiabilityInteractive() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('activos');
  const [assets, setAssets] = useState<Asset[]>(INITIAL_ASSETS);
  const [liabilities, setLiabilities] = useState<Liability[]>(INITIAL_LIABILITIES);
  const [incomes, setIncomes] = useState<IncomeEntry[]>(INITIAL_INCOMES);

  // Modals
  const [assetModal, setAssetModal] = useState<{ open: boolean; item: Asset | null }>({
    open: false,
    item: null,
  });
  const [liabilityModal, setLiabilityModal] = useState<{ open: boolean; item: Liability | null }>({
    open: false,
    item: null,
  });
  const [incomeModal, setIncomeModal] = useState<{ open: boolean; item: IncomeEntry | null }>({
    open: false,
    item: null,
  });
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget>(null);

  // Asset handlers
  const handleSaveAsset = useCallback((data: Omit<Asset, 'id'> & { id?: string }) => {
    if (data.id) {
      setAssets((prev) => prev.map((a) => (a.id === data.id ? { ...data, id: data.id! } : a)));
    } else {
      setAssets((prev) => [...prev, { ...data, id: genId() }]);
    }
    setAssetModal({ open: false, item: null });
  }, []);

  // Liability handlers
  const handleSaveLiability = useCallback((data: Omit<Liability, 'id'> & { id?: string }) => {
    if (data.id) {
      setLiabilities((prev) => prev.map((l) => (l.id === data.id ? { ...data, id: data.id! } : l)));
    } else {
      setLiabilities((prev) => [...prev, { ...data, id: genId() }]);
    }
    setLiabilityModal({ open: false, item: null });
  }, []);

  // Income handlers
  const handleSaveIncome = useCallback((data: Omit<IncomeEntry, 'id'> & { id?: string }) => {
    if (data.id) {
      setIncomes((prev) => prev.map((i) => (i.id === data.id ? { ...data, id: data.id! } : i)));
    } else {
      setIncomes((prev) => [...prev, { ...data, id: genId() }]);
    }
    setIncomeModal({ open: false, item: null });
  }, []);

  // Delete handler
  const handleConfirmDelete = useCallback(() => {
    if (!deleteTarget) return;
    if (deleteTarget.kind === 'asset')
      setAssets((prev) => prev.filter((a) => a.id !== deleteTarget.item.id));
    if (deleteTarget.kind === 'liability')
      setLiabilities((prev) => prev.filter((l) => l.id !== deleteTarget.item.id));
    if (deleteTarget.kind === 'income')
      setIncomes((prev) => prev.filter((i) => i.id !== deleteTarget.item.id));
    setDeleteTarget(null);
  }, [deleteTarget]);

  // Computed totals
  const totalAssets = assets.reduce((s, a) => s + a.currentValue, 0);
  const totalLiabilities = liabilities.reduce((s, l) => s + l.totalBalance, 0);
  const totalPassiveCashflow = assets.reduce((s, a) => s + a.monthlyCashflow, 0);
  const totalMonthlyPayments = liabilities.reduce((s, l) => s + l.monthlyPayment, 0);
  const totalNetIncome = incomes.reduce((s, i) => s + i.netAmount, 0);
  const freedomPct =
    totalMonthlyPayments > 0 ? (totalPassiveCashflow / totalMonthlyPayments) * 100 : 0;

  const deleteItemName = deleteTarget
    ? deleteTarget.kind === 'asset'
      ? deleteTarget.item.name
      : deleteTarget.kind === 'liability'
        ? deleteTarget.item.name
        : deleteTarget.item.label
    : '';

  return (
    <div className="min-h-screen bg-background">
      <PrimaryTabNavigation
        financialFreedomPercentage={freedomPct}
        isConsolidated={false}
        onConsolidate={async () => {}}
      />

      <main className="pt-16">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-6 py-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="font-heading font-bold text-2xl text-text-primary">Activos y Pasivos</h1>
            <p className="text-sm text-text-secondary mt-1">
              Gestiona tu patrimonio y calcula tu progreso hacia la libertad financiera
            </p>
          </div>

          {/* Summary Bar */}
          <SummaryBar
            totalAssets={totalAssets}
            totalLiabilities={totalLiabilities}
            totalPassiveCashflow={totalPassiveCashflow}
            totalMonthlyPayments={totalMonthlyPayments}
            totalNetIncome={totalNetIncome}
          />

          {/* Income Panel */}
          <div className="mb-6">
            <IncomePanel
              incomes={incomes}
              onAdd={() => setIncomeModal({ open: true, item: null })}
              onEdit={(item) => setIncomeModal({ open: true, item })}
              onDelete={(item) => setDeleteTarget({ kind: 'income', item })}
            />
          </div>

          {/* Mobile Tab Switcher */}
          <div className="flex lg:hidden gap-2 mb-4">
            {(['activos', 'pasivos'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 h-10 rounded-md text-sm font-medium border transition-standard capitalize ${
                  activeTab === tab
                    ? tab === 'activos'
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-destructive text-destructive-foreground border-destructive'
                    : 'bg-card text-text-secondary border-border hover:bg-muted'
                }`}
              >
                {tab === 'activos' ? 'Activos' : 'Pasivos'}
              </button>
            ))}
          </div>

          {/* Desktop: Two-column layout | Mobile: Tabbed */}
          <div className="hidden lg:grid lg:grid-cols-2 gap-6 mb-6">
            <div className="bg-card border border-border rounded-xl p-5 flex flex-col min-h-[480px]">
              <AssetsPanel
                assets={assets}
                onAdd={() => setAssetModal({ open: true, item: null })}
                onEdit={(item) => setAssetModal({ open: true, item })}
                onDelete={(item) => setDeleteTarget({ kind: 'asset', item })}
              />
            </div>
            <div className="bg-card border border-border rounded-xl p-5 flex flex-col min-h-[480px]">
              <LiabilitiesPanel
                liabilities={liabilities}
                onAdd={() => setLiabilityModal({ open: true, item: null })}
                onEdit={(item) => setLiabilityModal({ open: true, item })}
                onDelete={(item) => setDeleteTarget({ kind: 'liability', item })}
              />
            </div>
          </div>

          {/* Mobile: Single panel based on active tab */}
          <div className="lg:hidden mb-6">
            <div className="bg-card border border-border rounded-xl p-5 min-h-[400px] flex flex-col">
              {activeTab === 'activos' ? (
                <AssetsPanel
                  assets={assets}
                  onAdd={() => setAssetModal({ open: true, item: null })}
                  onEdit={(item) => setAssetModal({ open: true, item })}
                  onDelete={(item) => setDeleteTarget({ kind: 'asset', item })}
                />
              ) : (
                <LiabilitiesPanel
                  liabilities={liabilities}
                  onAdd={() => setLiabilityModal({ open: true, item: null })}
                  onEdit={(item) => setLiabilityModal({ open: true, item })}
                  onDelete={(item) => setDeleteTarget({ kind: 'liability', item })}
                />
              )}
            </div>
          </div>

          {/* Performance Chart */}
          <PerformanceChart />
        </div>
      </main>

      {/* Modals */}
      <AssetFormModal
        isOpen={assetModal.open}
        asset={assetModal.item}
        onClose={() => setAssetModal({ open: false, item: null })}
        onSave={handleSaveAsset}
      />
      <LiabilityFormModal
        isOpen={liabilityModal.open}
        liability={liabilityModal.item}
        onClose={() => setLiabilityModal({ open: false, item: null })}
        onSave={handleSaveLiability}
      />
      <IncomeFormModal
        isOpen={incomeModal.open}
        income={incomeModal.item}
        onClose={() => setIncomeModal({ open: false, item: null })}
        onSave={handleSaveIncome}
      />
      <DeleteConfirmDialog
        isOpen={deleteTarget !== null}
        itemName={deleteItemName}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
