import type { Metadata } from 'next';
import TransactionManagementInteractive from './components/TransactionManagementInteractive';

export const metadata: Metadata = {
  title: 'Gestión de Transacciones - CashFlowPE',
  description:
    'Carga estados de cuenta BCP en PDF y gestiona la extracción y categorización automática de Consumos para tu seguimiento financiero.',
};

export default function TransactionManagementPage() {
  return <TransactionManagementInteractive />;
}
