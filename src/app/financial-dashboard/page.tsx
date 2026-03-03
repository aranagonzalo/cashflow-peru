import type { Metadata } from 'next';
import DashboardInteractive from './components/DashboardInteractive';

export const metadata: Metadata = {
  title: 'Dashboard Financiero - CashFlowPE',
  description:
    'Monitorea tu progreso hacia la libertad financiera con el método Kiyosaki. Visualiza ingresos, gastos, activos y pasivos en soles peruanos.',
};

export default function FinancialDashboardPage() {
  return <DashboardInteractive />;
}
