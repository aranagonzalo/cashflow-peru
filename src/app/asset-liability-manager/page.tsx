import type { Metadata } from 'next';
import AssetLiabilityInteractive from './components/AssetLiabilityInteractive';

export const metadata: Metadata = {
  title: 'Activos y Pasivos - CashFlowPE',
  description:
    'Gestiona tus activos, pasivos e ingresos con cálculos TEA para el mercado peruano y trackea tu libertad financiera.',
};

export default function AssetLiabilityManagerPage() {
  return <AssetLiabilityInteractive />;
}
