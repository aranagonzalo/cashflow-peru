'use client';

import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

interface ChartDataPoint {
  month: string;
  activos: number;
  pasivos: number;
  flujoNeto: number;
}

const mockChartData: ChartDataPoint[] = [
  { month: 'Sep', activos: 180000, pasivos: 145000, flujoNeto: 1200 },
  { month: 'Oct', activos: 185000, pasivos: 142000, flujoNeto: 1350 },
  { month: 'Nov', activos: 192000, pasivos: 139000, flujoNeto: 1500 },
  { month: 'Dic', activos: 198000, pasivos: 136000, flujoNeto: 1650 },
  { month: 'Ene', activos: 205000, pasivos: 133000, flujoNeto: 1800 },
  { month: 'Feb', activos: 215000, pasivos: 130000, flujoNeto: 2050 },
  { month: 'Mar', activos: 222000, pasivos: 127500, flujoNeto: 2200 },
];

const formatCurrencyShort = (value: number) => {
  if (value >= 1000) return `S/ ${(value / 1000).toFixed(0)}k`;
  return `S/ ${value}`;
};

export default function PerformanceChart() {
  return (
    <div className="bg-card border border-border rounded-xl p-5">
      <div className="mb-4">
        <h2 className="font-heading font-semibold text-base text-text-primary">
          Evolución Patrimonial
        </h2>
        <p className="text-xs text-text-secondary mt-0.5">
          Últimos 7 meses — Activos vs Pasivos vs Flujo Neto
        </p>
      </div>
      <div className="w-full h-56" aria-label="Gráfico de evolución de activos y pasivos">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={mockChartData} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorActivos" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#059669" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#059669" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorPasivos" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#DC2626" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#DC2626" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: '#6B7280' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tickFormatter={formatCurrencyShort}
              tick={{ fontSize: 10, fill: '#6B7280' }}
              axisLine={false}
              tickLine={false}
              width={56}
            />
            <Tooltip
              formatter={(value: number, name: string) => [
                `S/ ${value.toLocaleString('es-PE', { minimumFractionDigits: 2 })}`,
                name === 'activos' ? 'Activos' : name === 'pasivos' ? 'Pasivos' : 'Flujo Neto',
              ]}
              contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #E2E8F0' }}
            />
            <Legend
              formatter={(value) =>
                value === 'activos' ? 'Activos' : value === 'pasivos' ? 'Pasivos' : 'Flujo Neto'
              }
              wrapperStyle={{ fontSize: 12 }}
            />
            <Area
              type="monotone"
              dataKey="activos"
              stroke="#059669"
              strokeWidth={2}
              fill="url(#colorActivos)"
            />
            <Area
              type="monotone"
              dataKey="pasivos"
              stroke="#DC2626"
              strokeWidth={2}
              fill="url(#colorPasivos)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
