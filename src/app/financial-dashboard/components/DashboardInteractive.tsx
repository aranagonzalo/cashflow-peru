'use client';

import { useCallback, useState } from 'react';

import PrimaryTabNavigation from '@/components/common/PrimaryTabNavigation';
import Icon from '@/components/ui/AppIcon';

import AssetsQuadrant from './AssetsQuadrant';
import ExpensesQuadrant from './ExpensesQuadrant';
import FreedomGauge from './FreedomGauge';
import IncomeQuadrant from './IncomeQuadrant';
import LiabilitiesQuadrant from './LiabilitiesQuadrant';
import SummaryMetrics from './SummaryMetrics';

// --- Mock Data Types ---
interface IncomeItem {
  id: number;
  label: string;
  amount: number;
  type: 'recurring' | 'variable' | 'passive';
  category: string;
}

interface ExpenseItem {
  id: number;
  label: string;
  amount: number;
  category: string;
}

interface AssetItem {
  id: number;
  label: string;
  value: number;
  monthlyCashflow: number;
  type: 'business' | 'real_estate' | 'stocks';
}

interface LiabilityItem {
  id: number;
  label: string;
  totalBalance: number;
  tea: number;
  monthlyPayment: number;
  type: 'mortgage' | 'personal_loan' | 'credit_card';
}

interface MonthData {
  income: IncomeItem[];
  expenses: ExpenseItem[];
  assets: AssetItem[];
  liabilities: LiabilityItem[];
  isConsolidated: boolean;
}

// --- Mock Data ---
const CURRENT_MONTH_DATA: MonthData = {
  isConsolidated: false,
  income: [
    {
      id: 1,
      label: 'Sueldo Bruto - Empresa ABC',
      amount: 5800,
      type: 'recurring',
      category: 'Sueldo',
    },
    {
      id: 2,
      label: 'Sueldo Neto (después de descuentos)',
      amount: 4650,
      type: 'recurring',
      category: 'Sueldo',
    },
    { id: 3, label: 'Bono de desempeño Q1', amount: 800, type: 'variable', category: 'Bono' },
    {
      id: 4,
      label: 'Alquiler Dpto. Miraflores',
      amount: 1200,
      type: 'passive',
      category: 'Alquiler',
    },
    {
      id: 5,
      label: 'Dividendos acciones BVL',
      amount: 320,
      type: 'passive',
      category: 'Inversiones',
    },
    {
      id: 6,
      label: 'Trabajo freelance diseño',
      amount: 450,
      type: 'variable',
      category: 'Freelance',
    },
  ],
  expenses: [
    {
      id: 1,
      label: 'Supermercado Wong - Compras semanales',
      amount: 680,
      category: 'Alimentación',
    },
    { id: 2, label: 'Combustible y peajes', amount: 280, category: 'Transporte' },
    { id: 3, label: 'Luz, agua y gas', amount: 195, category: 'Servicios' },
    { id: 4, label: 'Netflix, Spotify, Disney+', amount: 85, category: 'Entretenimiento' },
    { id: 5, label: 'Clínica y medicamentos', amount: 150, category: 'Salud' },
    { id: 6, label: 'Curso de inglés online', amount: 120, category: 'Educación' },
    { id: 7, label: 'Restaurantes y delivery', amount: 340, category: 'Alimentación' },
    { id: 8, label: 'Ropa y calzado', amount: 220, category: 'Otros' },
  ],
  assets: [
    {
      id: 1,
      label: 'Departamento Miraflores 2do piso',
      value: 280000,
      monthlyCashflow: 1200,
      type: 'real_estate',
    },
    {
      id: 2,
      label: 'Acciones BVL - Cartera diversificada',
      value: 45000,
      monthlyCashflow: 320,
      type: 'stocks',
    },
    {
      id: 3,
      label: 'Negocio de consultoría TI',
      value: 35000,
      monthlyCashflow: 2100,
      type: 'business',
    },
  ],
  liabilities: [
    {
      id: 1,
      label: 'Hipoteca BCP - Dpto. San Isidro',
      totalBalance: 185000,
      tea: 8.5,
      monthlyPayment: 1850,
      type: 'mortgage',
    },
    {
      id: 2,
      label: 'Préstamo personal BCP',
      totalBalance: 12000,
      tea: 24.0,
      monthlyPayment: 580,
      type: 'personal_loan',
    },
    {
      id: 3,
      label: 'Tarjeta Visa BCP',
      totalBalance: 4500,
      tea: 45.0,
      monthlyPayment: 350,
      type: 'credit_card',
    },
  ],
};

const HISTORICAL_DATA: Record<string, MonthData> = {
  '2026-01': {
    isConsolidated: true,
    income: [
      {
        id: 1,
        label: 'Sueldo Neto - Empresa ABC',
        amount: 4650,
        type: 'recurring',
        category: 'Sueldo',
      },
      {
        id: 2,
        label: 'Alquiler Dpto. Miraflores',
        amount: 1200,
        type: 'passive',
        category: 'Alquiler',
      },
      {
        id: 3,
        label: 'Dividendos acciones BVL',
        amount: 290,
        type: 'passive',
        category: 'Inversiones',
      },
    ],
    expenses: [
      { id: 1, label: 'Supermercado - Compras enero', amount: 620, category: 'Alimentación' },
      { id: 2, label: 'Combustible', amount: 260, category: 'Transporte' },
      { id: 3, label: 'Servicios básicos', amount: 185, category: 'Servicios' },
      { id: 4, label: 'Entretenimiento', amount: 95, category: 'Entretenimiento' },
    ],
    assets: [
      {
        id: 1,
        label: 'Departamento Miraflores',
        value: 280000,
        monthlyCashflow: 1200,
        type: 'real_estate',
      },
      { id: 2, label: 'Acciones BVL', value: 43000, monthlyCashflow: 290, type: 'stocks' },
    ],
    liabilities: [
      {
        id: 1,
        label: 'Hipoteca BCP',
        totalBalance: 186500,
        tea: 8.5,
        monthlyPayment: 1850,
        type: 'mortgage',
      },
      {
        id: 2,
        label: 'Préstamo personal BCP',
        totalBalance: 13200,
        tea: 24.0,
        monthlyPayment: 580,
        type: 'personal_loan',
      },
    ],
  },
  '2026-02': {
    isConsolidated: true,
    income: [
      {
        id: 1,
        label: 'Sueldo Neto - Empresa ABC',
        amount: 4650,
        type: 'recurring',
        category: 'Sueldo',
      },
      {
        id: 2,
        label: 'Alquiler Dpto. Miraflores',
        amount: 1200,
        type: 'passive',
        category: 'Alquiler',
      },
      {
        id: 3,
        label: 'Dividendos acciones BVL',
        amount: 305,
        type: 'passive',
        category: 'Inversiones',
      },
      { id: 4, label: 'Bono por metas febrero', amount: 600, type: 'variable', category: 'Bono' },
    ],
    expenses: [
      { id: 1, label: 'Supermercado - Compras febrero', amount: 650, category: 'Alimentación' },
      { id: 2, label: 'Combustible y peajes', amount: 270, category: 'Transporte' },
      { id: 3, label: 'Servicios básicos', amount: 190, category: 'Servicios' },
      { id: 4, label: 'Restaurantes San Valentín', amount: 280, category: 'Entretenimiento' },
      { id: 5, label: 'Salud y medicamentos', amount: 120, category: 'Salud' },
    ],
    assets: [
      {
        id: 1,
        label: 'Departamento Miraflores',
        value: 280000,
        monthlyCashflow: 1200,
        type: 'real_estate',
      },
      { id: 2, label: 'Acciones BVL', value: 44000, monthlyCashflow: 305, type: 'stocks' },
      {
        id: 3,
        label: 'Negocio de consultoría TI',
        value: 34000,
        monthlyCashflow: 1950,
        type: 'business',
      },
    ],
    liabilities: [
      {
        id: 1,
        label: 'Hipoteca BCP',
        totalBalance: 185800,
        tea: 8.5,
        monthlyPayment: 1850,
        type: 'mortgage',
      },
      {
        id: 2,
        label: 'Préstamo personal BCP',
        totalBalance: 12600,
        tea: 24.0,
        monthlyPayment: 580,
        type: 'personal_loan',
      },
      {
        id: 3,
        label: 'Tarjeta Visa BCP',
        totalBalance: 5200,
        tea: 45.0,
        monthlyPayment: 350,
        type: 'credit_card',
      },
    ],
  },
};

const MONTH_NAMES_ES = [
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

const getMonthKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

const getMonthData = (date: Date): MonthData => {
  const now = new Date();
  const isCurrentMonth =
    date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
  if (isCurrentMonth) return CURRENT_MONTH_DATA;
  return (
    HISTORICAL_DATA[getMonthKey(date)] ?? {
      isConsolidated: true,
      income: [],
      expenses: [],
      assets: [],
      liabilities: [],
    }
  );
};

export default function DashboardInteractive() {
  const now = new Date();
  const [currentMonth, setCurrentMonth] = useState<Date>(
    new Date(now.getFullYear(), now.getMonth(), 1)
  );
  const [consolidatedMonths, setConsolidatedMonths] = useState<Set<string>>(
    new Set(['2026-01', '2026-02'])
  );
  const [showConsolidatedBanner, setShowConsolidatedBanner] = useState(false);

  const isCurrentMonth =
    currentMonth.getMonth() === now.getMonth() && currentMonth.getFullYear() === now.getFullYear();

  const monthKey = getMonthKey(currentMonth);
  const isConsolidated = consolidatedMonths.has(monthKey);
  const readOnly = !isCurrentMonth || isConsolidated;

  const data = getMonthData(currentMonth);

  const totalIncome = data.income.reduce((s, i) => s + i.amount, 0);
  const totalExpenses = data.expenses.reduce((s, i) => s + i.amount, 0);
  const totalPassiveIncome = data.income
    .filter((i) => i.type === 'passive')
    .reduce((s, i) => s + i.amount, 0);
  const totalAssetValue = data.assets.reduce((s, a) => s + a.value, 0);
  const totalAssetCashflow = data.assets.reduce((s, a) => s + a.monthlyCashflow, 0);
  const totalLiabilityBalance = data.liabilities.reduce((s, l) => s + l.totalBalance, 0);
  const totalMonthlyPayment = data.liabilities.reduce((s, l) => s + l.monthlyPayment, 0);
  const netCashflow = totalIncome - totalExpenses - totalMonthlyPayment;
  const freedomPercentage = totalExpenses > 0 ? (totalPassiveIncome / totalExpenses) * 100 : 0;

  const handleConsolidate = useCallback(async (month: Date) => {
    const key = getMonthKey(month);
    setConsolidatedMonths((prev) => new Set([...prev, key]));
    setShowConsolidatedBanner(true);
    setTimeout(() => setShowConsolidatedBanner(false), 4000);
  }, []);

  const monthLabel = `${MONTH_NAMES_ES[currentMonth.getMonth()]} ${currentMonth.getFullYear()}`;

  return (
    <div className="min-h-screen bg-background">
      <PrimaryTabNavigation
        financialFreedomPercentage={freedomPercentage}
        isConsolidated={isConsolidated}
        onConsolidate={handleConsolidate}
      />

      <main className="pt-20 pb-10 px-4 lg:px-6 max-w-[1440px] mx-auto">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 mt-2">
          <div>
            <h1 className="font-heading font-bold text-text-primary text-2xl lg:text-3xl">
              Dashboard Financiero
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="font-body text-text-secondary text-sm">{monthLabel}</span>
              {isConsolidated && (
                <span className="flex items-center gap-1 px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs font-caption font-medium">
                  <Icon name="LockClosedIcon" size={10} variant="solid" />
                  Consolidado
                </span>
              )}
              {readOnly && !isConsolidated && (
                <span className="flex items-center gap-1 px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full text-xs font-caption font-medium">
                  <Icon name="EyeIcon" size={10} variant="solid" />
                  Solo lectura
                </span>
              )}
              {!readOnly && (
                <span className="flex items-center gap-1 px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full text-xs font-caption font-medium">
                  <Icon name="PencilSquareIcon" size={10} variant="solid" />
                  Editable
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-text-secondary font-caption">
            <Icon name="ClockIcon" size={14} variant="outline" />
            <span>Actualizado: 03/03/2026 16:10</span>
          </div>
        </div>

        {/* Consolidation Success Banner */}
        {showConsolidatedBanner && (
          <div className="flex items-center gap-3 p-4 mb-4 bg-emerald-50 border border-emerald-200 rounded-xl">
            <Icon
              name="CheckCircleIcon"
              size={20}
              variant="solid"
              className="text-emerald-600 flex-shrink-0"
            />
            <p className="font-body text-sm text-emerald-700">
              <strong>¡Mes consolidado exitosamente!</strong> Los datos de {monthLabel} han sido
              guardados como snapshot permanente.
            </p>
            <button onClick={() => setShowConsolidatedBanner(false)} className="ml-auto">
              <Icon name="XMarkIcon" size={16} variant="outline" className="text-emerald-600" />
            </button>
          </div>
        )}

        {/* Summary Metrics Row */}
        <div className="mb-6">
          <SummaryMetrics
            totalIncome={totalIncome}
            totalExpenses={totalExpenses}
            totalPassiveIncome={totalPassiveIncome}
            totalAssetValue={totalAssetValue}
            totalLiabilityBalance={totalLiabilityBalance}
            netCashflow={netCashflow}
          />
        </div>

        {/* Freedom Gauge */}
        <div className="mb-6">
          <FreedomGauge passiveIncome={totalPassiveIncome} totalExpenses={totalExpenses} />
        </div>

        {/* Four Quadrant Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <IncomeQuadrant
            items={data.income}
            totalIncome={totalIncome}
            totalPassive={totalPassiveIncome}
            readOnly={readOnly}
          />
          <ExpensesQuadrant
            items={data.expenses}
            totalExpenses={totalExpenses}
            readOnly={readOnly}
          />
          <AssetsQuadrant
            items={data.assets}
            totalValue={totalAssetValue}
            totalCashflow={totalAssetCashflow}
            readOnly={readOnly}
          />
          <LiabilitiesQuadrant
            items={data.liabilities}
            totalBalance={totalLiabilityBalance}
            totalMonthlyPayment={totalMonthlyPayment}
            readOnly={readOnly}
          />
        </div>

        {/* Footer note */}
        <p className="text-center font-caption text-xs text-text-secondary mt-8">
          CashFlowPE &copy; {new Date().getFullYear()} &mdash; Basado en la metodología de Robert
          Kiyosaki &bull; Moneda: PEN (S/)
        </p>
      </main>
    </div>
  );
}
